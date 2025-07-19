'use client';

import { IModelWishlist } from '@/interfaces/models';
import { useEffect, useState } from 'react';
import { fetchRoute } from './fetchRoute';
import { useCookies } from 'next-client-cookies';
import { toast } from 'sonner';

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

  return { datas, loading, handlerFetchWishlists };
}

export function useAddWishlist() {
  const cookies = useCookies();

  const handlerAddWishlist = async (productId: string) => {
    const response = await fetch(`${fetchRoute}/wishlists`, {
      method: 'POST',
      headers: {
        Cookie: `access_token=${cookies.get('access_token')}`
      },
      body: JSON.stringify({ productId })
    });

    const data = await response.json();
    if (response.ok) {
      toast.success('Product added', {
        description: data.message
      });
    } else {
      toast.error('Failed', {
        description: data.message
      });
    }
  };

  return { handlerAddWishlist };
}

export function useDeleteWishlist() {
  const cookies = useCookies();

  const handleDeleteWishlist = async (productId: string) => {
    const response = await fetch(`${fetchRoute}/wishlists/${productId}`, {
      method: 'DELETE',
      headers: {
        Cookie: `access_token=${cookies.get('access_token')}`
      }
    });

    const data = await response.json();
    if (response.ok) {
      toast.success('Product deleted', {
        description: data.message
      });
    } else {
      toast.error('Failed', {
        description: data.message
      });
    }
  };

  return { handleDeleteWishlist };
}
