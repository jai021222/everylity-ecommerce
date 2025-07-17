import Footer from '@/components/Footer';
import ProductsContent from '@/components/ProductsContent';
import { Button } from '@/components/ui/button';
import { H1 } from '@/components/ui/typography';

export default function ProductsPage() {
  return (
    <main className="flex flex-col items-center gap-5 px-28 w-screen">
      <H1 className="text-left w-full mt-10">All Products</H1>

      <ProductsContent />

      <Button variant={'outline'}>You&apos;re at the end of the page.</Button>
      <Footer />
    </main>
  );
}
