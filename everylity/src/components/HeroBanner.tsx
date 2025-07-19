import { AspectRatio } from '@/components/ui/aspect-ratio';
import Image from 'next/image';

export default function HeroBanner({ image, title }: { image: string; title: string }) {
  return (
    <AspectRatio ratio={16 / 5} className="bg-muted rounded-lg mt-5">
      <Image
        src={image}
        alt={title}
        quality={100}
        fill
        className="h-full w-full rounded-lg object-cover dark:brightness-[0.2] dark:grayscale"
      />
    </AspectRatio>
  );
}
