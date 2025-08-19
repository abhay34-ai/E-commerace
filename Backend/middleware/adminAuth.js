import jwt from 'jsonwebtoken'

let JWT_SECRET = process.env.ADMIN_JWT_SECRET;
let ADMIN_EMAIL=process.env.ADMIN_EMAIL;

const adminAuth = async (req,res,next) => {
   try {
    const token = req.cookies.token; 
    if (!token) {
      return res.status(400).json({ message: "Not Authorized - Login Again" });
    }

    const verifyToken = jwt.verify(token, JWT_SECRET);
    if (!verifyToken) {
      return res.status(400).json({ message: "Invalid token" });
    }

    req.adminEmail =ADMIN_EMAIL; // use from token payload
    next();
  } catch (error) {
    return res.status(500).json({ message: `adminAuth error: ${error.message}` });
  }

}

export default adminAuth;