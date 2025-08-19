import jwt from "jsonwebtoken";

const JWT_SECRET = process.env.JWT_SECRET ;

export const isAuth = async (req, res, next) => {
  try {
const token = req.body?.token || req.cookies?.token;
console.log("Cookies from request:", req.cookies);
console.log("Token from body:", req.body?.token);

    if (!token) {
      return res.status(401).json({ message: "Unauthorized: No token provided" });
    }

    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET);


    if (!decoded ) {
    return res.status(401).json({ message: "Unauthorized: Token verification failed" });
    }


    req.userId = decoded.userId;

    // Pass control to next middleware
    next();

  } catch (error) {
    console.error("isAuth error", error);
    return res.status(401).json({ message: "Unauthorized: Invalid token" });
  }
};

export default isAuth;
