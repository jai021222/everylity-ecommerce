'use client';

import { Badge } from '@/components/ui/badge';
import { ReceiptText, Trash2 } from 'lucide-react';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@/components/ui/context-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { IModelWishlist } from '@/interfaces/models';
import Image from 'next/image';
import { formatRupiah } from './formatting/formatRupiah';
import { useDeleteWishlist } from '@/handlers/wishlistFetchHandlers';

export default function WishlistCard({ data, refetch }: { data: IModelWishlist; refetch: () => Promise<void> }) {
  const { handleDeleteWishlist } = useDeleteWishlist();

  return (
    <Card className="w-56 py-3">
      <Link href={`/products/${data.product.slug}`}>
        <CardContent className="p-4">
          <Image
            src={data.product.thumbnail}
            alt={data.product.name}
            width={500}
            height={500}
            className="rounded-lg object-cover aspect-square"
          />
        </CardContent>
      </Link>
      <CardHeader className="p-4">
        <CardTitle className="mt-2">{data.product.name}</CardTitle>
        <CardDescription className="col-span-2">
          <Badge variant={'outline'} className="text-blue-500 border-blue-500">
            <ReceiptText />
            {formatRupiah(data.product.price)}
          </Badge>
        </CardDescription>
        <CardAction className="row-span-1">
          <ContextMenu>
            <ContextMenuTrigger>
              <Button
                variant="link"
                className="h-auto p-1"
                onClick={(e) => {
                  const event = new MouseEvent('contextmenu', {
                    bubbles: true,
                    cancelable: true,
                    view: window,
                    clientX: e.clientX,
                    clientY: e.clientY
                  });
                  e.currentTarget.dispatchEvent(event);
                }}
              >
                ...
              </Button>
            </ContextMenuTrigger>
            <ContextMenuContent>
              <ContextMenuItem
                className="text-red-600 flex items-center gap-2"
                onClick={async () => {
                  await handleDeleteWishlist(String(data.product._id));
                  await refetch();
                }}
              >
                <Trash2 size={16} /> Delete from wishlist
              </ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
