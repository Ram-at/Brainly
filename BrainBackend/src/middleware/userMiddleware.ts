import { type NextFunction, type Request, type Response } from "express";
import jwt, { type JwtPayload } from "jsonwebtoken";
import mongoose from "mongoose";

// ✅ Extend Request interface globally
declare global {
  namespace Express {
    interface Request {
      userId?: object;
    }
  }
}

// ✅ Middleware to verify JWT
export const userMiddleware = (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const token = req.headers["authorization"];

    if (!token ) {
      return res
        .status(401)
        .json({ message: "Unauthorized: No token provided" });
    }

    const decoded = jwt.verify(token as string, "1234") as JwtPayload
  //  MongoDB mein agar field ObjectId hai, toh query karte waqt bhi usko ObjectId banana padta hai — string se match nahi hota.
    req.userId = new mongoose.Types.ObjectId(decoded.id);

    next(); // ✅ Pass to next middleware/route
  } catch (error) {
    return res
      .status(403)
      .json({ message: "Forbidden: Invalid or expired token" });
  }
};
