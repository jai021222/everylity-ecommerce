import { H1 } from '@/components/ui/typography';
import ProductCard from '@/components/ProductCard';
import Navbar from '@/components/Navbar';
import HeroBanner from '@/components/HeroBanner';
import Footer from '@/components/Footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function Home() {
  return (
    <main className="flex flex-col items-center px-28 w-screen gap-5">
      <Navbar />
      <HeroBanner image="https://images.unsplash.com/photo-1588345921523-c2dcdb7f1dcd?w=800&dpr=2&q=80" title="Test" />
      <H1 className="text-left w-full">Most popular</H1>

      <div className="flex gap-2 w-full flex-wrap px-6">
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
        <ProductCard />
      </div>

      <Link href={'/products'}>
        <Button variant={'outline'}>See more</Button>
      </Link>

      <Footer />
    </main>
  );
}
