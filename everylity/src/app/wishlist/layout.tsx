import { cookies } from 'next/headers';
import { redirect } from 'next/navigation';
import { CookiesProvider } from 'next-client-cookies/server';

export default async function WishlistLayout(props: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const token = cookieStore.get('access_token');

  if (!token) {
    redirect('/login');
  }

  return (
    <CookiesProvider>
      <div>{props.children}</div>
    </CookiesProvider>
  );
}
