'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CSmall } from '@/components/ui/typography';
import { useLogin } from '@/handlers/authHandlers';

export default function LoginPage() {
  const { handleChangeLogin, handleSubmitLogin, inputLogin } = useLogin();

  return (
    <main className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>Welcome back to Everylity, Please sign in for complete shopping experience!</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitLogin}>
            <div className="flex flex-col gap-6 mb-3">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  className="shadow-xs"
                  id="email"
                  type="email"
                  name="email"
                  value={inputLogin.email}
                  onChange={handleChangeLogin}
                />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  className="shadow-xs"
                  id="password"
                  type="password"
                  name="password"
                  value={inputLogin.password}
                  onChange={handleChangeLogin}
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Login
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <CSmall>Don&apos;t have an account yet?</CSmall>
          <Link href="/register" className="w-full">
            <Button variant="outline" className="w-full">
              Sign Up
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
