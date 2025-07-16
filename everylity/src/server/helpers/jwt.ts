import jwt, { JwtHeader, JwtPayload } from 'jsonwebtoken';

const JWT_SECRET: string = process.env.JWT_SECRET || '';

export const signToken = (payload: { _id: string }): string => {
  return jwt.sign(payload, JWT_SECRET);
};

// export const verifyToken = (token: string): JwtPayload => {
//   return jwt.verify(token, JWT_SECRET);
// };
