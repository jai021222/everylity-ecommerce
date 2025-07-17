'use client';

import { IModelProduct } from '@/interfaces/models';
import { useEffect, useState } from 'react';
import { fetchRoute } from './fetchRoute';

export function useFetchProducts() {
  const [datas, setDatas] = useState<IModelProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  const [counter, setCounter] = useState(1);

  const handlerFetchProducts = async (page: number = counter) => {
    setLoading(true);

    const response = await fetch(`${fetchRoute}/products?page=${page}`, {
      method: 'GET'
    });

    const data = await response.json();
    if (page === data.metadata.lastPage) {
      setHasMore(false);
    }

    setDatas([...datas, ...data.datas]);
    setLoading(false);
    setCounter(counter + 1);
  };

  useEffect(() => {
    handlerFetchProducts();
  }, []);

  return { datas, loading, hasMore, handlerFetchProducts };
}
