import jwt from "jsonwebtoken";

let JWT_SECRET = process.env.ADMIN_JWT_SECRET;

const generateAdminToken = (email) => {
  try {
    const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "7d" });
    return token;
  } catch (error) {
    console.error("Error generating admin token:", error);
    throw error;
  }
};

export default generateAdminToken;


