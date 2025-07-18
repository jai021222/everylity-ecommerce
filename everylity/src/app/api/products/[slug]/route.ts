import errorHandler from '@/server/helpers/errorHandler';
import Product from '@/server/models/Product';
import { NextRequest } from 'next/server';

export async function GET(req: NextRequest, params: { params: Promise<{ slug: string }> }) {
  try {
    const { slug } = await params.params;
    const response = await Product.getProductBySlug(slug);
    return Response.json(response, { status: 200 });
  } catch (error) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
