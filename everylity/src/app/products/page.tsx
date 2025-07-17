'use client';

import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { H1, H4 } from '@/components/ui/typography';
import { useFetchProducts } from '@/handlers/productFetchHandlers';
import InfiniteScroll from 'react-infinite-scroll-component';

export default function ProductsPage() {
  const { datas, hasMore, handlerFetchProducts } = useFetchProducts();

  return (
    <main className="flex flex-col items-center gap-5 px-28 w-screen">
      <H1 className="text-left w-full mt-10">All Products</H1>

      <InfiniteScroll
        dataLength={datas.length}
        next={() => {
          handlerFetchProducts();
        }}
        hasMore={hasMore}
        loader={
          <div className="flex flex-col items-center my-10">
            <H4>Loading...</H4>
          </div>
        }
        endMessage={
          <div className="flex flex-col items-center my-10">
            <Button variant={'outline'}>You&apos;re at the end of the page.</Button>
          </div>
        }
      >
        <div className="flex gap-2 w-full flex-wrap px-6">
          {datas.map((data, i) => (
            <ProductCard data={data} key={i} />
          ))}
        </div>
      </InfiniteScroll>

      <Footer />
    </main>
  );
}
