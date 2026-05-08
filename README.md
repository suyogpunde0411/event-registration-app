# Full-Stack Online Event Registration System

A simple, clean, and beginner-friendly full-stack web application built for a Cloud Computing practical. It features role-based access control where "organizers" can create events, and "customers" can view and register for events.

## Features

*   **Role-Based Authentication:** Users can sign up as either a `customer` or an `organizer` using JWT authentication.
*   **Organizer Dashboard:** Organizers can create new events, view a list of events they are hosting, and see all attendees registered for those events.
*   **Customer Dashboard:** Customers can view all upcoming events and register for them with a single click. They can also view a history of their registered events.
*   **Responsive & Clean UI:** Simple, neat interface using plain CSS.
*   **RESTful API:** Node.js + Express backend interacting with a MongoDB database.

## Folder Structure

```
event-registration-app/
│
├── client/                 # React frontend (Vite)
│   ├── src/
│   │   ├── components/     # Reusable components (e.g., Navbar)
│   │   ├── pages/          # Page components (Home, Login, Register, etc.)
│   │   ├── App.jsx         # Routing configuration
│   │   ├── index.css       # Main styles
│   │   └── main.jsx        # Entry point
│   └── package.json        # Frontend dependencies
│
├── server/                 # Node.js backend
│   ├── middleware/         # Custom middleware (JWT auth)
│   ├── models/             # Mongoose schemas (User, Event, Registration)
│   ├── routes/             # Express routes
│   ├── .env                # Environment variables
│   ├── server.js           # Server entry point
│   └── package.json        # Backend dependencies
│
└── README.md               # Project documentation
```

## Tech Stack

*   **Frontend:** React, Vite, React Router, Axios, Plain CSS
*   **Backend:** Node.js, Express.js
*   **Database:** MongoDB, Mongoose
*   **Authentication:** JSON Web Tokens (JWT), bcryptjs for password hashing

---

## How to Run Locally (Windows)

### Prerequisites
*   Node.js installed
*   MongoDB installed and running locally on port `27017`

### 1. Backend Setup

Open a terminal and run the following commands:
```bash
cd server
npm install
npm run dev
```
*(The backend server will run on `http://localhost:5000`)*

**Environment Variables (`server/.env`)**
Make sure the `.env` file in the `server` directory contains:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/event_registration
JWT_SECRET=mysecretkey123
```

### 2. Frontend Setup

Open a **new** terminal and run:
```bash
cd client
npm install
npm run dev
```
*(The frontend application will be accessible at the Vite localhost URL provided in the terminal, usually `http://localhost:5173`)*

**Environment Variables (`client/.env`)**
Make sure the `.env` file in the `client` directory contains:
```env
VITE_API_URL=http://localhost:5000/api
```

---

## Deployment on Ubuntu/Linux EC2

### 1. Server Preparation
*   Launch an Ubuntu EC2 instance and connect to it via SSH.
*   Install Node.js, npm, and Nginx.
*   Set up a cloud database using MongoDB Atlas and get the connection string.

### 2. Backend Deployment using PM2
*   Clone your repository to the EC2 instance.
*   Navigate to the `server` folder, run `npm install`.
*   Create a `.env` file and replace `MONGO_URI` with your MongoDB Atlas connection string.
*   Install PM2 globally: `sudo npm install -g pm2`
*   Start the backend: `pm2 start server.js --name "event-api"`
*   Save the PM2 process: `pm2 save` and `pm2 startup`

### 3. Frontend Deployment using Nginx
*   Navigate to the `client` folder.
*   Create a `.env` file and set `VITE_API_URL` to your EC2 public IP or domain name (e.g., `http://your-ec2-ip:5000/api`).
*   Build the frontend: `npm install` and then `npm run build`.
*   Copy the contents of the generated `dist/` folder to Nginx's public directory (usually `/var/www/html`).
*   Configure Nginx (`/etc/nginx/sites-available/default`) to serve the static files and handle React routing (`try_files $uri /index.html;`).
*   Restart Nginx: `sudo systemctl restart nginx`

---

## API Routes Overview

### Auth (`/api/auth`)
*   `POST /register`: Register a new user (customer or organizer).
*   `POST /login`: Authenticate user and return a JWT.

### Events (`/api/events`)
*   `GET /`: Get a list of all events (Public).
*   `GET /my-events`: Get events hosted by the logged-in organizer (Private/Organizer).
*   `POST /`: Create a new event (Private/Organizer).

### Registrations (`/api/registrations`)
*   `POST /:eventId`: Register a customer for an event (Private/Customer).
*   `GET /my-registrations`: Get all events the logged-in customer registered for (Private/Customer).
*   `GET /event/:eventId`: Get a list of users registered for a specific event (Private/Organizer).

---

## Viva Explanation (Simple Terms)

**Q: What is this project?**
A: It's an Online Event Registration System where organizers can host events and customers can browse and register for them.

**Q: How does the login system work?**
A: When a user registers, their password is encrypted using `bcryptjs` before saving to MongoDB. When they log in with the correct password, the backend generates a secure "ticket" called a JWT (JSON Web Token). The React frontend saves this token in `localStorage` and attaches it to future requests to prove the user is logged in.

**Q: How do you separate Organizers and Customers?**
A: When signing up, the user selects a `role` ("organizer" or "customer"). This role is saved in the database and also encoded inside the JWT. The backend uses middleware to check this role before allowing actions. For example, if a "customer" tries to access the "create event" route, the backend denies the request. The React frontend also checks this role to decide which buttons and pages to show.

**Q: Why use Mongoose?**
A: Mongoose is an ODM (Object Data Modeling) library for MongoDB. It allows us to define strict schemas (like `User` or `Event`) so we don't accidentally insert bad data into the database. It also makes it easy to link data using `populate`—for example, linking a Registration to a specific Event and Customer.

**Q: Why use React and Vite?**
A: React lets us build a fast, single-page application (SPA) where pages change instantly without reloading the browser. Vite is a build tool that makes React development extremely fast compared to older tools like Create React App.
