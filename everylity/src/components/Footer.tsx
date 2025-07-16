import Link from 'next/link';
import { CSmall, H3 } from './ui/typography';

export default function Footer() {
  return (
    <footer className="flex justify-evenly w-screen h-80 border-t-2 border-t-accent mt-5 pt-20">
      <div className="w-sm">
        <H3>About Everylity</H3>
        <CSmall className="text-muted-foreground">
          Everylity is the most sophisticated e-commerce platform that ever existed. It offers the best deal and also
          the best user experience for the user.
        </CSmall>
      </div>
      <div className="w-sm">
        <H3>Who made this?</H3>
        <CSmall className="text-muted-foreground">
          Everylity is made with ❤️ by{' '}
          <Link className="underline" target="_blank" href={'https://wahyusattriana.com'}>
            Wahyu Sattriana
          </Link>
        </CSmall>
      </div>
      <div className="w-sm">
        <H3>Copyright</H3>
        <CSmall className="text-muted-foreground">© 2025 All rights reserved.</CSmall>
      </div>
    </footer>
  );
}
