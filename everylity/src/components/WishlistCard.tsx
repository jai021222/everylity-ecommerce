'use client';

import { Badge } from '@/components/ui/badge';
import { ReceiptText, Trash2 } from 'lucide-react';
import { Card, CardAction, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@/components/ui/context-menu';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export type WishlistProduct = {
  _id: string;
  name: string;
  slug: string;
  price: number;
  thumbnail: string;
  author: string;
  tags?: string[];
};

type WishlistCardProps = {
  product: WishlistProduct;
  onDelete?: (id: string) => void;
};

export default function WishlistCard({ product, onDelete }: WishlistCardProps) {
  return (
    <Card className="w-56 py-3">
      <Link href={`/products/${product.slug}`}>
        <CardContent className="p-4">
          <img
            src={product.thumbnail}
            alt={product.name}
            width={500}
            height={500}
            className="rounded-lg object-cover aspect-square"
          />
        </CardContent>
      </Link>
      <CardHeader className="p-4">
        <CardTitle className="mt-2">{product.name}</CardTitle>
        <CardDescription className="col-span-2">
          <Badge variant={'outline'} className="text-blue-500 border-blue-500">
            <ReceiptText />
            Rp. {product.price.toLocaleString('id-ID')}
          </Badge>
        </CardDescription>
        {/* Rating and author removed for wishlist card */}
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
                onClick={() => onDelete && onDelete(product._id)}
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
