import { IPropUserLogin } from '@/interfaces/props';
import errorHandler from '@/server/helpers/errorHandler';
import User from '@/server/models/User';

export async function POST(req: Request) {
  try {
    const body: IPropUserLogin = await req.json();
    const access_token = await User.login(body);

    return Response.json({ access_token }, { status: 200 });
  } catch (error: unknown) {
    const { message, status } = errorHandler(error);
    return Response.json({ message }, { status });
  }
}
