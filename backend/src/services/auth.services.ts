import { createHash } from 'node:crypto';
import bcrypt from 'bcrypt';
import type { Types } from 'mongoose';
import { RefreshTokenModel } from '../models/refreshToken.model.js';
import { UserModel, type User } from '../models/user.model.js';
import { LoginUserData, RegisterUserData } from '../types/user.types.js';
import { ApiError as AppError } from '../utils/ApiError.js';
import {
  generateAccessToken,
  generateRefreshToken,
  getTokenExpiryDate,
  verifyRefreshToken,
} from '../utils/jwt.js';

const hashToken = (token: string): string =>
  createHash('sha256').update(token).digest('hex');

// whitelist: passwordHash can never leak
const toPublicUser = (user: User & { _id: Types.ObjectId }) => ({
  id: user._id.toString(),
  name: user.name,
  email: user.email,
  role: user.role,
  createdAt: user.createdAt,
  updatedAt: user.updatedAt,
});

const issueTokens = async (user: { id: string; role: User['role'] }) => {
  const payload = {
    userId: user.id,
    role: user.role,
  } as const;
  const accessToken = generateAccessToken(payload);
  const refreshToken = generateRefreshToken(payload);

  await RefreshTokenModel.create({
    userId: user.id,
    tokenHash: hashToken(refreshToken),
    expiresAt: getTokenExpiryDate(refreshToken),
  });

  return { accessToken, refreshToken };
};

const validateRefreshToken = (token: string) => {
  try {
    return verifyRefreshToken(token);
  } catch {
    throw new AppError(401, 'Invalid or expired refresh token');
  }
};

const registerUser = async (data: RegisterUserData) => {
  const existingUser = await UserModel.findOne({ email: data.email });

  if (existingUser) {
    throw new AppError(409, 'Email already in use');
  }

  const passwordHash = await bcrypt.hash(data.password, 10);

  const user = await UserModel.create({
    name: data.name,
    email: data.email,
    passwordHash,
  });

  const publicUser = toPublicUser(user);
  const tokens = await issueTokens(publicUser);

  return { ...tokens, user: publicUser };
};

const loginUser = async (data: LoginUserData) => {
  const user = await UserModel.findOne({ email: data.email }).select('+passwordHash');

  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw new AppError(401, 'Invalid email or password');
  }

  const publicUser = toPublicUser(user);
  const tokens = await issueTokens(publicUser);

  return { ...tokens, user: publicUser };
};

const refreshToken = async (token: string) => {
  const payload = validateRefreshToken(token);
  const tokenHash = hashToken(token);

  const storedToken = await RefreshTokenModel.findOne({ tokenHash });

  if (
    !storedToken ||
    storedToken.userId.toString() !== payload.userId ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= new Date()
  ) {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  const user = await UserModel.findById(storedToken.userId);

  if (!user) {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  const tokens = await issueTokens(toPublicUser(user));

  await RefreshTokenModel.updateOne({ _id: storedToken._id }, { revokedAt: new Date() });

  return tokens;
};

const logout = async (token: string) => {
  const payload = validateRefreshToken(token);
  const tokenHash = hashToken(token);

  const storedToken = await RefreshTokenModel.findOne({ tokenHash });

  if (
    !storedToken ||
    storedToken.userId.toString() !== payload.userId ||
    storedToken.revokedAt ||
    storedToken.expiresAt <= new Date()
  ) {
    throw new AppError(401, 'Invalid or expired refresh token');
  }

  await RefreshTokenModel.updateOne({ _id: storedToken._id }, { revokedAt: new Date() });
};

export default { registerUser, loginUser, refreshToken, logout };