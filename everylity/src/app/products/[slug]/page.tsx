import { CSmall } from '@/components/ui/typography';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { IModelProduct } from '@/interfaces/models';
import { fetchRoute } from '@/handlers/fetchRoute';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const response = await fetch(`${fetchRoute}/products/${slug}`, {
    method: 'GET'
  });

  const product: IModelProduct = await response.json();
  return {
    title: product.name,
    description: product.description
  };
}

export default async function ProductBySlug(props: { params: Promise<{ slug: string }> }) {
  const { slug } = await props.params;
  const response = await fetch(`${fetchRoute}/products/${slug}`, {
    method: 'GET'
  });

  const product: IModelProduct = await response.json();

  return (
    <main className="flex flex-col items-center py-8">
      <div className="flex flex-col md:flex-row gap-8 w-full max-w-4xl">
        {/* Carousel */}
        <div className="md:w-1/2 w-full mr-10">
          <Carousel className="w-full">
            <CarouselContent>
              <CarouselItem>
                <div className="p-1 w-full">
                  <Card className="overflow-hidden">
                    <CardContent className="flex aspect-square items-center justify-center px-10">
                      <Image
                        src={product.thumbnail}
                        alt={product.name}
                        width={500}
                        height={500}
                        className="object-cover w-full h-96 rounded-2xl"
                        loading="lazy"
                      />
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
              {product.images.map((img, i) => (
                <CarouselItem key={i}>
                  <div className="p-1 w-full">
                    <Card className="overflow-hidden">
                      <CardContent className="flex aspect-square items-center justify-center px-10">
                        <Image
                          src={img}
                          alt={product.name}
                          width={500}
                          height={500}
                          className="object-cover w-full h-96 rounded-2xl"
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
