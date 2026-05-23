# BookMyDoctor - Doctor Appointment Web App

**BookMyDoctor** is a full-stack web application designed to make healthcare more accessible by simplifying the process of booking doctor appointments. It offers three levels of login: **Patient**, **Doctor**, and **Admin**, each with distinct features tailored to their roles. The app integrates **online payment gateways (Razorpay)** to facilitate seamless and secure payments. Built using the **MERN stack** (MongoDB, Express.js, React.js, and Node.js), BookMyDoctor provides an efficient, user-friendly experience for both patients and healthcare providers.

## 🛠️ Tech Stack

- **Frontend**: React.js with Vite
- **Backend**: Node.js, Express.js
- **Database**: MongoDB (Atlas)
- **Payment Gateway**: Razorpay
- **Image Management**: Cloudinary
- **Authentication**: JSON Web Token (JWT)

## 🔑 Key Features

### 1. Three-Level Authentication

- **Patient Login**:
  - Patients can sign up, log in, and book appointments with doctors.
  - Manage appointments (view, cancel, or reschedule).
  - Secure online payment options available (Cash, Razorpay).
  - User profile with editable information (name, email, address, gender, birthday, profile picture).

- **Doctor Login**:
  - Doctors can log in and manage appointments.
  - Dashboard displays earnings, number of patients, number of appointments, and latest bookings.
  - Update profile details (description, fees, address, availability status).
  - View appointment details (patient info, payment mode, appointment status).

- **Admin Login**:
  - Admins can create, edit, and delete doctor profiles.
  - Dashboard with analytics: total doctors, total appointments, total patients, and recent bookings.
  - Add new doctors (image, specialty, email, password, degree, address, experience, fees, description).
  - View and manage all appointments (cancel or mark as completed).

### 2. Home Page

- User-friendly layout with:
  - **Search for doctors** based on specialties (6 specialties available)
  - **View top doctors** and their profiles
  - Additional sections: About Us, Privacy Policy, Contact
- **Footer** includes navigation links

### 3. All Doctors Page

- Lists all available doctors
- Users can **filter doctors by specialty**
- Clicking on a doctor's profile redirects to the **Doctor Appointment Page**

### 4. Doctor Appointment Page

- Displays detailed information about the selected doctor:
  - Profile picture, qualification, experience, and description
  - **Appointment booking form**: Choose date, time, and payment method
  - Online payment options: **Cash** or **Razorpay**
  - Related doctors section at the bottom
- Users need to **create an account or log in** before booking

### 5. Admin Panel

- **Dashboard**: Statistics on doctors, appointments, patients, and recent bookings
- **Add Doctor**: Form to add new doctor profile with image upload (Cloudinary)
- **Doctor List**: View all registered doctors with options to **edit** or **delete**
- **Appointments**: List all appointments with patient details and admin actions

### 6. Doctor Dashboard

- **Earnings Overview**: Total earnings from completed appointments
- **Appointments List**: View detailed list of patient appointments with actions
- **Profile Management**: Update profile information and availability

## 💳 Payment Integration

- Supports multiple payment methods:
  - **Cash Payment**: Manual payment
  - **Razorpay Integration**: Secure online payment
- Ensures a secure and smooth payment experience

## 🌐 Project Setup

To set up and run this project locally:

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- MongoDB Atlas account (cloud database)
- Razorpay account (for payment integration)
- Cloudinary account (for image management)

### 1. Clone the Repository

```bash
git clone https://github.com/Govind-Mishra23/BookMyDoctor.git
cd BookMyDoctor
```

### 2. Install Dependencies

```bash
# Backend
cd backend
npm install

# Frontend (in a new terminal)
cd frontend
npm install

# Admin Panel (in a new terminal)
cd admin
npm install
```

### 3. Configure Environment Variables

#### Backend `.env` (create in `/backend` folder)

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/appointy

# JWT
JWT_SECRET=your_jwt_secret_key_here

# Razorpay (Get from https://dashboard.razorpay.com)
RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
RAZORPAY_SECRET=xxxxxxxxxxxxxxxxxxxxx

# Cloudinary (Get from https://cloudinary.com)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Admin Credentials
ADMIN_EMAIL=admin@example.com
ADMIN_PASSWORD=your_admin_password

# Port
PORT=4000
```

#### Frontend `.env.local` (create in `/frontend` folder)

```env
VITE_BACKEND_URL=http://localhost:4000
VITE_RAZORPAY_KEY_ID=rzp_test_xxxxxxxxxxxxx
```

#### Admin Panel `.env.local` (create in `/admin` folder)

```env
VITE_BACKEND_URL=http://localhost:4000
```

### 4. Run the Application

Open 3 different terminals:

**Terminal 1 - Backend (API runs on port 4000)**

```bash
cd backend
npm start
```

**Terminal 2 - Frontend (Patient UI runs on port 5173)**

```bash
cd frontend
npm run dev
```

**Terminal 3 - Admin Panel (runs on port 5174)**

```bash
cd admin
npm run dev
```

### 5. Access the Application

- **Patient UI**: http://localhost:5173
- **Admin Panel**: http://localhost:5174
- **Backend API**: http://localhost:4000

### 6. (Optional) Seed Sample Data

To populate the database with sample doctors and patients:

```bash
cd backend
node seedData.js
```

This will create:

- 6 sample doctors with various specialties
- 2 sample patient accounts

## 📦 Folder Structure

```plaintext
BookMyDoctor/
│
├── backend/                  # Node.js + Express.js API
│   ├── controllers/          # API business logic
│   ├── models/               # MongoDB schemas
│   ├── routes/               # API endpoints
│   ├── middleware/           # Auth & error handling
│   ├── config/               # Configuration
│   ├── seedData.js           # Database seed script
│   ├── server.js             # Entry point
│   ├── .env                  # Environment variables (git ignored)
│   └── package.json
│
├── frontend/                 # React.js Patient UI (Vite)
│   ├── src/
│   │   ├── pages/            # React pages
│   │   ├── components/       # React components
│   │   ├── context/          # State management (AppContext)
│   │   ├── assets/           # Images & static files
│   │   └── App.jsx
│   ├── index.html
│   ├── .env.local            # Environment variables (git ignored)
│   └── package.json
│
├── admin/                    # React.js Admin Panel (Vite)
│   ├── src/
│   │   ├── pages/            # Admin pages
│   │   ├── components/       # Admin components
│   │   ├── context/          # Admin state (AdminContext)
│   │   ├── assets/           # Images & static files
│   │   └── App.jsx
│   ├── index.html
│   ├── .env.local            # Environment variables (git ignored)
│   └── package.json
│
├── .env.example              # Environment variables template
├── .gitignore                # Git ignore rules
├── README.md                 # This file
└── package.json              # Root package.json (if any)
```

## 🤝 Contributing

We welcome contributions! Please feel free to:

- Submit issues and bug reports
- Fork the repository
- Create pull requests with improvements
- Suggest new features

## 📝 Sample Credentials

### Admin Account

- **Email**: admin@example.com
- **Password**: password123

### Sample Patient Accounts

- **Email**: john.smith@email.com
- **Password**: password123

- **Email**: emily.brown@email.com
- **Password**: password123

## 🌟 Acknowledgements

- Thanks to the developers and contributors of:
  - [MongoDB](https://www.mongodb.com/) - NoSQL Database
  - [Express.js](https://expressjs.com/) - Backend Framework
  - [React.js](https://react.dev/) - Frontend Library
  - [Node.js](https://nodejs.org/) - Runtime Environment
  - [Razorpay](https://razorpay.com/) - Payment Gateway
  - [Cloudinary](https://cloudinary.com/) - Image Management
  - [Vite](https://vitejs.dev/) - Frontend Build Tool
  - [Mongoose](https://mongoosejs.com/) - MongoDB ODM

## 📄 License

This project is open source and available under the MIT License.

---

**Happy coding! 🚀**
