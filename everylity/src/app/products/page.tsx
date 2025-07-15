import Footer from '@/components/Footer';
import ProductCard from '@/components/ProductCard';
import { Button } from '@/components/ui/button';
import { H1 } from '@/components/ui/typography';

export default function ProductsPage() {
  return (
    <main className="flex flex-col items-center gap-5 px-28 w-screen">
      <H1 className="text-left w-full mt-10">All Products</H1>
      <div className="flex gap-2 flex-wrap w-full px-6">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>
      <Button variant={'outline'}>Load more</Button>
      <Footer />
    </main>
  );
}
