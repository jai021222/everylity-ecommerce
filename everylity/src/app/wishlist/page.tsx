'use client';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import WishlistCard from '@/components/WishlistCard';
import { H1, H4 } from '@/components/ui/typography';
import { useFetchWishlists } from '@/handlers/wishlistFetchHandlers';
import { IModelWishlist } from '@/interfaces/models';

export default function WishlistPage() {
  const {
    datas,
    loading,
    handlerFetchWishlists
  }: { datas: IModelWishlist[]; loading: boolean; handlerFetchWishlists: () => Promise<void> } = useFetchWishlists();

  return (
    <main className="flex flex-col items-center">
      <Navbar />

      <div className="my-5">
        <H1 className="mb-6">My Wishlist</H1>
        <div className="flex flex-wrap gap-6 justify-center w-full max-w-5xl">
          {loading && <H4>Loading...</H4>}
          {!loading && datas.map((data, i) => <WishlistCard key={i} data={data} refetch={handlerFetchWishlists} />)}
        </div>
      </div>

      <Footer />
    </main>
  );
}
