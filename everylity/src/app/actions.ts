'use server';

import { cookies } from 'next/headers';

export async function setCookie(key: string, value: string) {
  const cookieStore = await cookies();
  cookieStore.set({
    name: key,
    value
  });
}

export async function getCookie(key: string) {
  const cookieStore = await cookies();
  cookieStore.get(key);
}
