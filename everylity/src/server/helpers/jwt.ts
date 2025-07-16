import jwt from 'jsonwebtoken';
import { ObjectId } from 'mongodb';

const JWT_SECRET: string = process.env.JWT_SECRET || '';

export const signToken = (payload: { _id: ObjectId }): string => {
  return jwt.sign(payload, JWT_SECRET);
};

// export const verifyToken = (token: string): JwtPayload => {
//   return jwt.verify(token, JWT_SECRET);
// };
