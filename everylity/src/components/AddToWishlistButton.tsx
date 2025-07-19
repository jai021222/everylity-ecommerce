'use client';

import { useAddWishlist } from '@/handlers/wishlistFetchHandlers';
import { Button } from './ui/button';

export default function AddToWishlistButton({ productId }: { productId: string }) {
  const { handlerAddWishlist } = useAddWishlist();

  return (
    <>
      <Button
        variant="outline"
        className="w-full max-w-xs mt-2 self-start"
        onClick={() => handlerAddWishlist(productId)}
      >
        Add to Wishlist
      </Button>
    </>
  );
}
