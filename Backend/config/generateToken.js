// config/generateToken.js
import jwt from "jsonwebtoken";

// Optional: Use .env instead of hardcoding
const JWT_SECRET = process.env.JWT_SECRET ;

// ================== TOKEN GENERATOR ==================
const generateToken = (userId) => {
  return jwt.sign({ userId }, JWT_SECRET, { expiresIn: "7d" });
};

export default generateToken;




