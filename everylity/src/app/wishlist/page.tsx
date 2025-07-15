'use client';

import Footer from '@/components/Footer';
import Navbar from '@/components/Navbar';
import WishlistCard from '@/components/WishlistCard';
import { H1 } from '@/components/ui/typography';

// Contoh data wishlist
const wishlist = [
  {
    _id: '1',
    name: 'Wireless Bluetooth Headphones',
    slug: 'wireless-bluetooth-headphones',
    price: 299000,
    thumbnail:
      'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80',
    author: 'Michael Johnson',
    tags: ['electronics', 'audio']
  },
  {
    _id: '2',
    name: 'Portable Speaker',
    slug: 'portable-speaker',
    price: 199000,
    thumbnail:
      'https://images.unsplash.com/photo-1583394838336-acd977736f90?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2084&q=80',
    author: 'Sarah Lee',
    tags: ['electronics', 'audio']
  }
];

export default function WishlistPage() {
  const handleDelete = (id: string) => {
    alert(`Delete product with id: ${id}`);
  };
  return (
    <main className="flex flex-col items-center">
      <Navbar />

      <div className="my-5">
        <H1 className="mb-6">My Wishlist</H1>
        <div className="flex flex-wrap gap-6 justify-center w-full max-w-5xl">
          {wishlist.map((product) => (
            <WishlistCard key={product._id} product={product} onDelete={handleDelete} />
          ))}
        </div>
      </div>

      <Footer />
    </main>
  );
}
