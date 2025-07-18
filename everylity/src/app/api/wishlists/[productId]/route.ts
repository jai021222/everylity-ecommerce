import CustomError from '@/server/helpers/customError';
import errorHandler from '@/server/helpers/errorHandler';
import Wishlist from '@/server/models/Wishlist';
import { NextRequest } from 'next/server';

export async function DELETE(req: NextRequest, params: { params: Promise<{ productId: string }> }) {
  try {
    const { productId } = await params.params;
    const id = req.headers.get('x-user-id');
    if (!id) {
      throw new CustomError('Unauthorized', 401);
    }

    const response = await Wishlist.deleteWishlist(id, productId);

    return Response.json({ message: response }, { status: 200 });
  } catch (error) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
