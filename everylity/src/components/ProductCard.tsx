'use client';

import { Badge } from '@/components/ui/badge';
import { ReceiptText } from 'lucide-react';
import { CSmall } from '@/components/ui/typography';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@/components/ui/context-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { IModelProduct } from '@/interfaces/models';
import { formatRupiah } from './formatting/formatRupiah';
import Image from 'next/image';
import { useAddWishlist } from '@/handlers/wishlistFetchHandlers';

export default function ProductCard({ data }: { data: IModelProduct }) {
  const { handlerAddWishlist } = useAddWishlist();

  return (
    <Card className="w-56 py-3">
      <Link href={`/products/${data.slug}`}>
        <CardContent className="p-4 h-52">
          <Image
            src={data.thumbnail}
            alt={data.slug}
            width={500}
            height={500}
            className="w-full h-full object-cover rounded-md"
          />
        </CardContent>
      </Link>
      <CardHeader className="p-4">
        <CardTitle className="mt-2">{data.name}</CardTitle>
        <CardDescription className="col-span-2">
          <Badge variant={'outline'} className="text-blue-500 border-blue-500">
            <ReceiptText />
            {formatRupiah(data.price)}
          </Badge>
        </CardDescription>
        <CardDescription className="col-span-2 flex flex-col gap-0.5 mt-2">
          {/* <CSmall className="flex items-center gap-1 ">
            <Star fill="grey" width={12} /> 4.5 • 100 sold
          </CSmall> */}
          <CSmall className="mb-2">{data.excerpt}</CSmall>
          <CSmall>By {data.author}</CSmall>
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
              <ContextMenuItem onClick={() => handlerAddWishlist(String(data._id))}>Add to wishlist</ContextMenuItem>
              <ContextMenuItem>Not interested</ContextMenuItem>
            </ContextMenuContent>
          </ContextMenu>
        </CardAction>
      </CardHeader>
    </Card>
  );
}
