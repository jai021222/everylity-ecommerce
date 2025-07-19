'use client';

import * as React from 'react';
import Link from 'next/link';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger
} from '@/components/ui/navigation-menu';
import { ContextMenu, ContextMenuContent, ContextMenuItem, ContextMenuTrigger } from '@/components/ui/context-menu';
import { Input } from '@/components/ui/input';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { H1 } from './ui/typography';
import { useSearchProducts } from '@/handlers/productFetchHandlers';
import { useCookies } from 'next-client-cookies';
import { Button } from './ui/button';
import { redirect } from 'next/navigation';

export default function Navbar() {
  const { datas, loading, name, setName, handlerSearch } = useSearchProducts();

  const cookies = useCookies();
  const access_token = cookies.get('access_token');

  return (
    <>
      <NavigationMenu viewport={false} className="bg-white sticky top-0 shadow-sm transition-[color,box-shadow] z-50">
        <NavigationMenuList className="w-screen h-14 flex justify-between px-32">
          <NavigationMenuItem>
            <NavigationMenuTrigger>
              <H1>Everylity</H1>
            </NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className="grid w-[200px] gap-4">
                <li>
                  <NavigationMenuLink asChild>
                    <Link href="/" className="flex-row items-center gap-2">
                      Home
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="/products" className="flex-row items-center gap-2">
                      All Products
                    </Link>
                  </NavigationMenuLink>
                  <NavigationMenuLink asChild>
                    <Link href="#" className="flex-row items-center gap-2">
                      About us
                    </Link>
                  </NavigationMenuLink>
                </li>
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>

          <NavigationMenuItem className="w-full flex justify-center">
            <div className="flex w-5/6 items-center justify-between gap-2 shadow-none">
              <ContextMenu modal={false}>
                <ContextMenuTrigger className="w-full">
                  <Input
                    type="text"
                    placeholder="Search products..."
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      handlerSearch();
                    }}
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
                  />
                </ContextMenuTrigger>
                <ContextMenuContent className="mt-7 w-full">
                  {datas.length < 1 && !name && <ContextMenuItem>Product not found</ContextMenuItem>}
                  {loading && <ContextMenuItem>Loading...</ContextMenuItem>}
                  {!loading &&
                    datas.map((e, i) => {
                      return (
                        <Link key={i} href={`/products/${e.slug}`}>
                          <ContextMenuItem>{e.name}</ContextMenuItem>
                        </Link>
                      );
                    })}
                </ContextMenuContent>
              </ContextMenu>
            </div>
          </NavigationMenuItem>

          {access_token ? (
            <NavigationMenuItem>
              <NavigationMenuTrigger>
                <Avatar className="w-7 h-7 mr-2">
                  <AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
                  <AvatarFallback>CN</AvatarFallback>
                </Avatar>
                Profile
              </NavigationMenuTrigger>
              <NavigationMenuContent className="-ml-80">
                <ul className="grid gap-2 md:w-[400px] lg:w-[500px] lg:grid-cols-[.75fr_1fr]">
                  <li className="row-span-3">
                    <NavigationMenuLink asChild>
                      <Link
                        className="from-muted/50 to-muted flex h-full w-full flex-col justify-end rounded-md bg-linear-to-b p-6 no-underline outline-hidden select-none focus:shadow-md"
                        href="/profile"
                      >
                        <div className="mt-4 mb-2 text-lg font-medium">Username</div>
                        <p className="text-muted-foreground text-sm leading-tight">
                          Manage your account, payment information, etc.
                        </p>
                      </Link>
                    </NavigationMenuLink>
                  </li>
                  <ListItem href="/wishlist" title="Wishlist">
                    Your wishlisted products.
                  </ListItem>
                  <ListItem
                    onClick={() => {
                      cookies.remove('access_token');
                      redirect('/login');
                    }}
                    href="/login"
                    title="Log out"
                  >
                    You may have to think twice for this.
                  </ListItem>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem>
              <Link href={'/login'}>
                <Button variant={'outline'}>Login</Button>
              </Link>
            </NavigationMenuItem>
          )}
        </NavigationMenuList>
      </NavigationMenu>
    </>
  );
}

function ListItem({ title, children, href, ...props }: React.ComponentPropsWithoutRef<'li'> & { href: string }) {
  return (
    <li {...props}>
      <NavigationMenuLink asChild>
        <Link href={href}>
          <div className="text-sm leading-none font-medium">{title}</div>
          <p className="text-muted-foreground line-clamp-2 text-sm leading-snug">{children}</p>
        </Link>
      </NavigationMenuLink>
    </li>
  );
}
