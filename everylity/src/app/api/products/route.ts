import errorHandler from '@/server/helpers/errorHandler';
import Product from '@/server/models/Product';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = req.nextUrl;
    const page = searchParams.get('page') || 1;
    const search = searchParams.get('search') || '';

    if (search) {
      const response = await Product.searchProducts(search);
      return Response.json(response, { status: 200 });
    }

    const response = await Product.getProducts(+page);
    return Response.json(response, { status: 200 });
  } catch (error: unknown) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
