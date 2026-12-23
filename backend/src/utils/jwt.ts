import { randomUUID } from 'node:crypto';
import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken';
import config from '../config/config.js';

export interface TokenData {
  userId: string;
  role: 'student';
}

export interface CustomJwtPayload extends JwtPayload, TokenData {}

const sign = (
  payload: TokenData & { jti?: string },
  secret: string,
  expiresIn: string
): string =>
  jwt.sign(payload, secret, {
    expiresIn: expiresIn as SignOptions['expiresIn'],
    algorithm: 'HS256',
  });

const verify = (token: string, secret: string): CustomJwtPayload => {
  const decoded = jwt.verify(token, secret);

  if (
    typeof decoded === 'string' ||
    typeof decoded.userId !== 'string' ||
    (decoded.role !== 'user' && decoded.role !== 'admin')
  ) {
    throw new Error('Invalid token payload');
  }

  return decoded as CustomJwtPayload;
};

export const generateAccessToken = (payload: TokenData): string =>
  sign(payload, config.jwtSecret, config.jwtExpiresIn);

export const generateRefreshToken = (payload: TokenData): string =>
  sign(
    { ...payload, jti: randomUUID() },
    config.jwtRefreshSecret,
    config.jwtRefreshExpiresIn
  );

export const verifyAccessToken = (token: string): CustomJwtPayload =>
  verify(token, config.jwtSecret);

export const verifyRefreshToken = (token: string): CustomJwtPayload =>
  verify(token, config.jwtRefreshSecret);

export const getTokenExpiryDate = (token: string): Date => {
  const decoded = jwt.decode(token);

  if (!decoded || typeof decoded === 'string' || typeof decoded.exp !== 'number') {
    throw new Error('Token has no expiry date');
  }

  return new Date(decoded.exp * 1000);
};
