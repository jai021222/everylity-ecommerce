import CustomError from '@/server/helpers/customError';
import errorHandler from '@/server/helpers/errorHandler';
import Wishlist from '@/server/models/Wishlist';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const id = req.headers.get('x-user-id');
    if (!id) {
      throw new CustomError('Unauthorized', 401);
    }
    const response = await Wishlist.getWishlists(id);

    return Response.json({ datas: response }, { status: 200 });
  } catch (error) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const id = req.headers.get('x-user-id');
    if (!id) {
      throw new CustomError('Unauthorized', 401);
    }

    const response = await Wishlist.addWishlist(id, body.productId);

    return Response.json({ message: response }, { status: 201 });
  } catch (error) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
