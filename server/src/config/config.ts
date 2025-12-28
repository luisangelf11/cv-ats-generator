import * as dotenv from 'dotenv';
dotenv.config();

export const PORT = process.env.PORT ?? 3000;
export const HOST = process.env.HOST ?? '0.0.0.0';
export const HOST_CLIENT = process.env.HOST_CLIENT ?? 'http://localhost:3000';