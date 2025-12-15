import jwt from "jsonwebtoken"
import dotenv from "dotenv"

dotenv.config({
  path: "../.env"
})

// auth middleware to check whether user is logged in or security pov

const checkAuth = (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];

  if (!token) return res.status(401).json({ message: "No token provided" });

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = decoded.userId;
    next();
  } catch (error) {
    res.status(401).json({ message: "Invalid token" });
  }

}

export default checkAuth