'use client';

import { IModelProduct } from '@/interfaces/models';
import { useEffect, useState } from 'react';
import { fetchRoute } from './fetchRoute';
import { useDebounce } from 'use-debounce';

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

export function useSearchProducts() {
  const [datas, setDatas] = useState<IModelProduct[]>([]);
  const [loading, setLoading] = useState(false);
  const [name, setName] = useState('');

  const [debouncedSearch] = useDebounce(name, 500);

  const handlerSearch = async () => {
    setLoading(true);

    const response = await fetch(`${fetchRoute}/products?search=${debouncedSearch}`, {
      method: 'GET'
    });

    const data = await response.json();

    setDatas(data.datas);
    setLoading(false);
  };

  return { datas, loading, name, setName, handlerSearch };
}
