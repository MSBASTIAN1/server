import "dotenv/config";

export const env = {
  PORT: Number(process.env.PORT || 4000),
  NODE_ENV: process.env.NODE_ENV || "development",
  CORS_ORIGIN: process.env.CORS_ORIGIN || "http://localhost:5173",
  PGHOST: process.env.PGHOST!,
  PGPORT: Number(process.env.PGPORT || 5432),
  PGDATABASE: process.env.PGDATABASE!,
  PGUSER: process.env.PGUSER!,
  PGPASSWORD: process.env.PGPASSWORD!,
  JWT_ACCESS_SECRET: process.env.JWT_ACCESS_SECRET!,
  JWT_REFRESH_SECRET: process.env.JWT_REFRESH_SECRET!,
  ACCESS_TOKEN_TTL: process.env.ACCESS_TOKEN_TTL || "15m",
  REFRESH_TOKEN_TTL: process.env.REFRESH_TOKEN_TTL || "7d",
  COOKIE_SECURE: process.env.COOKIE_SECURE === "true",
};
