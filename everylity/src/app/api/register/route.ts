import errorHandler from '@/server/helpers/errorHandler';
import User from '@/server/models/User';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const message = await User.register(body);

    return Response.json({ message }, { status: 201 });
  } catch (error: unknown) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
