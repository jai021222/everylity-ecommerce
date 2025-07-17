'use client';

import { IModelProduct } from '@/interfaces/models';
import { useEffect, useState } from 'react';
import { fetchRoute } from './fetchRoute';

export function useFetchProducts() {
  const [datas, setDatas] = useState<IModelProduct[]>([]);

  const handlerFetchProducts = async () => {
    const response = await fetch(`${fetchRoute}/products?page=1`, {
      method: 'GET'
    });

    const data = await response.json();
    setDatas([...datas, ...data.datas]);
  };

  useEffect(() => {
    handlerFetchProducts();
  }, []);

  return { datas, setDatas };
}
