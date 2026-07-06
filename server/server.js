import express from "express";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

dotenv.config();

const app = express();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/book_a_doctor";
const JWT_SECRET = process.env.JWT_SECRET || "dev_secret_change_me";
const CLIENT_URLS = (process.env.CLIENT_URL || "http://localhost:5173")
  .split(",")
  .map((url) => url.trim())
  .filter(Boolean);
const LOCAL_ORIGIN_PATTERN = /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/;
const SHOULD_SEED_DEMO_DATA = process.env.SEED_DEMO_DATA !== "false";
const clientDistPath = path.resolve(__dirname, "../client/dist");
const uploadPath = path.resolve(__dirname, "uploads");

fs.mkdirSync(uploadPath, { recursive: true });

const upload = multer({
  storage: multer.diskStorage({
    destination: uploadPath,
    filename: (req, file, callback) => {
      const safeName = file.originalname.replace(/[^a-z0-9.\-_]/gi, "-").toLowerCase();
      callback(null, `${Date.now()}-${safeName}`);
    },
  }),
  limits: { fileSize: 5 * 1024 * 1024 },
});

app.set("trust proxy", 1);

if (process.env.NODE_ENV === "production") {
  const missing = [];
  if (!process.env.MONGO_URI) missing.push("MONGO_URI");
  if (!process.env.JWT_SECRET || JWT_SECRET === "dev_secret_change_me") missing.push("JWT_SECRET");

  if (missing.length) {
    throw new Error(`Missing required production environment variables: ${missing.join(", ")}`);
  }
}

app.use(
  cors((req, callback) => {
    const origin = req.headers.origin;
    const sameHostOrigin = `${req.protocol}://${req.get("host")}`;
    const isAllowed =
      !origin ||
      CLIENT_URLS.includes(origin) ||
      origin === sameHostOrigin ||
      (process.env.NODE_ENV !== "production" && LOCAL_ORIGIN_PATTERN.test(origin));

    callback(null, {
      origin: isAllowed,
      credentials: true,
    });
  })
);
app.use((req, res, next) => {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "DENY");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  next();
});
app.use(express.json({ limit: "1mb" }));
app.use("/uploads", express.static(uploadPath));

mongoose
  .connect(MONGO_URI)
  .then(async () => {
    console.log("MongoDB connected");
    if (SHOULD_SEED_DEMO_DATA) {
      await seedDemoDoctors();
      await seedWellnessCatalogs();
    }
  })
  .catch((error) => console.error("MongoDB connection error:", error.message));

const slotSchema = new mongoose.Schema(
  {
    dateTime: { type: Date, required: true },
    isBooked: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["patient", "doctor", "admin"], default: "patient" },
    age: Number,
    contactNumber: String,
    address: String,
    medicalHistory: String,
    profilePhoto: String,
    favoriteDoctors: [{ type: mongoose.Schema.Types.ObjectId, ref: "Doctor" }],
    otpVerified: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const doctorSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    specialization: { type: String, required: true },
    qualifications: String,
    experience: Number,
    fee: { type: Number, default: 500 },
    location: String,
    liveStatus: { type: String, enum: ["available", "busy", "offline"], default: "available" },
    hospital: {
      name: String,
      address: String,
      phone: String,
      emergencyContact: String,
      nearbyEmergency: String,
    },
    availability: [slotSchema],
    rating: { type: Number, default: 0 },
    verificationStatus: {
      type: String,
      enum: ["pending", "verified", "rejected"],
      default: "pending",
    },
    consultationModes: [{ type: String, enum: ["online", "in-person"] }],
  },
  { timestamps: true }
);

const appointmentSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    dateTime: { type: Date, required: true },
    mode: { type: String, enum: ["online", "in-person"], required: true },
    status: {
      type: String,
      enum: ["pending", "confirmed", "rejected", "rescheduled", "cancelled", "completed", "requested", "accepted"],
      default: "pending",
    },
    paymentStatus: { type: String, enum: ["pending", "paid", "failed", "refunded"], default: "pending" },
    notes: String,
    consultation: {
      chatMessages: [
        {
          senderId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
          senderRole: String,
          text: String,
          createdAt: { type: Date, default: Date.now },
        },
      ],
      audioRoomUrl: String,
      videoRoomUrl: String,
    },
  },
  { timestamps: true }
);

const aiConversationSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    messages: [{ role: String, text: String, createdAt: { type: Date, default: Date.now } }],
    recommendedSpecializations: [String],
    reason: String,
    alternativeDoctor: String,
    emergencyStatus: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const reviewSchema = new mongoose.Schema(
  {
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    rating: { type: Number, min: 1, max: 5, required: true },
    comment: String,
  },
  { timestamps: true }
);

const paymentSchema = new mongoose.Schema(
  {
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
    amount: { type: Number, required: true },
    status: { type: String, enum: ["created", "paid", "failed", "refunded"], default: "created" },
    transactionId: String,
    invoiceNumber: String,
  },
  { timestamps: true }
);

const prescriptionSchema = new mongoose.Schema(
  {
    appointmentId: { type: mongoose.Schema.Types.ObjectId, ref: "Appointment", required: true },
    doctorId: { type: mongoose.Schema.Types.ObjectId, ref: "Doctor", required: true },
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    diagnosisNote: String,
    medicines: String,
    advice: String,
    followUpDate: Date,
  },
  { timestamps: true }
);

const medicalRecordSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, required: true },
    recordType: { type: String, enum: ["report", "prescription", "treatment", "note"], default: "note" },
    description: String,
    fileUrl: String,
  },
  { timestamps: true }
);

const reportSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    uploadedBy: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    title: { type: String, required: true },
    reportType: { type: String, default: "medical" },
    fileUrl: { type: String, required: true },
    originalName: String,
    notes: String,
  },
  { timestamps: true }
);

const reminderSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    medicineName: { type: String, required: true },
    dosage: String,
    reminderTime: String,
    startDate: Date,
    endDate: Date,
    active: { type: Boolean, default: true },
  },
  { timestamps: true }
);

const healthMetricSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    weight: Number,
    bloodPressure: String,
    sugarLevel: String,
    pulse: Number,
    notes: String,
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const healthProfileSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, unique: true },
    bloodGroup: String,
    allergies: String,
    chronicDiseases: String,
    emergencyContacts: String,
  },
  { timestamps: true }
);

const medicineSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: String,
    price: Number,
    stock: { type: Number, default: 0 },
    prescriptionRequired: { type: Boolean, default: false },
    alternatives: [String],
  },
  { timestamps: true }
);

const medicineOrderSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    items: [{ medicineId: { type: mongoose.Schema.Types.ObjectId, ref: "Medicine" }, name: String, quantity: Number, price: Number }],
    total: Number,
    status: { type: String, enum: ["placed", "packed", "delivered", "cancelled"], default: "placed" },
  },
  { timestamps: true }
);

const labTestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    category: String,
    price: Number,
    fastingRequired: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const labBookingSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    testId: { type: mongoose.Schema.Types.ObjectId, ref: "LabTest", required: true },
    preferredDate: Date,
    status: { type: String, enum: ["booked", "sample-collected", "report-ready", "cancelled"], default: "booked" },
  },
  { timestamps: true }
);

const labReportSchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: String,
    reportType: String,
    fileUrl: String,
    notes: String,
  },
  { timestamps: true }
);

const fitnessEntrySchema = new mongoose.Schema(
  {
    patientId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    steps: Number,
    waterIntake: Number,
    sleepHours: Number,
    exercise: String,
    recordedAt: { type: Date, default: Date.now },
  },
  { timestamps: true }
);

const notificationSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
    channel: { type: String, enum: ["email", "sms", "push", "system"], default: "system" },
    title: String,
    message: String,
    read: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
const Doctor = mongoose.model("Doctor", doctorSchema);
const Appointment = mongoose.model("Appointment", appointmentSchema);
const AIConversation = mongoose.model("AIConversation", aiConversationSchema);
const Review = mongoose.model("Review", reviewSchema);
const Payment = mongoose.model("Payment", paymentSchema);
const Prescription = mongoose.model("Prescription", prescriptionSchema);
const MedicalRecord = mongoose.model("MedicalRecord", medicalRecordSchema);
const Report = mongoose.model("Report", reportSchema);
const Reminder = mongoose.model("Reminder", reminderSchema);
const HealthMetric = mongoose.model("HealthMetric", healthMetricSchema);
const HealthProfile = mongoose.model("HealthProfile", healthProfileSchema);
const Medicine = mongoose.model("Medicine", medicineSchema);
const MedicineOrder = mongoose.model("MedicineOrder", medicineOrderSchema);
const LabTest = mongoose.model("LabTest", labTestSchema);
const LabBooking = mongoose.model("LabBooking", labBookingSchema);
const LabReport = mongoose.model("LabReport", labReportSchema);
const FitnessEntry = mongoose.model("FitnessEntry", fitnessEntrySchema);
const Notification = mongoose.model("Notification", notificationSchema);

const specializations = [
  "General Physician",
  "Cardiologist",
  "Dermatologist",
  "Neurologist",
  "Orthopedic Doctor",
  "Pediatrician",
  "Gynecologist",
  "ENT Specialist",
  "Ophthalmologist",
  "Dentist",
  "Psychiatrist",
  "Psychologist",
  "Pulmonologist",
  "Gastroenterologist",
  "Urologist",
  "Nephrologist",
  "Oncologist",
  "Endocrinologist",
  "Rheumatologist",
  "Allergist",
  "Physiotherapist",
  "Surgeon",
];

const demoDoctorProfiles = {
  "General Physician": ["Dr. Asha Mehta", "MBBS, Family Medicine", "Central Clinic"],
  Cardiologist: ["Dr. Rohan Shah", "MD Cardiology", "Heart Care Center"],
  Dermatologist: ["Dr. Neha Kapoor", "MD Dermatology", "Skin & Hair Clinic"],
  Neurologist: ["Dr. Vikram Rao", "DM Neurology", "Neuro Wellness Center"],
  "Orthopedic Doctor": ["Dr. Arjun Singh", "MS Orthopedics", "Bone & Joint Clinic"],
  Pediatrician: ["Dr. Priya Nair", "MD Pediatrics", "Child Care Clinic"],
  Gynecologist: ["Dr. Kavya Iyer", "MS Obstetrics and Gynecology", "Women Care Center"],
  "ENT Specialist": ["Dr. Sameer Khan", "MS ENT", "ENT Care Clinic"],
  Ophthalmologist: ["Dr. Meera Joshi", "MS Ophthalmology", "Vision Care Hospital"],
  Dentist: ["Dr. Anil Verma", "BDS, MDS", "Smile Dental Studio"],
  Psychiatrist: ["Dr. Farah Ali", "MD Psychiatry", "Mind Health Center"],
  Psychologist: ["Dr. Tara Sen", "Clinical Psychology", "Counseling Studio"],
  Pulmonologist: ["Dr. Kiran Das", "MD Pulmonology", "Lung Care Center"],
  Gastroenterologist: ["Dr. Mohit Jain", "DM Gastroenterology", "Digestive Health Clinic"],
  Urologist: ["Dr. Nitin Bhat", "MCh Urology", "Uro Care Clinic"],
  Nephrologist: ["Dr. Leena Roy", "DM Nephrology", "Kidney Care Center"],
  Oncologist: ["Dr. Suresh Menon", "DM Oncology", "Cancer Care Center"],
  Endocrinologist: ["Dr. Isha Patel", "DM Endocrinology", "Hormone Health Clinic"],
  Rheumatologist: ["Dr. Dev Malhotra", "DM Rheumatology", "Arthritis Care Clinic"],
  Allergist: ["Dr. Ritu Sharma", "Allergy and Immunology", "Allergy Relief Clinic"],
  Physiotherapist: ["Dr. Pavan Kulkarni", "MPT Physiotherapy", "Movement Rehab Center"],
  Surgeon: ["Dr. Harish Gupta", "MS General Surgery", "Surgical Care Hospital"],
};

function slugify(value) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

function makeDemoSlots(offset = 0) {
  return [1, 2, 3].map((day, index) => {
    const date = new Date();
    date.setDate(date.getDate() + day + (offset % 2));
    date.setHours(10 + index * 2, offset % 2 ? 30 : 0, 0, 0);
    return { dateTime: date, isBooked: false };
  });
}

async function seedDemoDoctors() {
  for (const [index, specialization] of specializations.entries()) {
    const existing = await Doctor.findOne({ specialization, verificationStatus: "verified" });
    if (existing) continue;

    const [name, qualifications, location] = demoDoctorProfiles[specialization];
    const email = `demo-${slugify(specialization)}@bookadoctor.local`;
    let user = await User.findOne({ email });
    if (!user) {
      user = await User.create({
        name,
        email,
        password: await bcrypt.hash("DemoDoctor123", 10),
        role: "doctor",
        contactNumber: `900000${String(index).padStart(4, "0")}`,
        address: location,
        otpVerified: true,
      });
    }

    await Doctor.create({
      userId: user._id,
      specialization,
      qualifications,
      experience: 4 + (index % 12),
      fee: 400 + (index % 6) * 150,
      location,
      liveStatus: index % 5 === 0 ? "busy" : index % 7 === 0 ? "offline" : "available",
      hospital: {
        name: location,
        address: `${12 + index}, Health Avenue, Care City`,
        phone: `080-4000-${String(index).padStart(4, "0")}`,
        emergencyContact: "108",
        nearbyEmergency: "City Emergency Hospital, 2.5 km away",
      },
      availability: makeDemoSlots(index),
      rating: Number((4.2 + (index % 7) / 10).toFixed(1)),
      verificationStatus: "verified",
      consultationModes: ["online", "in-person"],
    });
  }
}

async function seedWellnessCatalogs() {
  const demoMedicines = [
    { name: "Paracetamol 500mg", category: "Fever", price: 35, stock: 120, prescriptionRequired: false, alternatives: ["Ibuprofen 200mg"] },
    { name: "Cetirizine 10mg", category: "Allergy", price: 28, stock: 80, prescriptionRequired: false, alternatives: ["Loratadine 10mg"] },
    { name: "Amoxicillin 500mg", category: "Antibiotic", price: 120, stock: 25, prescriptionRequired: true, alternatives: ["Azithromycin 500mg"] },
    { name: "Metformin 500mg", category: "Diabetes", price: 60, stock: 40, prescriptionRequired: true, alternatives: ["Glimepiride 1mg", "Doctor review needed"] },
    { name: "ORS Sachet", category: "Hydration", price: 20, stock: 200, prescriptionRequired: false, alternatives: ["Electrolyte drink"] },
    { name: "Azithromycin 500mg", category: "Antibiotic", price: 135, stock: 30, prescriptionRequired: true, alternatives: ["Amoxicillin 500mg"] },
    { name: "Ibuprofen 200mg", category: "Pain Relief", price: 45, stock: 95, prescriptionRequired: false, alternatives: ["Paracetamol 500mg"] },
    { name: "Pantoprazole 40mg", category: "Acidity", price: 75, stock: 70, prescriptionRequired: false, alternatives: ["Antacid Gel"] },
    { name: "Vitamin D3 60000 IU", category: "Vitamins", price: 110, stock: 55, prescriptionRequired: false, alternatives: ["Calcium + D3 Tablet"] },
    { name: "Calcium + D3 Tablet", category: "Bone Health", price: 160, stock: 65, prescriptionRequired: false, alternatives: ["Vitamin D3 60000 IU"] },
    { name: "Cough Syrup 100ml", category: "Cold & Cough", price: 95, stock: 85, prescriptionRequired: false, alternatives: ["Steam inhalation kit"] },
    { name: "Saline Nasal Spray", category: "Cold & Cough", price: 140, stock: 42, prescriptionRequired: false, alternatives: ["Cetirizine 10mg"] },
    { name: "Blood Glucose Strips", category: "Diabetes", price: 499, stock: 35, prescriptionRequired: false, alternatives: ["Glucometer Kit"] },
    { name: "Glucometer Kit", category: "Medical Devices", price: 899, stock: 18, prescriptionRequired: false, alternatives: ["Blood Glucose Strips"] },
    { name: "Digital Thermometer", category: "Medical Devices", price: 199, stock: 60, prescriptionRequired: false, alternatives: ["Infrared Thermometer"] },
    { name: "Infrared Thermometer", category: "Medical Devices", price: 1299, stock: 16, prescriptionRequired: false, alternatives: ["Digital Thermometer"] },
    { name: "BP Monitor", category: "Medical Devices", price: 1599, stock: 20, prescriptionRequired: false, alternatives: ["Clinic BP check"] },
    { name: "Multivitamin Tablets", category: "Vitamins", price: 220, stock: 90, prescriptionRequired: false, alternatives: ["Vitamin C Chewable"] },
    { name: "Vitamin C Chewable", category: "Vitamins", price: 150, stock: 100, prescriptionRequired: false, alternatives: ["Multivitamin Tablets"] },
    { name: "Antiseptic Liquid 250ml", category: "First Aid", price: 88, stock: 110, prescriptionRequired: false, alternatives: ["Povidone Iodine Ointment"] },
    { name: "Povidone Iodine Ointment", category: "First Aid", price: 65, stock: 75, prescriptionRequired: false, alternatives: ["Antiseptic Liquid 250ml"] },
    { name: "Bandage Roll", category: "First Aid", price: 45, stock: 150, prescriptionRequired: false, alternatives: ["Sterile Gauze Pads"] },
    { name: "Sterile Gauze Pads", category: "First Aid", price: 55, stock: 130, prescriptionRequired: false, alternatives: ["Bandage Roll"] },
  ];

  await Medicine.bulkWrite(
    demoMedicines.map((medicine) => ({
      updateOne: {
        filter: { name: medicine.name },
        update: { $setOnInsert: medicine },
        upsert: true,
      },
    }))
  );

  const labCount = await LabTest.countDocuments();
  if (!labCount) {
    await LabTest.insertMany([
      { name: "Complete Blood Count", category: "Blood Test", price: 350, fastingRequired: false },
      { name: "Fasting Blood Sugar", category: "Diabetes", price: 180, fastingRequired: true },
      { name: "Lipid Profile", category: "Heart", price: 850, fastingRequired: true },
      { name: "Thyroid Profile", category: "Hormone", price: 600, fastingRequired: false },
      { name: "Chest X-Ray", category: "Scan", price: 700, fastingRequired: false },
    ]);
  }
}

function publicUser(user) {
  const data = user.toObject ? user.toObject() : user;
  delete data.password;
  return data;
}

function signToken(user) {
  return jwt.sign({ id: user._id, role: user.role }, JWT_SECRET, { expiresIn: "7d" });
}

function requireAuth(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;
  if (!token) return res.status(401).json({ message: "Authentication required" });

  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch {
    return res.status(401).json({ message: "Invalid or expired token" });
  }
}

function allowRoles(...roles) {
  return (req, res, next) => {
    if (!roles.includes(req.user.role)) return res.status(403).json({ message: "Access denied" });
    next();
  };
}

async function createNotification(userId, title, message, channel = "system") {
  if (!userId) return null;
  return Notification.create({ userId, title, message, channel });
}

const demoNotificationTemplates = [
  ["Appointment reminder", "Your video consultation with Dr. Asha Mehta starts tomorrow at 10:30 AM.", "push"],
  ["Prescription ready", "A sample digital prescription has been added to your records.", "email"],
  ["Medicine order update", "Your demo pharmacy order is packed and out for delivery.", "push"],
  ["Lab report uploaded", "Your complete blood count report is available in Medical Records.", "system"],
  ["Health package offer", "Preventive heart checkup package is available this week at a demo discount.", "sms"],
  ["AI assistant follow-up", "Based on your last symptoms, a General Physician review is recommended.", "system"],
];

const demoMedicalRecordTemplates = [
  ["Annual health summary", "note", "Demo yearly wellness summary with normal vitals and preventive care advice."],
  ["CBC lab report", "report", "Sample complete blood count report uploaded for dashboard testing."],
  ["Fever prescription", "prescription", "Paracetamol 500mg after food, hydration, and rest for two days."],
];

async function seedDemoNotificationsForUser(userId) {
  if (!userId) return [];
  const existingDemoCount = await Notification.countDocuments({
    userId,
    title: { $in: demoNotificationTemplates.map(([title]) => title) },
  });
  if (existingDemoCount >= demoNotificationTemplates.length) {
    return Notification.find({ userId }).sort({ createdAt: -1 });
  }

  const notifications = demoNotificationTemplates.map(([title, message, channel], index) => ({
    userId,
    title,
    message,
    channel,
    read: index > 2,
    createdAt: new Date(Date.now() - index * 1000 * 60 * 45),
    updatedAt: new Date(Date.now() - index * 1000 * 60 * 45),
  }));
  await Notification.insertMany(notifications);
  return Notification.find({ userId }).sort({ createdAt: -1 });
}

async function seedDemoMedicalRecordsForUser(userId) {
  if (!userId) return [];
  const existingDemoCount = await MedicalRecord.countDocuments({
    patientId: userId,
    title: { $in: demoMedicalRecordTemplates.map(([title]) => title) },
  });
  if (existingDemoCount >= demoMedicalRecordTemplates.length) {
    return MedicalRecord.find({ patientId: userId }).sort({ createdAt: -1 });
  }

  await MedicalRecord.insertMany(
    demoMedicalRecordTemplates.map(([title, recordType, description], index) => ({
      patientId: userId,
      title,
      recordType,
      description,
      fileUrl: `https://example.com/demo-record-${index + 1}.pdf`,
      createdAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24),
      updatedAt: new Date(Date.now() - index * 1000 * 60 * 60 * 24),
    }))
  );
  return MedicalRecord.find({ patientId: userId }).sort({ createdAt: -1 });
}

function displayStatus(status) {
  if (status === "requested") return "pending";
  if (status === "accepted") return "confirmed";
  return status;
}

function getRecommendation(problem = "") {
  const text = problem.toLowerCase();
  const emergencyWords = [
    "chest pain",
    "breathing difficulty",
    "severe bleeding",
    "unconscious",
    "stroke",
    "heart attack",
    "can't breathe",
    "cannot breathe",
  ];

  if (emergencyWords.some((word) => text.includes(word))) {
    return {
      patientProblem: problem,
      recommendedDoctor: "Emergency Care",
      reason: "The symptoms may need immediate medical attention.",
      alternativeDoctor: "",
      emergencyStatus: true,
    };
  }

  if (text.trim().split(/\s+/).length < 3) {
    return {
      patientProblem: problem,
      recommendedDoctor: "",
      reason: "Please describe the symptoms, duration, severity, and affected body area.",
      alternativeDoctor: "",
      emergencyStatus: false,
      needsMoreDetails: true,
    };
  }

  const rules = [
    [["rash", "itch", "acne", "skin", "eczema"], "Dermatologist", "Skin symptoms are commonly treated by dermatology specialists."],
    [["heart", "palpitation", "blood pressure", "bp"], "Cardiologist", "Heart and blood pressure concerns are handled by cardiologists."],
    [["headache", "migraine", "seizure", "numb", "nerve"], "Neurologist", "Neurological symptoms are best evaluated by a neurologist."],
    [["bone", "joint", "fracture", "back pain", "knee", "shoulder"], "Orthopedic Doctor", "Bone, joint, and injury concerns match orthopedic care."],
    [["child", "baby", "infant", "pediatric", "kid"], "Pediatrician", "Children and infants are treated by pediatricians."],
    [["pregnant", "period", "menstrual", "vaginal", "gyne"], "Gynecologist", "Women’s reproductive health concerns match gynecology."],
    [["ear", "nose", "throat", "sinus", "tonsil"], "ENT Specialist", "Ear, nose, and throat symptoms are handled by ENT specialists."],
    [["eye", "vision", "blurred", "red eye"], "Ophthalmologist", "Vision and eye concerns are treated by ophthalmologists."],
    [["tooth", "teeth", "gum", "dental"], "Dentist", "Dental and gum symptoms are treated by dentists."],
    [["anxiety", "depression", "panic", "mental", "mood"], "Psychiatrist", "Severe or clinical mental health symptoms may need psychiatric care."],
    [["stress", "therapy", "counsel", "relationship"], "Psychologist", "Counseling and behavioral support can be provided by psychologists."],
    [["cough", "asthma", "lung", "wheezing"], "Pulmonologist", "Lung and breathing conditions are handled by pulmonologists."],
    [["stomach", "acid", "digestion", "vomit", "liver"], "Gastroenterologist", "Digestive system symptoms match gastroenterology."],
    [["urine", "bladder", "prostate"], "Urologist", "Urinary and prostate symptoms are handled by urologists."],
    [["kidney", "dialysis"], "Nephrologist", "Kidney-related concerns match nephrology."],
    [["cancer", "tumor", "lump"], "Oncologist", "Cancer-related concerns require oncology review."],
    [["diabetes", "thyroid", "hormone"], "Endocrinologist", "Hormone and metabolic concerns match endocrinology."],
    [["arthritis", "autoimmune"], "Rheumatologist", "Autoimmune and inflammatory joint conditions match rheumatology."],
    [["allergy", "sneezing", "hives"], "Allergist", "Allergy symptoms are treated by allergists."],
    [["rehab", "sprain", "mobility", "physio"], "Physiotherapist", "Recovery, mobility, and rehabilitation concerns match physiotherapy."],
    [["surgery", "appendix", "hernia", "wound"], "Surgeon", "Conditions that may need operations should be reviewed by a surgeon."],
  ];

  const matches = rules.filter(([keywords]) => keywords.some((keyword) => text.includes(keyword)));
  const primary = matches[0] || [[], "General Physician", "A general physician is suitable for first evaluation of common or unclear symptoms."];
  const alternative = matches[1]?.[1] && matches[1][1] !== primary[1] ? matches[1][1] : "";

  return {
    patientProblem: problem,
    recommendedDoctor: primary[1],
    reason: primary[2],
    alternativeDoctor: alternative,
    emergencyStatus: false,
  };
}

app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Book A Doctor API",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
    uptime: process.uptime(),
  });
});

app.post("/api/auth/register", async (req, res) => {
  try {
    const { name, email, password, role = "patient", doctorProfile = {}, ...profile } = req.body;
    const normalizedEmail = `${email || ""}`.trim().toLowerCase();
    const cleanName = `${name || ""}`.trim();
    if (!cleanName || !normalizedEmail || !password) return res.status(400).json({ message: "Name, email, and password are required" });
    if (!["patient", "doctor", "admin"].includes(role)) return res.status(400).json({ message: "Invalid role" });

    const exists = await User.findOne({ email: normalizedEmail });
    if (exists) return res.status(409).json({ message: "Email already registered" });

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name: cleanName, email: normalizedEmail, password: hashedPassword, role, ...profile });

    if (role === "doctor") {
      await Doctor.create({
        userId: user._id,
        specialization: doctorProfile.specialization || "General Physician",
        qualifications: doctorProfile.qualifications || "",
        experience: doctorProfile.experience || 0,
        fee: doctorProfile.fee || 500,
        location: doctorProfile.location || "",
        consultationModes: doctorProfile.consultationModes?.length ? doctorProfile.consultationModes : ["online", "in-person"],
        availability: doctorProfile.availability || [],
      });
    }

    res.status(201).json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "Email already registered" });
    }
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: Object.values(error.errors).map((item) => item.message).join(", ") });
    }
    res.status(500).json({ message: error.message || "Registration failed" });
  }
});

app.post("/api/auth/login", async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: "Invalid email or password" });
    }
    if (!user.isActive) return res.status(403).json({ message: "Account is disabled" });
    res.json({ token: signToken(user), user: publicUser(user) });
  } catch (error) {
    res.status(500).json({ message: "Login failed", error: error.message });
  }
});

app.get("/api/me", requireAuth, async (req, res) => {
  const user = await User.findById(req.user.id);
  res.json({ user: publicUser(user) });
});

app.put("/api/users/:id", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.id && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const blocked = ["password", "role", "email"];
  blocked.forEach((field) => delete req.body[field]);
  const user = await User.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json({ user: publicUser(user) });
});

app.get("/api/favorites", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const user = await User.findById(req.user.id).populate({
    path: "favoriteDoctors",
    populate: { path: "userId", select: "name email contactNumber profilePhoto" },
  });
  res.json(user?.favoriteDoctors || []);
});

app.post("/api/favorites/:doctorId", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const doctor = await Doctor.findById(req.params.doctorId);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  await User.findByIdAndUpdate(req.user.id, { $addToSet: { favoriteDoctors: doctor._id } });
  res.status(201).json({ message: "Doctor added to favorites" });
});

app.delete("/api/favorites/:doctorId", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  await User.findByIdAndUpdate(req.user.id, { $pull: { favoriteDoctors: req.params.doctorId } });
  res.json({ message: "Doctor removed from favorites" });
});

app.post("/api/ai/recommend", requireAuth, async (req, res) => {
  try {
    const { problem } = req.body;
    if (!problem) return res.status(400).json({ message: "Patient problem is required" });

    const recommendation = getRecommendation(problem);
    const specs = [recommendation.recommendedDoctor, recommendation.alternativeDoctor].filter(Boolean);
    const matchingDoctors = recommendation.emergencyStatus
      ? []
      : await Doctor.find({ specialization: { $in: specs }, verificationStatus: "verified" }).populate("userId", "name email contactNumber profilePhoto");
    const doctorsWithOpenSlots = matchingDoctors.filter((doctor) => doctor.availability.some((slot) => !slot.isBooked));
    const assistantIntake =
      recommendation.emergencyStatus || doctorsWithOpenSlots.length
        ? null
        : {
            status: "recorded",
            message:
              "No immediate doctor slot is open for this specialization. Your concern has been recorded in the assistant log. Please check General Physician availability or contact the clinic desk for priority help.",
            nextStep: "Use Doctor Search to book the earliest General Physician slot, or try another nearby specialist.",
          };

    const conversation = await AIConversation.create({
      patientId: req.user.id,
      messages: [
        { role: "patient", text: problem },
        { role: "assistant", text: `${recommendation.recommendedDoctor || "More details needed"} - ${recommendation.reason}` },
      ],
      recommendedSpecializations: specs,
      reason: recommendation.reason,
      alternativeDoctor: recommendation.alternativeDoctor,
      emergencyStatus: recommendation.emergencyStatus,
    });

    if (recommendation.emergencyStatus) {
      await createNotification(req.user.id, "Emergency guidance", "Please contact local emergency services immediately.", "system");
    }

    res.json({ recommendation, matchingDoctors: doctorsWithOpenSlots, assistantIntake, conversationId: conversation._id });
  } catch (error) {
    res.status(500).json({ message: "AI recommendation failed", error: error.message });
  }
});

app.get("/api/ai/history", requireAuth, async (req, res) => {
  const filter = req.user.role === "admin" ? {} : { patientId: req.user.id };
  const conversations = await AIConversation.find(filter).populate("patientId", "name email").sort({ createdAt: -1 });
  res.json(conversations);
});

app.get("/api/doctors", async (req, res) => {
  const { specialization, location, availability, minRating, maxFee, status = "verified", q } = req.query;
  const filter = {};
  if (specialization) filter.specialization = specialization;
  if (location) filter.location = new RegExp(location, "i");
  if (status !== "all") filter.verificationStatus = status;
  if (minRating) filter.rating = { $gte: Number(minRating) };
  if (maxFee) filter.fee = { $lte: Number(maxFee) };
  if (availability) filter["availability.isBooked"] = false;

  let doctors = await Doctor.find(filter).populate("userId", "name email contactNumber profilePhoto address");
  if (q) {
    const term = q.toLowerCase();
    doctors = doctors.filter((doc) => `${doc.userId?.name} ${doc.specialization} ${doc.qualifications}`.toLowerCase().includes(term));
  }
  res.json(doctors);
});

app.get("/api/doctors/:id", async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(400).json({ message: "Invalid doctor ID" });
    }

    const doctor = await Doctor.findById(req.params.id).populate("userId", "name email contactNumber profilePhoto address medicalHistory");
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    const reviews = await Review.find({ doctorId: doctor._id }).populate("patientId", "name").sort({ createdAt: -1 });
    res.json({ doctor, reviews });
  } catch (error) {
    res.status(500).json({ message: "Failed to load doctor details", error: error.message });
  }
});

app.post("/api/doctors", requireAuth, allowRoles("admin"), async (req, res) => {
  const doctor = await Doctor.create(req.body);
  res.status(201).json(doctor);
});

app.put("/api/doctors/:id", requireAuth, async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  if (req.user.role !== "admin" && String(doctor.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });

  const updated = await Doctor.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.put("/api/doctors/:id/status", requireAuth, allowRoles("doctor", "admin"), async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  if (req.user.role !== "admin" && String(doctor.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });
  doctor.liveStatus = req.body.liveStatus || doctor.liveStatus;
  await doctor.save();
  res.json(doctor);
});

app.delete("/api/doctors/:id", requireAuth, allowRoles("admin"), async (req, res) => {
  await Doctor.findByIdAndDelete(req.params.id);
  res.json({ message: "Doctor deleted" });
});

app.get("/api/doctors/:id/slots", async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  res.json(doctor.availability.filter((slot) => !slot.isBooked));
});

app.post("/api/doctors/:id/slots", requireAuth, async (req, res) => {
  const doctor = await Doctor.findById(req.params.id);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  if (req.user.role !== "admin" && String(doctor.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });

  doctor.availability.push({ dateTime: new Date(req.body.dateTime), isBooked: false });
  await doctor.save();
  res.status(201).json(doctor.availability);
});

app.post("/api/appointments", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  try {
    const { doctorId, dateTime, mode } = req.body;
    const doctor = await Doctor.findById(doctorId);
    if (!doctor) return res.status(404).json({ message: "Doctor not found" });
    if (!doctor.consultationModes.includes(mode)) return res.status(400).json({ message: "Consultation mode is not available" });

    const slot = doctor.availability.find((item) => new Date(item.dateTime).getTime() === new Date(dateTime).getTime() && !item.isBooked);
    if (!slot) return res.status(400).json({ message: "Selected slot is not available" });

    slot.isBooked = true;
    await doctor.save();

    const appointment = await Appointment.create({
      patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id,
      doctorId,
      dateTime,
      mode,
      status: "pending",
      consultation: {
        audioRoomUrl: `https://meet.example.com/audio-${Date.now()}`,
        videoRoomUrl: `https://meet.example.com/video-${Date.now()}`,
        chatMessages: [],
      },
    });

    await createNotification(appointment.patientId, "Appointment requested", "Your appointment request was created.", "email");
    await createNotification(doctor.userId, "New appointment request", "A patient requested an appointment.", "push");
    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: "Booking failed", error: error.message });
  }
});

app.put("/api/appointments/:id", requireAuth, async (req, res) => {
  const appointment = await Appointment.findById(req.params.id).populate("doctorId");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });

  const isPatient = String(appointment.patientId) === req.user.id;
  const isDoctor = String(appointment.doctorId.userId) === req.user.id;
  if (!isPatient && !isDoctor && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });

  if (req.body.dateTime) {
    appointment.status = "rescheduled";
    appointment.dateTime = new Date(req.body.dateTime);
  }
  if (req.body.status) appointment.status = displayStatus(req.body.status);
  if (req.body.mode) appointment.mode = req.body.mode;
  if (req.body.notes !== undefined) appointment.notes = req.body.notes;
  await appointment.save();

  await createNotification(appointment.patientId, "Appointment updated", `Status: ${appointment.status}`, "sms");
  res.json(appointment);
});

app.get("/api/appointments/patient/:id", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.id && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const appointments = await Appointment.find({ patientId: req.params.id })
    .populate({ path: "doctorId", populate: { path: "userId", select: "name email" } })
    .sort({ dateTime: -1 });
  res.json(appointments);
});

app.get("/api/appointments/doctor/:doctorId", requireAuth, async (req, res) => {
  const doctor = await Doctor.findById(req.params.doctorId);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  if (req.user.role !== "admin" && String(doctor.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });

  const appointments = await Appointment.find({ doctorId: doctor._id }).populate("patientId", "name email age medicalHistory").sort({ dateTime: -1 });
  res.json(appointments);
});

app.get("/api/consultations/:appointmentId", requireAuth, async (req, res) => {
  const appointment = await Appointment.findById(req.params.appointmentId)
    .populate("patientId", "name email")
    .populate({ path: "doctorId", populate: { path: "userId", select: "name email" } });
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });

  const isPatient = String(appointment.patientId?._id) === req.user.id;
  const isDoctor = String(appointment.doctorId?.userId?._id) === req.user.id;
  if (!isPatient && !isDoctor && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });

  res.json({
    appointmentId: appointment._id,
    status: displayStatus(appointment.status),
    mode: appointment.mode,
    audioRoomUrl: appointment.consultation?.audioRoomUrl || `https://meet.example.com/audio-${appointment._id}`,
    videoRoomUrl: appointment.consultation?.videoRoomUrl || `https://meet.example.com/video-${appointment._id}`,
    chatMessages: appointment.consultation?.chatMessages || [],
  });
});

app.post("/api/consultations/:appointmentId/messages", requireAuth, async (req, res) => {
  const appointment = await Appointment.findById(req.params.appointmentId).populate("doctorId");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });

  const isPatient = String(appointment.patientId) === req.user.id;
  const isDoctor = String(appointment.doctorId?.userId) === req.user.id;
  if (!isPatient && !isDoctor && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  if (!req.body.text?.trim()) return res.status(400).json({ message: "Message text is required" });

  appointment.consultation.chatMessages.push({
    senderId: req.user.id,
    senderRole: req.user.role,
    text: req.body.text.trim(),
  });
  await appointment.save();
  res.status(201).json(appointment.consultation.chatMessages.at(-1));
});

app.post("/api/prescriptions", requireAuth, allowRoles("doctor", "admin"), async (req, res) => {
  const appointment = await Appointment.findById(req.body.appointmentId).populate("doctorId");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  if (req.user.role !== "admin" && String(appointment.doctorId.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });

  const prescription = await Prescription.create({
    appointmentId: appointment._id,
    doctorId: appointment.doctorId._id,
    patientId: appointment.patientId,
    diagnosisNote: req.body.diagnosisNote,
    medicines: req.body.medicines,
    advice: req.body.advice,
    followUpDate: req.body.followUpDate || undefined,
  });
  await createNotification(appointment.patientId, "Prescription ready", "Your doctor has uploaded a digital prescription.", "push");
  res.status(201).json(prescription);
});

app.get("/api/prescriptions/patient/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const prescriptions = await Prescription.find({ patientId: req.params.patientId })
    .populate({ path: "doctorId", populate: { path: "userId", select: "name" } })
    .populate("appointmentId", "dateTime mode status")
    .sort({ createdAt: -1 });
  res.json(prescriptions);
});

app.get("/api/prescriptions/doctor/:doctorId", requireAuth, async (req, res) => {
  const doctor = await Doctor.findById(req.params.doctorId);
  if (!doctor) return res.status(404).json({ message: "Doctor not found" });
  if (req.user.role !== "admin" && String(doctor.userId) !== req.user.id) return res.status(403).json({ message: "Access denied" });
  const prescriptions = await Prescription.find({ doctorId: doctor._id }).populate("patientId", "name email").sort({ createdAt: -1 });
  res.json(prescriptions);
});

app.get("/api/medical-records/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin" && req.user.role !== "doctor") return res.status(403).json({ message: "Access denied" });
  const records = await MedicalRecord.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
  res.json(records);
});

app.post("/api/medical-records", requireAuth, allowRoles("patient", "doctor", "admin"), async (req, res) => {
  const patientId = req.user.role === "patient" ? req.user.id : req.body.patientId;
  if (!patientId) return res.status(400).json({ message: "Patient ID is required" });
  const record = await MedicalRecord.create({ ...req.body, patientId });
  res.status(201).json(record);
});

app.post("/api/medical-records/demo", requireAuth, async (req, res) => {
  const patientId = req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id;
  const records = await seedDemoMedicalRecordsForUser(patientId);
  res.status(201).json(records);
});

app.get("/api/reports/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin" && req.user.role !== "doctor") return res.status(403).json({ message: "Access denied" });
  const reports = await Report.find({ patientId: req.params.patientId }).populate("uploadedBy", "name role").sort({ createdAt: -1 });
  res.json(reports);
});

app.post("/api/reports", requireAuth, upload.single("report"), async (req, res) => {
  try {
    const patientId = req.user.role === "patient" ? req.user.id : req.body.patientId;
    if (!patientId) return res.status(400).json({ message: "Patient ID is required" });
    if (!req.file) return res.status(400).json({ message: "Report file is required" });

    const report = await Report.create({
      patientId,
      uploadedBy: req.user.id,
      title: req.body.title || req.file.originalname,
      reportType: req.body.reportType || "medical",
      fileUrl: `/uploads/${req.file.filename}`,
      originalName: req.file.originalname,
      notes: req.body.notes,
    });

    await MedicalRecord.create({
      patientId,
      title: report.title,
      recordType: "report",
      description: report.notes || "Uploaded medical report",
      fileUrl: report.fileUrl,
    });
    await createNotification(patientId, "Medical report uploaded", `${report.title} was added to your reports.`, "system");
    res.status(201).json(report);
  } catch (error) {
    res.status(500).json({ message: "Report upload failed", error: error.message });
  }
});

app.delete("/api/reports/:id", requireAuth, async (req, res) => {
  const report = await Report.findById(req.params.id);
  if (!report) return res.status(404).json({ message: "Report not found" });
  if (req.user.role !== "admin" && String(report.patientId) !== req.user.id) return res.status(403).json({ message: "Access denied" });
  await report.deleteOne();
  res.json({ message: "Report deleted" });
});

app.delete("/api/medical-records/:id", requireAuth, async (req, res) => {
  const record = await MedicalRecord.findById(req.params.id);
  if (!record) return res.status(404).json({ message: "Record not found" });
  if (req.user.role !== "admin" && String(record.patientId) !== req.user.id) return res.status(403).json({ message: "Access denied" });
  await record.deleteOne();
  res.json({ message: "Record deleted" });
});

app.get("/api/reminders/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const reminders = await Reminder.find({ patientId: req.params.patientId }).sort({ reminderTime: 1 });
  res.json(reminders);
});

app.post("/api/reminders", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const reminder = await Reminder.create({
    ...req.body,
    startDate: req.body.startDate || undefined,
    endDate: req.body.endDate || undefined,
    patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id,
  });
  await createNotification(reminder.patientId, "Medicine reminder added", `${reminder.medicineName} at ${reminder.reminderTime}`, "push");
  res.status(201).json(reminder);
});

app.put("/api/reminders/:id", requireAuth, async (req, res) => {
  const reminder = await Reminder.findById(req.params.id);
  if (!reminder) return res.status(404).json({ message: "Reminder not found" });
  if (req.user.role !== "admin" && String(reminder.patientId) !== req.user.id) return res.status(403).json({ message: "Access denied" });
  Object.assign(reminder, req.body);
  await reminder.save();
  res.json(reminder);
});

app.get("/api/health-metrics/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const metrics = await HealthMetric.find({ patientId: req.params.patientId }).sort({ recordedAt: -1 });
  res.json(metrics);
});

app.post("/api/health-metrics", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const metric = await HealthMetric.create({
    ...req.body,
    weight: req.body.weight || undefined,
    pulse: req.body.pulse || undefined,
    patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id,
  });
  res.status(201).json(metric);
});

app.get("/api/emergency", async (req, res) => {
  const emergencyDoctors = await Doctor.find({ liveStatus: { $in: ["available", "busy"] } })
    .limit(5)
    .populate("userId", "name contactNumber");
  res.json({
    emergencyNumber: "108",
    ambulanceNumber: "102",
    nearestHospital: "City Emergency Hospital, 2.5 km away",
    message: "For chest pain, breathing difficulty, severe bleeding, unconsciousness, stroke, or heart attack symptoms, contact emergency services immediately.",
    emergencyDoctors,
  });
});

app.get("/api/health-packages", (req, res) => {
  res.json([
    { id: "basic", name: "Basic Health Checkup", price: 999, tests: ["CBC", "Blood Sugar", "Blood Pressure", "Doctor Review"] },
    { id: "heart", name: "Heart Care Package", price: 2499, tests: ["ECG", "Lipid Profile", "Blood Pressure", "Cardiologist Review"] },
    { id: "diabetes", name: "Diabetes Care Plan", price: 1499, tests: ["Fasting Sugar", "HbA1c", "Kidney Function", "Diet Advice"] },
    { id: "senior", name: "Senior Citizen Preventive Care", price: 2999, tests: ["CBC", "ECG", "Kidney Function", "Liver Function", "Physician Review"] },
  ]);
});

app.get("/api/medicines", async (req, res) => {
  const { q, prescriptionRequired } = req.query;
  const filter = {};
  if (q) filter.name = new RegExp(q, "i");
  if (prescriptionRequired !== undefined) filter.prescriptionRequired = prescriptionRequired === "true";
  const medicines = await Medicine.find(filter).sort({ name: 1 });
  res.json(medicines);
});

app.get("/api/medicines/:id/availability", async (req, res) => {
  const medicine = await Medicine.findById(req.params.id);
  if (!medicine) return res.status(404).json({ message: "Medicine not found" });
  res.json({ inStock: medicine.stock > 0, stock: medicine.stock, alternatives: medicine.stock > 0 ? [] : medicine.alternatives });
});

app.post("/api/medicine-orders", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const ids = req.body.items?.map((item) => item.medicineId) || [];
  const medicines = await Medicine.find({ _id: { $in: ids } });
  const items = req.body.items.map((item) => {
    const medicine = medicines.find((med) => String(med._id) === item.medicineId);
    return { medicineId: medicine._id, name: medicine.name, quantity: Number(item.quantity || 1), price: medicine.price };
  });
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const order = await MedicineOrder.create({ patientId: req.user.id, items, total });
  await createNotification(req.user.id, "Medicine order placed", `Order total Rs. ${total}`, "push");
  res.status(201).json(order);
});

app.get("/api/medicine-orders/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const orders = await MedicineOrder.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
  res.json(orders);
});

app.post("/api/risk-assessment", requireAuth, async (req, res) => {
  const { age, smoking, diabetes, chestPain, breathlessness, familyHistory, stress } = req.body;
  let score = 0;
  if (Number(age) > 45) score += 2;
  if (smoking) score += 2;
  if (diabetes) score += 2;
  if (chestPain) score += 3;
  if (breathlessness) score += 2;
  if (familyHistory) score += 1;
  if (stress) score += 1;
  const level = score >= 6 ? "High" : score >= 3 ? "Moderate" : "Low";
  const suggestedDoctors = score >= 6 ? ["Cardiologist", "General Physician"] : score >= 3 ? ["General Physician"] : ["General Physician"];
  res.json({ score, level, suggestedDoctors, advice: "This is a screening guide only. Book a doctor for medical advice." });
});

app.get("/api/lab-tests", async (req, res) => {
  const tests = await LabTest.find().sort({ name: 1 });
  res.json(tests);
});

app.post("/api/lab-bookings", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const booking = await LabBooking.create({
    patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id,
    testId: req.body.testId,
    preferredDate: req.body.preferredDate || undefined,
  });
  await createNotification(booking.patientId, "Lab test booked", "Your diagnostic test booking was created.", "push");
  res.status(201).json(booking);
});

app.get("/api/lab-bookings/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const bookings = await LabBooking.find({ patientId: req.params.patientId }).populate("testId").sort({ createdAt: -1 });
  res.json(bookings);
});

app.post("/api/lab-reports", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const report = await LabReport.create({ ...req.body, patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id });
  res.status(201).json(report);
});

app.get("/api/lab-reports/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const reports = await LabReport.find({ patientId: req.params.patientId }).sort({ createdAt: -1 });
  res.json(reports);
});

app.get("/api/health-profile/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const profile = await HealthProfile.findOne({ patientId: req.params.patientId });
  res.json(profile || {});
});

app.put("/api/health-profile/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const profile = await HealthProfile.findOneAndUpdate({ patientId: req.params.patientId }, req.body, { new: true, upsert: true });
  res.json(profile);
});

app.post("/api/diet-plan", requireAuth, async (req, res) => {
  const age = Number(req.body.age || 30);
  const condition = `${req.body.condition || ""}`.toLowerCase();
  const plan = [
    "Start the day with warm water and a balanced breakfast.",
    condition.includes("diabetes") ? "Prefer high-fiber foods and avoid sugary drinks." : "Include seasonal fruits and vegetables.",
    condition.includes("bp") || condition.includes("blood pressure") ? "Reduce salt and packaged snacks." : "Choose lean proteins such as dal, eggs, paneer, or fish.",
    age > 50 ? "Add calcium-rich foods and light evening walks." : "Keep meals regular and drink enough water.",
  ];
  res.json({ plan, note: "Diet suggestions are general wellness guidance. Consult a doctor or dietician for a medical diet." });
});

app.get("/api/fitness/:patientId", requireAuth, async (req, res) => {
  if (req.user.id !== req.params.patientId && req.user.role !== "admin") return res.status(403).json({ message: "Access denied" });
  const entries = await FitnessEntry.find({ patientId: req.params.patientId }).sort({ recordedAt: -1 });
  res.json(entries);
});

app.post("/api/fitness", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const entry = await FitnessEntry.create({
    ...req.body,
    steps: req.body.steps || undefined,
    waterIntake: req.body.waterIntake || undefined,
    sleepHours: req.body.sleepHours || undefined,
    patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id,
  });
  res.status(201).json(entry);
});

app.post("/api/reviews", requireAuth, allowRoles("patient", "admin"), async (req, res) => {
  const review = await Review.create({ ...req.body, patientId: req.user.role === "admin" && req.body.patientId ? req.body.patientId : req.user.id });
  const reviews = await Review.find({ doctorId: req.body.doctorId });
  const rating = reviews.reduce((sum, item) => sum + item.rating, 0) / reviews.length;
  await Doctor.findByIdAndUpdate(req.body.doctorId, { rating: Number(rating.toFixed(1)) });
  res.status(201).json(review);
});

app.post("/api/payments/create", requireAuth, async (req, res) => {
  const appointment = await Appointment.findById(req.body.appointmentId).populate("doctorId");
  if (!appointment) return res.status(404).json({ message: "Appointment not found" });
  if (req.user.role !== "admin" && String(appointment.patientId) !== req.user.id) return res.status(403).json({ message: "Access denied" });

  const payment = await Payment.create({
    appointmentId: appointment._id,
    amount: appointment.doctorId.fee,
    status: "paid",
    transactionId: `TXN-${Date.now()}`,
    invoiceNumber: `INV-${Date.now()}`,
  });
  appointment.paymentStatus = "paid";
  await appointment.save();
  await createNotification(appointment.patientId, "Payment successful", `Invoice ${payment.invoiceNumber} generated.`, "email");
  res.status(201).json(payment);
});

app.get("/api/payments/history", requireAuth, async (req, res) => {
  const payments = await Payment.find()
    .populate({ path: "appointmentId", populate: [{ path: "patientId", select: "name email" }, { path: "doctorId", populate: { path: "userId", select: "name" } }] })
    .sort({ createdAt: -1 });
  const visible = req.user.role === "admin" ? payments : payments.filter((payment) => String(payment.appointmentId?.patientId?._id) === req.user.id);
  res.json(visible);
});

app.get("/api/notifications", requireAuth, async (req, res) => {
  const notifications = await Notification.find({ userId: req.user.id }).sort({ createdAt: -1 });
  res.json(notifications);
});

app.post("/api/notifications/demo", requireAuth, async (req, res) => {
  const notifications = await seedDemoNotificationsForUser(req.user.id);
  res.status(201).json(notifications);
});

app.put("/api/notifications/:id/read", requireAuth, async (req, res) => {
  const notification = await Notification.findOneAndUpdate({ _id: req.params.id, userId: req.user.id }, { read: true }, { new: true });
  res.json(notification);
});

app.get("/api/admin/doctors/pending", requireAuth, allowRoles("admin"), async (req, res) => {
  const doctors = await Doctor.find({ verificationStatus: "pending" }).populate("userId", "name email contactNumber");
  res.json(doctors);
});

app.put("/api/admin/doctors/:id/verify", requireAuth, allowRoles("admin"), async (req, res) => {
  const doctor = await Doctor.findByIdAndUpdate(req.params.id, { verificationStatus: req.body.status || "verified" }, { new: true });
  await createNotification(doctor.userId, "Doctor verification updated", `Your verification status is ${doctor.verificationStatus}.`, "email");
  res.json(doctor);
});

app.get("/api/admin/users", requireAuth, allowRoles("admin"), async (req, res) => {
  const users = await User.find().select("-password").sort({ createdAt: -1 });
  res.json(users);
});

app.get("/api/admin/appointments", requireAuth, allowRoles("admin"), async (req, res) => {
  const appointments = await Appointment.find()
    .populate("patientId", "name email")
    .populate({ path: "doctorId", populate: { path: "userId", select: "name email" } })
    .sort({ dateTime: -1 })
    .limit(100);
  res.json(appointments);
});

app.put("/api/admin/users/:id/status", requireAuth, allowRoles("admin"), async (req, res) => {
  const user = await User.findByIdAndUpdate(req.params.id, { isActive: req.body.isActive }, { new: true }).select("-password");
  res.json(user);
});

app.get("/api/admin/analytics", requireAuth, allowRoles("admin"), async (req, res) => {
  const [users, doctors, appointments, payments, aiLogs, emergencyLogs] = await Promise.all([
    User.countDocuments(),
    Doctor.countDocuments(),
    Appointment.countDocuments(),
    Payment.find({ status: "paid" }),
    AIConversation.countDocuments(),
    AIConversation.countDocuments({ emergencyStatus: true }),
  ]);
  const revenue = payments.reduce((sum, payment) => sum + payment.amount, 0);
  res.json({ users, doctors, appointments, revenue, aiAssistantUsage: aiLogs, emergencyFlags: emergencyLogs });
});

app.get("/api/meta/specializations", (req, res) => {
  res.json(specializations);
});

if (fs.existsSync(clientDistPath)) {
  app.use(express.static(clientDistPath));
  app.get(/^\/(?!api).*/, (req, res) => {
    res.sendFile(path.join(clientDistPath, "index.html"));
  });
}

const server = app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use. Stop the other server or set a different PORT in server/.env.`);
    process.exit(1);
  }
  throw error;
});
