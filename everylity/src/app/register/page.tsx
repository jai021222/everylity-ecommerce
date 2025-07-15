import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { CSmall } from '@/components/ui/typography';

export default function RegisterPage() {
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
          <form>
            <div className="flex flex-col gap-6 mb-3">
              <div className="grid gap-2">
                <Label htmlFor="name">Full Name</Label>
                <Input className="shadow-xs" id="name" type="text" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="username">Username</Label>
                <Input className="shadow-xs" id="username" type="text" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input className="shadow-xs" id="email" type="email" required />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input className="shadow-xs" id="password" type="password" required />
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
