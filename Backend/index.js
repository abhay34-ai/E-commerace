import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import dotenv from "dotenv";
import productRoutes from './routes/productRoutes.js'
import cartRoutes from './routes/cartRoutes.js'
import orderRoutes from "./routes/orderRoutes.js";

dotenv.config(); // Load env vars

const app = express();
const PORT = process.env.PORT || 5000;

// ✅ CORS config
app.use(cors({
  origin: ["http://localhost:5173", "http://localhost:5174"], // Add your frontend URLs here
  credentials: true, // Needed to send cookies

}));


// ✅ Middlewares
app.use(express.json());
app.use(cookieParser());
app.use(express.urlencoded({ extended: true }));





// ✅ Routes
app.use("/api/auth", authRoutes);
app.use("/api/user", userRoutes);
app.use("/api/product",productRoutes)
app.use("/api/cart",cartRoutes)// ✅ Base Route
app.use("/api/order", orderRoutes) // ✅ Correct



app.get("/", (req, res) => {
  res.send("<h1>Welcome to my E-commerce backend</h1>");
});

// ✅ DB Connect + Start server
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
  });
});
