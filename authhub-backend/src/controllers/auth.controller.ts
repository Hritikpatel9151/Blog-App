import { Request, Response, NextFunction } from "express";
import bcrypt from "bcryptjs";
import {
  generateRefreshToken,
  generateToken,
  revokeToken,
  verifyToken,
} from "../utils/token";
import User from "../models/User";
import { AuthRequest } from "../middleware/auth.middleware";
import { emailQueue } from "../jobs/email.queue";
import logger from "../utils/logger";
// import cloudinary from "../config/cloudinary";
// import fs from "fs";

type Controller = (
  req: Request,
  res: Response,
  next: NextFunction
) => Promise<any>;

export const register: Controller = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    const existing = await User.findOne({ email });
    if (existing) {
      logger.warn(`Register attempt failed - User already exists: ${email}`);
      return res.status(409).json({ message: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, password: hashedPassword });

    await emailQueue.add("send-welcome", {
      to: user.email,
      subject: "Welcome to AuthHub 🎉",
      text: `Hi ${user.name}, welcome aboard!`,
    });

    logger.info(`✅ User registered: ${email}`);

    res.status(201).json({ user: { id: user._id, email: user.email } });
  } catch (err) {
    logger.error(`❌ Registration failed: ${err}`);
    res.status(500).json({ message: "Registration failed", error: err });
  }
};

export const login: Controller = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      logger.warn(`Login failed - Invalid email: ${email}`);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      logger.warn(`Login failed - Incorrect password for: ${email}`);
      return res.status(401).json({ message: "Invalid credentials" });
    }

    const tokens = await generateToken(user._id.toString());
    const refreshToken = await generateRefreshToken(user._id.toString());

    res.cookie("refreshToken", refreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info(`✅ User logged in: ${email}`);

    res.status(200).json({ user: { id: user._id, email: user.email }, tokens });
  } catch (err) {
    logger.error(`❌ Login failed: ${err}`);
    res.status(500).json({ message: "Login failed", error: err });
  }
};

export const getProfile: Controller = async (req: AuthRequest, res) => {
  try {
    const user = await User.findById(req.user?.userId).select("-password");
    if (!user) {
      logger.warn(`⚠️ Profile not found for ID: ${req.user?.userId}`);
      return res.status(404).json({ message: "User not found" });
    }

    logger.info(`👤 Profile retrieved: ${user.email}`);
    res.json(user);
  } catch (err) {
    logger.error(`❌ Error retrieving profile: ${err}`);
    res.status(500).json({ message: "Error retrieving profile", error: err });
  }
};

export const refreshToken: Controller = async (req: AuthRequest, res) => {
  try {
    const token = req.cookies.refreshToken?.refreshToken;
    if (!token) {
      logger.warn(`⚠️ Refresh token missing`);
      return res.status(401).json({ message: "Missing refresh token" });
    }

    const decoded = (await verifyToken(token)) as { userId: string };
    if (!decoded) {
      logger.warn(`⚠️ Invalid refresh token`);
      return res.status(401).json({ message: "Invalid token" });
    }

    await revokeToken(token);
    const newAccessToken = await generateToken(decoded.userId);
    const newRefreshToken = await generateRefreshToken(decoded.userId);

    res.cookie("refreshToken", newRefreshToken, {
      httpOnly: true,
      secure: true,
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    });

    logger.info(`🔄 Token refreshed for userId: ${decoded.userId}`);

    res.json(newAccessToken);
  } catch (err) {
    logger.error(`❌ Refresh token failed: ${err}`);
    res.status(500).json({ message: "Error refreshing token", error: err });
  }
};

export const logout: Controller = async (req, res) => {
  try {
    const token = req.cookies.refreshToken;
    if (token) {
      await revokeToken(token);
      res.clearCookie("refreshToken");
    }

    logger.info(`🚪 User logged out`);
    res.status(200).json({ message: "Logged out successfully" });
  } catch (err) {
    logger.error(`❌ Logout failed: ${err}`);
    res.status(500).json({ message: "Logout failed", error: err });
  }
};

export const uploadProfileImage: Controller = async (req: AuthRequest, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: "No file uploaded" });

    // const result = await cloudinary.uploader.upload(req.file.path, {
    //   folder: "authhub-profiles",
    // });

    // fs.unlinkSync(req.file.path); // remove local file
    const user = await User.findByIdAndUpdate(
      req.user?.userId,
      // { profileImage: result.secure_url },
      { profileImage: req.file.path },
      { new: true }
    ).select("-password");

    if (!user) return res.status(404).json({ message: "User not found" });

    logger.info(`🖼️ Profile image uploaded for userId: ${user._id}`);

    res.status(200).json({ message: "Image uploaded", user });
  } catch (err) {
    logger.error(`❌ Upload failed: ${err}`);
    res.status(500).json({ message: "Upload failed", error: err });
  }
};
