import jwt from "jsonwebtoken";
import redis from "../config/redis";

export const generateToken = async(userId: string) => {
  const accessToken = jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: "15m",
  });
  return { accessToken };
};

export const generateRefreshToken = async(userId: string) => {
  const refreshToken = jwt.sign({ userId }, process.env.JWT_SECRET!, {
    expiresIn: "7d",
  });
  // Store refresh token in Redis with expiration
  // await redis.set(refreshToken, userId, {
  //   EX: 7 * 24 * 60 * 60, // 7 days
  // });
  return { refreshToken };
};


export const verifyToken = async(token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) ;
    // Check Redis if token is valid
    // const exists = await redis.get(token);
    // if (!exists) throw new Error("Refresh token blacklisted or invalid");
    return decoded;
  } catch (err) {
    return null;
  }
};
export const verifyRefreshToken = async(token: string) => {
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET!) ;
    // Check Redis if token is valid
    // const exists = await redis.get(token);
    // if (!exists) throw new Error("Refresh token blacklisted or invalid");
    return decoded;
  } catch (err) {
    return null;
  }
}


export const revokeToken = async (token: string) => {
  await redis.del(token);
};