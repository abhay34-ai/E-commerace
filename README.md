
# 🛒 MERN  E-Commerce One Cart 

A full-stack **E-Commerce web application** built with the **MERN stack** (MongoDB, Express.js, React.js, Node.js).  
It includes **user authentication, product management, admin portal, cloud-based media uploads, and payment/order tracking**.

---

## 🚀 Features

### 👤 User Features
- Register and Login (JWT authentication + Google login via Firebase)
- Browse products by category, price, and search
- Add items to cart / wishlist
- Secure checkout and order placement
- View past orders and track status

### 🛠️ Admin Portal
- Role-based authorization (Admin / User)
- Add, edit, and delete products
- Upload product images using **Cloudinary**
- Manage users and orders
- Update order delivery status in real-time

### 🔑 Authentication & Authorization
- Email/Password authentication using **JWT & bcrypt**
- Google login using **Firebase Authentication**
- Role-based access control for admin/user dashboards

### 📦 Product & Order Management
- Product CRUD (Create, Read, Update, Delete)
- Stock & inventory management
- Order status updates (Pending → Shipped → Delivered)

### ☁️ Tech Stack
**Frontend**: React, Redux Toolkit, Tailwind CSS  
**Backend**: Node.js, Express.js, MongoDB, Mongoose  
**Auth**: JWT, bcrypt, Firebase Google Login  
**Image Storage**: Cloudinary  
**Database**: MongoDB Atlas  
**Deployment**: Vercel (frontend), Render/Heroku (backend)

---

## 📂 Project Structure

```bash
📦 MERN-Ecommerce
 ┣ 📂 backend        # Express + MongoDB backend
 ┃ ┣ 📂 models       # Mongoose schemas
 ┃ ┣ 📂 routes       # API routes
 ┃ ┣ 📂 controllers  # Business logic
 ┃ ┣ 📂 middleware   # Auth middlewares
 ┃ ┣ server.js       # Entry point
 ┃
 ┣ 📂 frontend       # React frontend
 ┃ ┣ 📂 src
 ┃ ┃ ┣ 📂 components # Reusable UI components
 ┃ ┃ ┣ 📂 pages      # Pages (Home, Cart, Login, Admin Dashboard)
 ┃ ┃ ┣ App.js
 ┃ ┃ ┗ index.js
 ┃
 ┣ 📂 admin          # Admin portal (React app or same frontend with role-based routes)
 ┣ README.md
````

---

## 🛠️ Installation & Setup

1. Clone repo

   ```bash
   git clone https://github.com/abhay34-ai/MERN-Ecommerce.git
   cd MERN-Ecommerce
   ```

2. Install dependencies for backend and frontend

   ```bash
   cd backend && npm install
   cd ../frontend && npm install
   ```

3. Create `.env` in `backend` and add:

   ```env
   MONGO_URI=your_mongodb_connection_string
   JWT_SECRET=your_jwt_secret
   CLOUDINARY_CLOUD_NAME=your_cloudinary_name
   CLOUDINARY_API_KEY=your_cloudinary_key
   CLOUDINARY_API_SECRET=your_cloudinary_secret
   FIREBASE_API_KEY=your_firebase_api_key
   ```

4. Run the project

   ```bash
   # Run backend
   cd backend && npm start

   # Run frontend
   cd frontend && npm start
   ```

---



## 🔗 Links

* 🌐 **Portfolio**: [abhay-portfolio-34.vercel.app](https://abhay-portfolio-34.vercel.app)
* 💼 **LinkedIn**: [linkedin.com/in/abhay-thakre-a402b1370](https://www.linkedin.com/in/abhay-thakre-a402b1370/)
* 📧 **Email**: [thakreabhay450@gmail.com](mailto:thakreabhay450@gmail.com)

---

## ⭐ Contribution

Pull requests are welcome. For major changes, open an issue first to discuss.

---

## 📜 License

This project is licensed under the MIT License.
