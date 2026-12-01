# Student Record Management System

A full-stack MERN (MongoDB, Express.js, React.js, Node.js) web application for managing student records through a clean, responsive admin dashboard and a RESTful API.

---

## Technologies Used

### Frontend
- **React.js** (v18) with functional components and hooks (`useState`, `useEffect`, `useCallback`)
- **Vite** (dev server and production bundler)
- **Bootstrap 5** & custom CSS (`App.css`)
- **Axios** (HTTP client for backend API requests)

### Backend
- **Node.js** & **Express.js** (v5)
- **MongoDB** & **Mongoose** (ODM with schema validation)
- **dotenv** (environment variable management)
- **CORS** (Cross-Origin Resource Sharing)
- **Nodemon** (development auto-reload)

---

## Main Application Features

- **Admin Dashboard**: Live statistics for **Total Students**, **Departments**, and **Active Semesters**, plus a **Recent Students** table.
- **Add Student**: Responsive 8-field form (`studentName`, `rollNumber`, `email`, `department`, `semester`, `section`, `contactNumber`, `address`) with client-side validation (`validateStudent`) and duplicate roll number handling.
- **View Students**: Responsive table displaying all MongoDB student records with loading states, empty-state messaging, and confirmation before deletion.
- **Edit / Update Student**: Pre-loads existing student details via `GET /api/students/:id` and updates records via `PUT /api/students/:id`.
- **Search Students**: Case-insensitive partial search by student name or roll number (`GET /api/students/search?name=...`).
- **Centralized Backend Error Handling**: Meaningful JSON error responses for validation errors, invalid MongoDB ObjectIds, duplicate roll numbers, malformed JSON payloads, and unmatched routes.

---

## Project Structure

```text
Student-Record-Management/
├── backend/
│   ├── config/
│   │   └── db.js                         # MongoDB connection setup
│   ├── controllers/
│   │   └── studentController.js          # CRUD & search controller logic
│   ├── middleware/
│   │   └── errorMiddleware.js            # 404 & centralized error handler
│   ├── models/
│   │   └── Student.js                    # Mongoose Student schema & validation
│   ├── routes/
│   │   └── studentRoutes.js              # /api/students Express router
│   ├── .env                              # Environment variables (ignored by Git)
│   ├── .gitignore
│   ├── package.json
│   ├── seed.js                           # Database seed script (12 sample students)
│   └── server.js                         # Express app entry point
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.jsx                # Top header bar
│   │   │   ├── RecentStudents.jsx        # Recent students table component
│   │   │   ├── Sidebar.jsx               # Responsive sidebar navigation
│   │   │   └── StatCard.jsx              # Dashboard statistic card
│   │   ├── pages/
│   │   │   ├── AddStudent.jsx            # Add student form page
│   │   │   ├── Dashboard.jsx             # Admin dashboard overview
│   │   │   ├── EditStudent.jsx           # Edit student form page
│   │   │   └── ViewStudents.jsx          # Student directory, search & delete
│   │   ├── services/
│   │   │   └── studentService.js         # Axios API service layer
│   │   ├── utils/
│   │   │   └── validateStudent.js        # Shared form validation helper
│   │   ├── App.css                       # Custom blue/white/light-gray styles
│   │   ├── App.jsx                       # Main layout & page state
│   │   └── main.jsx                      # React entry point
│   ├── .gitignore
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
├── postman/
│   ├── Student-Record-Management.postman_collection.json
│   └── Student-Record-Management.postman_environment.json
└── README.md
```

---

## Prerequisites

Make sure you have the following installed:
- **Node.js** (v18 or higher) and **npm**
- **MongoDB** (either a local MongoDB Community Server or a free **MongoDB Atlas** cluster)
- **Postman** (optional, for API testing)

---

## MongoDB Atlas Configuration

If you are using MongoDB Atlas instead of a local MongoDB server:

1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas) and create a new cluster.
2. Under **Database Access**, create a database user with a username and password.
3. Under **Network Access**, add your IP address (or `0.0.0.0/0` for development access).
4. Click **Connect** → **Drivers**, and copy the connection string.
5. Replace `<username>`, `<password>`, and add a database name (e.g., `student-record-management`), then paste it into `backend/.env` as `MONGO_URI`.

---

## Environment Variables Setup

Create or update `backend/.env` with the following variables:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/student-record-management
```

> **Note:** If using MongoDB Atlas, replace `MONGO_URI` with your Atlas connection string:
> `MONGO_URI=mongodb+srv://<username>:<password>@<cluster-url>/student-record-management?retryWrites=true&w=majority`

---

## Installation

Install dependencies for both the backend and frontend in separate commands:

```bash
# 1. Install backend dependencies
cd backend
npm install

# 2. Install frontend dependencies
cd ../frontend
npm install
```

---

## Running the Application

Open two terminals:

### 1. Start the Backend Server

```bash
cd backend
npm run dev
```

- Development mode uses `nodemon` and runs on **http://localhost:5000**.
- For production mode, run `npm start`.

### 2. Start the Frontend Dev Server

```bash
cd frontend
npm run dev
```

- Vite runs the React app on **http://localhost:5173**.

---

## Seeding Sample Students

The backend includes a seed script ([seed.js](file:///d:/Student%20Record%20Management/backend/seed.js)) with **12 realistic sample student records** across multiple departments and semesters. It checks for existing roll numbers before inserting, so it prevents duplicate entries and never deletes existing records.

To populate your MongoDB database with the sample students:

```bash
cd backend
npm run seed
```

---

## API Endpoints

Base URL: `http://localhost:5000/api/students`

| HTTP Method | Endpoint | Description |
| :--- | :--- | :--- |
| `POST` | `/api/students` | Add a new student |
| `GET` | `/api/students` | Get all students |
| `GET` | `/api/students/search?name=Ali` | Search students by name or roll number (supports partial matches) |
| `GET` | `/api/students/:id` | Get a single student by MongoDB ID |
| `PUT` | `/api/students/:id` | Update a student by ID |
| `DELETE` | `/api/students/:id` | Delete a student by ID |

---

## Testing with Postman

A ready-to-use Postman collection and environment are included in the `postman/` folder:

1. Start MongoDB and run the backend server (`cd backend && npm run dev`).
2. Open **Postman** and click **Import**.
3. Import both files from `postman/`:
   - `Student-Record-Management.postman_collection.json`
   - `Student-Record-Management.postman_environment.json`
4. Select the **Student Record Management - Local** environment from the top-right dropdown (`baseUrl` is set to `http://localhost:5000`).
5. Run **POST Add Student** first—its test script automatically saves the created `_id` to `{{studentId}}` so **GET Student By ID**, **PUT Update Student**, and **DELETE Student** work immediately.

---

## Screenshots

> Add screenshots of the running application to a `screenshots/` folder and update the paths below.

- **Dashboard Overview**: `![Dashboard Overview](./screenshots/dashboard.png)`
- **Add Student Form**: `![Add Student](./screenshots/add-student.png)`
- **View & Search Students**: `![View Students](./screenshots/view-students.png)`
- **Edit Student Form**: `![Edit Student](./screenshots/edit-student.png)`

---

## Project Information

- **Project Name**: Student Record Management System
- **Author**: Student / Developer
- **License**: ISC
