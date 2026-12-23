import bcrypt from 'bcrypt';
import type { HydratedDocument } from 'mongoose';
import { UserModel, type User } from '../models/user.model.js';
import { LoginUserData, RegisterUserData } from '../types/user.types.js';
import { AppError } from '../utils/AppError.js';
import { generateAccessToken } from '../utils/jwt.js';

const toPublicUser = (user: HydratedDocument<User>) => {
  const { passwordHash: _passwordHash, ...publicUser } = user.toObject();
  return publicUser;
};

const issueAccessToken = (user: HydratedDocument<User>): string =>
  generateAccessToken({ userId: user.id, role: 'student' });

const registerUser = async (data: RegisterUserData) => {
  const existingUser = await UserModel.exists({ email: data.email });

  if (existingUser) {
    throw new AppError(409, 'Email already in use');
  }

  const passwordHash = await bcrypt.hash(data.password, 10);
  const user = await UserModel.create({
    name: data.name,
    email: data.email,
    passwordHash,
  });

  return {
    accessToken: issueAccessToken(user),
    user: toPublicUser(user),
  };
};

const loginUser = async (data: LoginUserData) => {
  const user = await UserModel.findOne({ email: data.email }).select('+passwordHash');

  if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
    throw new AppError(401, 'Invalid email or password');
  }

  return {
    accessToken: issueAccessToken(user),
    user: toPublicUser(user),
  };
};

export default { registerUser, loginUser };
