'use client';

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CSmall } from '@/components/ui/typography';
import { useRegister } from '@/handlers/authHandlers';

export default function RegisterPage() {
  const { handleChangeRegister, handleSubmitRegister, inputRegister } = useRegister();

  return (
    <main className="flex justify-center items-center h-screen">
      <Card className="w-full max-w-sm">
        <CardHeader>
          <CardTitle>Create an Account</CardTitle>
          <CardDescription>
            Hi There! welcome to Everylity, Lets create an account before you continue your dive!
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmitRegister}>
            <div className="flex flex-col gap-6 mb-3">
              <div className="grid gap-2">
                <Label>Full Name</Label>
                <Input
                  className="shadow-xs"
                  name="name"
                  type="text"
                  required
                  value={inputRegister.name}
                  onChange={handleChangeRegister}
                />
              </div>
              <div className="grid gap-2">
                <Label>Username</Label>
                <Input
                  className="shadow-xs"
                  name="username"
                  type="text"
                  required
                  value={inputRegister.username}
                  onChange={handleChangeRegister}
                />
              </div>
              <div className="grid gap-2">
                <Label>Email</Label>
                <Input
                  className="shadow-xs"
                  name="email"
                  type="email"
                  required
                  value={inputRegister.email}
                  onChange={handleChangeRegister}
                />
              </div>
              <div className="grid gap-2">
                <Label>Password</Label>
                <Input
                  className="shadow-xs"
                  name="password"
                  type="password"
                  required
                  value={inputRegister.password}
                  onChange={handleChangeRegister}
                />
              </div>
            </div>
            <Button type="submit" className="w-full">
              Sign Up
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <CSmall>Already have an account?</CSmall>
          <Link href="/login" className="w-full">
            <Button variant="outline" className="w-full">
              Log In
            </Button>
          </Link>
        </CardFooter>
      </Card>
    </main>
  );
}
