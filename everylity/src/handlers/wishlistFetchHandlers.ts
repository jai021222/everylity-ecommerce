'use client';

import { IModelWishlist } from '@/interfaces/models';
import { useEffect, useState } from 'react';
import { fetchRoute } from './fetchRoute';
import { useCookies } from 'next-client-cookies';

export function useFetchWishlists() {
  const [datas, setDatas] = useState<IModelWishlist[]>([]);
  const [loading, setLoading] = useState(false);
  const cookies = useCookies();

  const handlerFetchWishlists = async () => {
    setLoading(true);

    const response = await fetch(`${fetchRoute}/wishlists`, {
      method: 'GET',
      headers: {
        Cookie: `access_token=${cookies.get('access_token')}`
      }
    });

    const data = await response.json();
    setDatas(data.datas);
    setLoading(false);
  };

  useEffect(() => {
    handlerFetchWishlists();
  }, []);

  return { datas, loading };
}
