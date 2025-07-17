'use client';

import { useFetchProducts } from '@/handlers/productFetchHandlers';
import ProductCard from './ProductCard';
import { H4 } from './ui/typography';

export default function ProductsContent() {
  const { datas, loading } = useFetchProducts();

  return (
    <>
      {loading ? (
        <div className="flex flex-col items-center my-10">
          <H4>Loading...</H4>
        </div>
      ) : (
        <div className="flex gap-2 w-full flex-wrap px-6">
          {datas.map((data, i) => (
            <ProductCard data={data} key={i} />
          ))}
        </div>
      )}
    </>
  );
}
