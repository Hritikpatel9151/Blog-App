/**
 * @swagger
 * /api/auth/register:
 *   post:
 *     summary: Register a new user
 *     tags: [Auth]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required: [name, email, password]
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */

import { Router } from "express";
import {
  register,
  login,
  getProfile,
  refreshToken,
  logout,
  uploadProfileImage,
} from "../controllers/auth.controller";
import { authMiddleware, authorize } from "../middleware/auth.middleware";
import { validate } from "../middleware/validate.middleware";
import { registerSchema, loginSchema } from "../validators/auth.validator";
import upload from "../middleware/upload.middleware";
import { loginLimiter } from "../middleware/rateLimit.middleware";

const userRouter = Router();

userRouter.post("/register", validate(registerSchema), register);
userRouter.post("/login", loginLimiter, validate(loginSchema), login);
userRouter.post("/logout", logout);

userRouter.get("/profile", authMiddleware, authorize("user"), getProfile);
userRouter.post(
  "/upload-profile",
  authMiddleware,
  upload.single("profile"),
  uploadProfileImage
);
userRouter.post("/refresh-token", authMiddleware, refreshToken);

export default userRouter;
