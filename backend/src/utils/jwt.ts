import jwt, { JwtPayload, SignOptions } from 'jsonwebtoken';
import config from '../config/config.js';

export interface TokenPayload extends JwtPayload {
  userId: string;
  role: 'student';
}

export const generateAccessToken = (payload: {
  userId: string;
  role: 'student';
}): string =>
  jwt.sign(payload, config.jwtSecret, {
    expiresIn: config.jwtExpiresIn as SignOptions['expiresIn'],
    algorithm: 'HS256',
  });

export const verifyAccessToken = (token: string): TokenPayload => {
  const decoded = jwt.verify(token, config.jwtSecret);

  if (
    typeof decoded === 'string' ||
    typeof decoded.userId !== 'string' ||
    decoded.role !== 'student'
  ) {
    throw new Error('Invalid token payload');
  }

  return decoded as TokenPayload;
};
