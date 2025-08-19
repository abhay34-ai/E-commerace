import bcrypt from "bcryptjs";
import User from "../model/userModel.js";
import generateToken from "../config/generateToken.js";
import generateAdminToken from "../config/adminTokenGen.js";


// ================== REGISTER ==================
export const register = async (req, res) => {
  const { name, email, password } = req.body;

  try {
    // Check if user exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json("User already exists");
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const newUser = await User.create({
      name,
      email,
      password: hashedPassword,
    });

    res.status(201).json({ message: "User registered", user: newUser });
  } catch (error) {
    res.status(500).json({ error: "Register error", message: error.message });
  }
};

// ================== LOGIN ==================
export const login = async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user
    const user = await User.findOne({ email });
    if (!user) return res.status(404).json("User not found");

    // Compare password
    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) return res.status(401).json("Invalid credentials");

    // Generate token
    const token =await generateToken(user._id);


// Store in request object
  req.token = token;    // Set token in cookie
    res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })
      .json({ message: "Login successful", user });
  } catch (error) {
    res.status(500).json({ error: "Login error", message: error.message });
  }
};

// ================== LOGOUT ==================
export const logout = (req, res) => {
  try {
      res.clearCookie("token").json({ message: "Logged out" });

  } catch (error) {
    console.log("logout Error")
    res.status(500).json({ error: "Logout error", message: error.message });
  }
};











// ================== GOOGLE LOGIN ==================
export const googleLogin = async (req, res) => {
  const { name, email } = req.body;

  if (!email) return res.status(400).json({ error: "Email is required" });

  try {
    // Check if user exists
    let user = await User.findOne({ email });

    if (!user) {
      // Create new user (no password)
      user = await User.create({ name, email, password: "" });
    }

    // Generate JWT
    const token = await generateToken(user._id);

    // Set token in HTTP-only cookie
    res
      .cookie("token", token, {
        httpOnly: true,
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days
      })
      .json({ message: "Google login successful", user });
  } catch (error) {
    console.error("Google login error:", error);
    res.status(500).json({ error: "Google login failed", message: error.message });
  }
};
























// ================== Admin LogIn  ==================
const ADMIN_EMAIL=process.env.ADMIN_EMAIL
const ADMIN_PASSWORD=process.env.ADMIN_PASSWORD

export const adminLogin = (req, res) => {
  try {
    const { email, password } = req.body;

    // Direct comparison with env vars (plain text)
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      // Generate admin token
      const token = generateAdminToken(email);
    
      // Set cookie and respond
      res
  .cookie("token", token, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000, 
  })
  .json({ 
    message: "Admin login successful",
    token: token
  });

    } else {
      res.status(401).json({ error: "Invalid admin credentials" });
    }
  } catch (error) {
    console.log("Admin Login error:", error);
    res.status(500).json({ error: "Admin login error", message: error.message });
  }
};
