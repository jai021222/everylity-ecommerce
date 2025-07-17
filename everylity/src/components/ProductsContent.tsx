'use client';

import { useFetchProducts } from '@/handlers/productFetchHandlers';
import ProductCard from './ProductCard';

export default function ProductsContent() {
  const { datas } = useFetchProducts();

  return (
    <div className="flex gap-2 w-full flex-wrap px-6">
      {datas.map((data, i) => (
        <ProductCard data={data} key={i} />
      ))}
    </div>
  );
}
