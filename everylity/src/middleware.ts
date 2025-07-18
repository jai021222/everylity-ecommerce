import { NextRequest, NextResponse } from 'next/server';
import errorHandler from './server/helpers/errorHandler';
import { cookies } from 'next/headers';
import * as jose from 'jose';
import CustomError from './server/helpers/customError';

const JWT_SECRET: string = process.env.JWT_SECRET || '';

export async function middleware(req: NextRequest) {
  try {
    if (req.nextUrl.pathname.startsWith('/api')) {
      if (req.nextUrl.pathname.startsWith('/api/wishlists')) {
        const cookieStore = await cookies();
        const token = cookieStore.get('access_token');

        if (!token) throw new CustomError('Unauthorized', 401);

        const secret = new TextEncoder().encode(JWT_SECRET);
        const jwt = token.value;
        const { payload } = await jose.jwtVerify<{ _id: string }>(jwt, secret);

        const requestHeaders = new Headers(req.headers);
        const response = NextResponse.next({
          request: {
            headers: requestHeaders
          }
        });
        response.headers.set('x-user-id', payload._id);

        return response;
      }
    }
  } catch (err: unknown) {
    const { message, status } = errorHandler(err);
    return Response.json({ message }, { status });
  }
}
