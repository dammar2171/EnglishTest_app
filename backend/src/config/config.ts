import dotenv from 'dotenv';

dotenv.config();

interface Configuration {
  port: number;
  host: string;
  clientUrl:string;
  databaseUrl: string;
  jwtSecret: string;
  jwtExpiresIn: string;
  jwtRefreshSecret: string;
  jwtRefreshExpiresIn: string;
  cloud_name: string;
  api_key: string;
  api_secret: string;
  gemini_api_key: string,
  gemini_model: string,
}
const required = (name: string): string => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`${name} is missing`);
  }

  return value;
};

const config: Configuration = {
  port: Number(process.env.PORT) || 5000,
  host: process.env.HOST || 'localhost',
  clientUrl:process.env.CLIENT_URL || "http://localhost:3000",
  databaseUrl: required('MONGODB_URI'),
  jwtSecret: required('JWT_SECRET'),
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || '1h',
  jwtRefreshSecret: required('JWT_REFRESH_SECRET'),
  jwtRefreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN || '7d',
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME || "",
  api_key: process.env.CLOUDINARY_API_KEY || "",
  api_secret: process.env.CLOUDINARY_API_SECRET || "",
  gemini_api_key: process.env.GEMINI_API_KEY || "gemini-3.5-flash",
  gemini_model: process.env.GEMINI_MODEL || "",
};

export default config;
