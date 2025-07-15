import { H1, CSmall } from '@/components/ui/typography';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

const product = {
  _id: { $oid: '6876caa73cbd8d6407ad78cb' },
  name: 'Wireless Bluetooth Headphones',
  slug: 'wireless-bluetooth-headphones',
  description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life',
  excerpt: 'Premium wireless headphones with exceptional sound quality',
  price: 299000,
  tags: ['electronics', 'audio', 'wireless', 'headphones'],
  thumbnail:
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
  images: [
    'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2084&q=80',
    'https://images.unsplash.com/photo-1484704849700-f032a568e944?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2060&q=80',
    'https://images.unsplash.com/photo-1546435770-a3e426bf472b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2065&q=80'
  ],
  author: 'Michael Johnson',
  createdAt: '2025-01-10T08:30:00Z',
  updatedAt: '2025-01-10T08:30:00Z'
};

export default function ProductBySlug() {
  return (
    <main className="flex flex-col items-center py-8">
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        {/* Carousel */}
        <div className="md:w-1/2 w-full">
          <Carousel className="w-full">
            <CarouselContent>
              {product.images.map((img, idx) => (
                <CarouselItem key={idx}>
                  <div className="p-1 w-full">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-square items-center justify-center p-0">
                        <img
                          src={img}
                          alt={product.name}
                          width={500}
                          height={500}
                          className="object-cover w-full h-full"
                          loading="lazy"
                        />
                      </CardContent>
                    </Card>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
        {/* Product Info */}
        <div className="md:w-1/2 w-full flex flex-col gap-4 justify-center">
          <Card className="shadow-none border-none">
            <CardHeader className="p-0 pb-2">
              <CardTitle className="text-2xl md:text-3xl font-bold mb-2">{product.name}</CardTitle>
              <CardDescription className="mb-2 text-base text-gray-500">{product.excerpt}</CardDescription>
              <div className="flex flex-wrap gap-2 mb-2">
                {product.tags.map((tag) => (
                  <Badge key={tag} variant="outline" className="text-xs px-2 py-1 border-blue-500 text-blue-500">
                    {tag}
                  </Badge>
                ))}
              </div>
              <div className="text-xl font-semibold text-blue-700 mb-2">Rp {product.price.toLocaleString('id-ID')}</div>
            </CardHeader>
            <CardContent className="p-0 flex flex-col gap-4">
              <div className="mb-4 text-gray-700 text-base leading-relaxed">{product.description}</div>
              <CSmall className="text-gray-400 mb-2">By {product.author}</CSmall>
              <Button variant="outline" className="w-full max-w-xs mt-2 self-start">
                Add to Wishlist
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
