import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';

export default async function UnauthLayout(props: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token');

  if (token) {
    redirect('/');
  }

  return <div>{props.children}</div>;
}
