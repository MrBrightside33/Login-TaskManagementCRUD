import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

export interface AuthenticatedRequest extends Request {
  userId?: string;
  userRole?: string;
}

export function authenticate(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
) {
  try {
    // Get token from Authorization header
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return res.status(401).json({
        code: 401,
        status: "error",
        message: "No token provided. Please login first.",
      });
    }

    const token = authHeader.split(" ")[1];

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as {
      sub: string;
      role: string;
    };

    // Attach userId to request
    req.userId = decoded.sub;
    req.userRole = decoded.role;

    next();
  } catch (error) {
    return res.status(401).json({
      code: 401,
      status: "error",
      message: "Invalid or expired token. Please login again.",
    });
  }
}