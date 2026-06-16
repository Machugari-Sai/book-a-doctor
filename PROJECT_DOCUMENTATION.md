# Full Stack Development with MERN

# Project Documentation

## 1. Introduction

**Project Title:** Book A Doctor MERN / S Hospital Healthcare Platform

**Team Members:**

| Name | Role |
| --- | --- |
| Add Team Member Name | Frontend Developer |
| Add Team Member Name | Backend Developer |
| Add Team Member Name | Database Designer |
| Add Team Member Name | Documentation and Testing |

## 2. Project Overview

### Purpose

Book A Doctor MERN is a full-stack healthcare web application built using MongoDB, Express.js, React, and Node.js. The purpose of the project is to provide a digital hospital platform where patients can find doctors, book appointments, consult online, manage medical records, order medicines, book lab tests, and receive health-related recommendations.

The system supports different user roles such as patient, doctor, and admin. It also includes wellness features, emergency information, AI-based doctor recommendation, prescription management, payment history, notifications, and admin analytics.

### Key Features

- User registration and login with JWT authentication.
- Role-based access for patients, doctors, and admins.
- Doctor directory with specialization, rating, fee, location, availability, and consultation modes.
- Appointment booking, appointment status updates, and doctor/patient appointment history.
- Online consultation support with chat messages, audio room URL, and video room URL.
- AI symptom-based doctor recommendation.
- Favorite doctors feature for patients.
- Digital prescriptions and medical records.
- Medicine catalog, medicine availability check, and medicine order system.
- Lab tests, lab bookings, and lab report records.
- Health profile, health metrics, fitness tracking, diet plan, and risk assessment.
- Payment creation and payment history.
- Notifications for appointment, prescription, payment, lab booking, and medicine reminders.
- Admin management for users, doctor verification, and analytics.
- Responsive React user interface with hospital, doctor, pharmacy, wellness, records, packages, and consultation sections.

## 3. Architecture

### Frontend Architecture

The frontend is developed using React with Vite. The main React application is located in `client/src/main.jsx`. It uses component-based design to render different sections of the hospital platform, including home, services, specialities, doctor directory, wellness, medicines, medical records, health packages, online consultation, testimonials, blogs, FAQ, and footer.

Frontend technologies used:

- React 19 for building UI components.
- Vite for fast development and production builds.
- Framer Motion for animations.
- React Icons for medical and interface icons.
- CSS written inside the React entry file for layout, responsive styling, cards, navigation, forms, and sections.

The frontend is mainly a single-page interface. It provides interactive UI behavior such as filters, cart updates, testimonial slider, page navigation, and toast notifications.

### Backend Architecture

The backend is built using Node.js and Express.js. The main backend file is `server/server.js`. It defines Express middleware, MongoDB connection, Mongoose schemas, authentication middleware, role authorization, API routes, demo data seeding, and production static file serving.

Backend technologies used:

- Express.js for API routing.
- Mongoose for MongoDB models and database operations.
- bcryptjs for password hashing.
- jsonwebtoken for JWT authentication.
- cors for frontend-backend communication.
- dotenv for environment variables.

Important backend middleware:

- `express.json()` parses JSON request bodies.
- `cors()` allows configured client origins.
- Security headers are added for content type, frame protection, and referrer policy.
- `requireAuth` validates JWT bearer tokens.
- `allowRoles` restricts routes to specific roles.

### Database Architecture

MongoDB is used as the database, and Mongoose schemas are defined directly inside `server/server.js`.

Main collections:

| Collection | Purpose |
| --- | --- |
| Users | Stores patient, doctor, and admin accounts. |
| Doctors | Stores doctor profile, specialization, hospital info, availability, fee, rating, and verification status. |
| Appointments | Stores appointment details, mode, status, payment status, and consultation chat. |
| AIConversations | Stores AI recommendation history and emergency flags. |
| Reviews | Stores doctor ratings and patient comments. |
| Payments | Stores payment amount, status, transaction ID, and invoice number. |
| Prescriptions | Stores digital prescriptions created by doctors. |
| MedicalRecords | Stores patient medical files and descriptions. |
| Reminders | Stores medicine reminder details. |
| HealthMetrics | Stores patient weight, blood pressure, sugar level, pulse, and notes. |
| HealthProfiles | Stores blood group, allergies, chronic diseases, and emergency contacts. |
| Medicines | Stores medicine catalog, stock, price, and alternatives. |
| MedicineOrders | Stores patient medicine orders and totals. |
| LabTests | Stores available lab tests and prices. |
| LabBookings | Stores patient lab test bookings. |
| LabReports | Stores lab report records. |
| FitnessEntries | Stores steps, water intake, sleep, and exercise data. |
| Notifications | Stores system, email, SMS, or push notifications. |

MongoDB interactions are handled through Mongoose methods such as `create`, `find`, `findById`, `findOne`, `findOneAndUpdate`, `findByIdAndUpdate`, `deleteOne`, `populate`, and `countDocuments`.

## 4. Setup Instructions

### Prerequisites

Install the following software before running the project:

- Node.js version 20 or above.
- npm package manager.
- MongoDB installed locally or MongoDB Atlas connection string.
- Git.
- Code editor such as Visual Studio Code.

### Installation

1. Clone the project:

```bash
git clone <repository-url>
cd book-a-doctor-mern
```

2. Install all dependencies:

```bash
npm run install:all
```

This installs dependencies for both the `client` and `server` folders.

3. Configure backend environment variables:

Create `server/.env` using `server/.env.example`:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/book_a_doctor
JWT_SECRET=change_this_secret
CLIENT_URL=http://localhost:5173
SEED_DEMO_DATA=true
NODE_ENV=development
```

4. Configure frontend environment variables:

Create `client/.env` using `client/.env.example`:

```env
VITE_API_URL=/api
```

For separate frontend and backend hosting, set `VITE_API_URL` to the deployed backend API URL.

## 5. Folder Structure

```text
book-a-doctor-mern/
├── client/
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── src/
│       └── main.jsx
├── server/
│   ├── server.js
│   ├── package.json
│   ├── package-lock.json
│   ├── .env
│   └── .env.example
├── package.json
├── package-lock.json
├── README.md
├── render.yaml
├── start-hospital.bat
└── PROJECT_DOCUMENTATION.md
```

### Client Folder

The `client` folder contains the React frontend. The main UI code is in `client/src/main.jsx`. It includes React components, styling, image links, mock frontend data, filters, cart behavior, testimonial slider, and UI sections.

### Server Folder

The `server` folder contains the Express backend. The main file is `server/server.js`, which includes:

- Express app setup.
- MongoDB connection.
- Mongoose schemas and models.
- Authentication and authorization middleware.
- API routes.
- Demo doctor and catalog seeding.
- Production React build serving.

## 6. Running the Application

### Run Backend

```bash
cd server
npm start
```

For development with nodemon:

```bash
cd server
npm run dev
```

Backend runs on:

```text
http://localhost:5000
```

### Run Frontend

```bash
cd client
npm run dev
```

Frontend runs on:

```text
http://localhost:5173
```

### Run from Root

```bash
npm run dev:server
npm run dev:client
```

### Production Build

```bash
npm install
npm run build
npm start
```

After building, Express serves the frontend from `client/dist`.

## 7. API Documentation

Base URL:

```text
http://localhost:5000/api
```

Protected routes require this header:

```text
Authorization: Bearer <jwt-token>
```

### Health

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/health` | Checks API and MongoDB status. | No |

Example response:

```json
{
  "status": "ok",
  "database": "connected",
  "uptime": 125.42
}
```

### Authentication

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/auth/register` | Registers a new user. | No |
| POST | `/auth/login` | Logs in a user and returns token. | No |
| GET | `/me` | Returns the current authenticated user. | Yes |

Register request:

```json
{
  "name": "Patient User",
  "email": "patient@example.com",
  "password": "Password123",
  "role": "patient"
}
```

Login request:

```json
{
  "email": "patient@example.com",
  "password": "Password123"
}
```

Example auth response:

```json
{
  "token": "jwt-token-here",
  "user": {
    "_id": "userId",
    "name": "Patient User",
    "email": "patient@example.com",
    "role": "patient"
  }
}
```

### Users and Favorites

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| PUT | `/users/:id` | Updates user profile. | Yes |
| GET | `/favorites` | Gets favorite doctors for patient/admin. | Yes |
| POST | `/favorites/:doctorId` | Adds a doctor to favorites. | Yes |
| DELETE | `/favorites/:doctorId` | Removes a doctor from favorites. | Yes |

### AI Recommendation

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/ai/recommend` | Recommends doctor specialization from symptoms. | Yes |
| GET | `/ai/history` | Gets user's AI recommendation history. | Yes |

Request:

```json
{
  "problem": "I have cough and wheezing for three days"
}
```

Example response:

```json
{
  "recommendation": {
    "patientProblem": "I have cough and wheezing for three days",
    "recommendedDoctor": "Pulmonologist",
    "reason": "Respiratory symptoms match pulmonary care.",
    "emergencyStatus": false
  },
  "matchingDoctors": []
}
```

### Doctors

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/doctors` | Lists doctors with optional filters. | No |
| GET | `/doctors/:id` | Gets doctor details. | No |
| POST | `/doctors` | Creates doctor profile. | Admin |
| PUT | `/doctors/:id` | Updates doctor profile. | Doctor/Admin |
| PUT | `/doctors/:id/status` | Updates doctor live status. | Doctor/Admin |
| DELETE | `/doctors/:id` | Deletes doctor profile. | Admin |
| GET | `/doctors/:id/slots` | Gets doctor availability slots. | No |
| POST | `/doctors/:id/slots` | Adds doctor availability slot. | Doctor/Admin |

Doctor filters may include specialization, location, mode, and search query depending on request query parameters.

### Appointments and Consultations

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/appointments` | Books an appointment. | Patient/Admin |
| PUT | `/appointments/:id` | Updates appointment status/details. | Yes |
| GET | `/appointments/patient/:id` | Gets patient appointments. | Yes |
| GET | `/appointments/doctor/:doctorId` | Gets doctor appointments. | Yes |
| GET | `/consultations/:appointmentId` | Gets consultation room and chat. | Yes |
| POST | `/consultations/:appointmentId/messages` | Adds consultation chat message. | Yes |

Appointment request:

```json
{
  "doctorId": "doctorId",
  "dateTime": "2026-06-20T10:00:00.000Z",
  "mode": "online",
  "notes": "Follow-up consultation"
}
```

### Prescriptions and Medical Records

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/prescriptions` | Creates prescription. | Doctor/Admin |
| GET | `/prescriptions/patient/:patientId` | Gets patient prescriptions. | Yes |
| GET | `/prescriptions/doctor/:doctorId` | Gets prescriptions by doctor. | Yes |
| GET | `/medical-records/:patientId` | Gets medical records. | Yes |
| POST | `/medical-records` | Creates medical record. | Patient/Doctor/Admin |
| DELETE | `/medical-records/:id` | Deletes medical record. | Yes |

Prescription request:

```json
{
  "appointmentId": "appointmentId",
  "diagnosisNote": "Viral fever",
  "medicines": "Paracetamol 500mg",
  "advice": "Rest and drink fluids",
  "followUpDate": "2026-06-25"
}
```

### Health and Wellness

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/reminders/:patientId` | Gets medicine reminders. | Yes |
| POST | `/reminders` | Creates medicine reminder. | Patient/Admin |
| PUT | `/reminders/:id` | Updates reminder. | Yes |
| GET | `/health-metrics/:patientId` | Gets health metrics. | Yes |
| POST | `/health-metrics` | Adds health metric. | Patient/Admin |
| GET | `/health-profile/:patientId` | Gets health profile. | Yes |
| PUT | `/health-profile/:patientId` | Updates health profile. | Yes |
| POST | `/risk-assessment` | Calculates health risk score. | Yes |
| POST | `/diet-plan` | Generates basic diet suggestions. | Yes |
| GET | `/fitness/:patientId` | Gets fitness entries. | Yes |
| POST | `/fitness` | Adds fitness entry. | Patient/Admin |
| GET | `/health-packages` | Lists health checkup packages. | No |
| GET | `/emergency` | Gets emergency contact and available doctors. | No |

### Pharmacy

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/medicines` | Lists medicines with search/filter. | No |
| GET | `/medicines/:id/availability` | Checks medicine stock and alternatives. | No |
| POST | `/medicine-orders` | Places medicine order. | Patient/Admin |
| GET | `/medicine-orders/:patientId` | Gets patient medicine orders. | Yes |

Medicine order request:

```json
{
  "items": [
    {
      "medicineId": "medicineId",
      "quantity": 2
    }
  ]
}
```

### Lab Tests and Reports

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/lab-tests` | Lists available lab tests. | No |
| POST | `/lab-bookings` | Books a lab test. | Patient/Admin |
| GET | `/lab-bookings/:patientId` | Gets patient lab bookings. | Yes |
| POST | `/lab-reports` | Adds lab report. | Patient/Admin |
| GET | `/lab-reports/:patientId` | Gets patient lab reports. | Yes |

### Reviews, Payments, and Notifications

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| POST | `/reviews` | Adds doctor review and updates rating. | Patient/Admin |
| POST | `/payments/create` | Creates payment for appointment. | Yes |
| GET | `/payments/history` | Gets payment history. | Yes |
| GET | `/notifications` | Gets current user's notifications. | Yes |
| PUT | `/notifications/:id/read` | Marks notification as read. | Yes |

### Admin APIs

| Method | Endpoint | Description | Auth |
| --- | --- | --- | --- |
| GET | `/admin/doctors/pending` | Lists pending doctor verifications. | Admin |
| PUT | `/admin/doctors/:id/verify` | Updates doctor verification status. | Admin |
| GET | `/admin/users` | Lists users. | Admin |
| PUT | `/admin/users/:id/status` | Activates/deactivates user. | Admin |
| GET | `/admin/analytics` | Gets user, doctor, appointment, revenue, and AI usage counts. | Admin |
| GET | `/meta/specializations` | Lists doctor specializations. | No |

## 8. Authentication

Authentication is handled using JSON Web Tokens.

1. A user registers or logs in using email and password.
2. Passwords are hashed using `bcryptjs` before being stored in MongoDB.
3. After successful login or registration, the backend creates a JWT using `jsonwebtoken`.
4. The JWT contains the user's ID and role.
5. Protected routes require the token in the `Authorization` header as a bearer token.
6. The backend verifies the token using `requireAuth`.
7. Role-based authorization is handled using `allowRoles`.

Supported roles:

- `patient`
- `doctor`
- `admin`

Example authorization header:

```text
Authorization: Bearer <jwt-token>
```

The token expires after 7 days.

## 9. User Interface

The user interface is a responsive hospital website/application. Main UI sections include:

- Sticky navigation bar.
- Hero section with hospital image background.
- Service cards for appointments, doctors, medicines, wellness, lab tests, records, emergency care, and consultations.
- Doctor directory with filters and doctor cards.
- Wellness program cards.
- Medicine shopping section with cart and order tracking panel.
- Medical records section.
- Health packages section.
- Online consultation section.
- Patient testimonial slider.
- Health blog cards.
- FAQ and footer.

Suggested screenshots to include in final report:

| Screenshot | Description |
| --- | --- |
| Home Page | Shows hero section and main hospital branding. |
| Services Page | Shows healthcare service cards. |
| Doctor Directory | Shows doctor filters and doctor listing. |
| Medicine Order | Shows pharmacy products and cart. |
| Medical Records | Shows record categories. |
| Online Consultation | Shows video, voice, and chat consultation options. |

Screenshots can be captured after running the frontend at `http://localhost:5173`.

## 10. Testing

Current testing is mainly manual testing. The following areas should be tested:

- User registration and login.
- JWT-protected API access.
- Patient appointment booking.
- Doctor appointment viewing and status update.
- Admin doctor verification.
- AI doctor recommendation.
- Medicine ordering.
- Lab test booking.
- Prescription creation.
- Medical record creation and deletion.
- Payment creation and payment history.
- Notification read status.
- Responsive UI on desktop and mobile screens.

Recommended future testing tools:

- Jest or Vitest for unit testing.
- React Testing Library for frontend component testing.
- Supertest for Express API testing.
- Postman or Thunder Client for API manual testing.
- Playwright or Cypress for end-to-end testing.

## 11. Screenshots or Demo

Demo URL:

```text
Local Frontend: http://localhost:5173
Local Backend: http://localhost:5000
```

Screenshots should be added from the running application:

1. Home page.
2. Doctor directory.
3. Appointment/service cards.
4. Medicine order and cart.
5. Health packages.
6. Online consultation.
7. Medical records.

## 12. Known Issues

- Automated test cases are not currently included.
- The frontend mostly uses local/static UI data and does not connect every section to backend APIs yet.
- Some features such as audio/video consultation use generated placeholder meeting URLs.
- Payment handling is simulated and does not integrate with a real payment gateway.
- File upload for medical records and lab reports is represented using file URL fields, not actual upload storage.
- Email, SMS, and push notifications are stored in the database but are not sent through real external notification services.
- The default development JWT secret should be changed before production deployment.

## 13. Future Enhancements

- Connect all frontend features directly to backend APIs.
- Add real online payment gateway integration.
- Add file upload support using cloud storage.
- Add email/SMS notification providers.
- Add real-time chat using Socket.IO.
- Add real video consultation integration.
- Add doctor dashboard and patient dashboard pages.
- Add admin dashboard UI for analytics and user management.
- Add automated unit, integration, and end-to-end tests.
- Add appointment calendar view.
- Add prescription PDF generation.
- Add medicine delivery tracking.
- Add multilingual support.
- Improve accessibility and keyboard navigation.

## Conclusion

Book A Doctor MERN is a complete healthcare platform concept built with the MERN stack. It demonstrates full-stack development skills including React UI design, Express API development, MongoDB schema design, JWT authentication, role-based access control, and healthcare workflow implementation. The project can be extended into a production-ready hospital management and online consultation system with additional integrations and testing.
