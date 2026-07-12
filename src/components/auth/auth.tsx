'use client';

import { signIn, useSession } from '@/lib/auth-client';
import { cn, getUrl } from '@/lib/utils';
import { LoginType, RegisterType } from '@/utils/schema';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, useTransition } from 'react';
import { useForm } from 'react-hook-form';
import { toast } from 'sonner';
import { Logo } from '../logo';
import { Button, buttonVariants } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

export default function Auth() {
  // const navigate = useNavigate();
  const { data: session } = useSession();
  const [provider, setProvider] = useState<'google' | 'github'>();
  const [socialLoading, startSocialTransition] = useTransition();
  const router = useRouter();
  const isRoleExit = session?.user.role;
  const loginForm = useForm<LoginType>({ mode: 'onChange' });
  const registerForm = useForm<RegisterType>({ mode: 'onChange' });

  const handleLogin = (data: LoginType) => {};
  const handleRegister = (data: RegisterType) => {};

  const handleSocialLogin = (provider: 'google' | 'github') => {
    setProvider(provider);
    startSocialTransition(async () => {
      await signIn.social({
        provider: provider,
        callbackURL: !isRoleExit
          ? getUrl('/select-role')
          : getUrl('/dashboard'),
        fetchOptions: {
          onSuccess: () => {
            if (!session?.user.role) {
              console.log(getUrl('/dashboard'));
              toast.success('Sign in successfully. Redirecting....');
              router.push(getUrl('/dashboard'));
            } else {
              router.push(getUrl('/dashboard'));
            }
          },
          onError: (e) => {
            toast.error(e.error.message);
          },
        },
      });
    });
  };

  return (
    <div className="min-h-dvh grid lg:grid-cols-2">
      {/* Left form panel */}
      <div className="flex flex-col px-6 py-8 lg:px-16">
        <Logo />
        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <div className="mb-8">
            <h1 className="font-display text-3xl font-bold tracking-tight">
              Welcome to HireAI
            </h1>
            <p className="mt-2 text-sm text-muted-foreground">
              Sign in to your workspace or create a new account.
            </p>
          </div>

          <Tabs defaultValue="signin" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="signin">Sign in</TabsTrigger>
              <TabsTrigger value="signup">Create account</TabsTrigger>
            </TabsList>

            <TabsContent value="signin">
              <form
                className="mt-6 space-y-4"
                onSubmit={loginForm.handleSubmit(handleLogin)}
              >
                <div className="space-y-2">
                  <Label htmlFor="email">Work email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@company.com"
                    {...loginForm.register('email', { required: true })}
                  />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="password">Password</Label>
                    <Link
                      href={'/'}
                      type="button"
                      className={cn(
                        'text-xs font-medium text-primary hover:underline',
                        buttonVariants({ variant: 'link' }),
                      )}
                    >
                      Forgot Password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    type="password"
                    {...loginForm.register('password', { required: true })}
                  />
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={loginForm.formState.isSubmitting}
                >
                  {loginForm.formState.isSubmitting ? 'Signing in…' : 'Sign in'}
                  {!loginForm.formState.isSubmitting && (
                    <ArrowRight className="ml-1 size-4" />
                  )}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="signup">
              <form
                className="mt-6 space-y-4"
                onSubmit={registerForm.handleSubmit(handleRegister)}
              >
                <div className="grid gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="fname">First name</Label>
                    <Input
                      id="fname"
                      {...registerForm.register('firstName', {
                        required: true,
                      })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lname">Last name</Label>
                    <Input
                      id="lname"
                      {...registerForm.register('lastName', { required: true })}
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email2">Work email</Label>
                  <Input
                    id="email2"
                    type="email"
                    placeholder="you@company.com"
                    {...registerForm.register('email', { required: true })}
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password2">Password</Label>
                  <Input
                    id="password2"
                    type="password"
                    {...registerForm.register('password', { required: true })}
                  />
                  <p className="text-[11px] text-muted-foreground">
                    Minimum 12 characters.
                  </p>
                </div>
                <Button
                  type="submit"
                  className="w-full"
                  disabled={registerForm.formState.isSubmitting}
                >
                  {registerForm.formState.isSubmitting
                    ? 'Creating…'
                    : 'Create account'}
                </Button>
              </form>
            </TabsContent>
          </Tabs>

          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />
            <span className="font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
              or
            </span>
            <div className="h-px flex-1 bg-border" />
          </div>

          <div className="grid gap-2">
            <Button
              onClick={() => handleSocialLogin('google')}
              variant="outline"
              className="w-full"
              type="button"
              disabled={provider === 'google'}
            >
              <svg className="mr-2 size-4" viewBox="0 0 24 24">
                <path
                  fill="currentColor"
                  d="M21.35 11.1H12v3.2h5.35c-.24 1.5-1.7 4.4-5.35 4.4-3.22 0-5.85-2.67-5.85-5.95S8.78 6.8 12 6.8c1.83 0 3.06.78 3.76 1.45l2.57-2.47C16.8 4.3 14.62 3.3 12 3.3 6.87 3.3 2.7 7.47 2.7 12.6s4.17 9.3 9.3 9.3c5.37 0 8.93-3.77 8.93-9.08 0-.61-.07-1.08-.17-1.72z"
                />
              </svg>
              Continue with Google
            </Button>
            <Button
              onClick={() => handleSocialLogin('github')}
              variant="outline"
              className="w-full"
              type="button"
              disabled={provider === 'github'}
            >
              {/* <Github className="mr-2 size-4" /> */}
              Continue with GitHub
            </Button>
          </div>

          <p className="mt-8 text-center text-xs text-muted-foreground">
            By continuing you agree to our{' '}
            <a href="#" className="underline">
              Terms
            </a>{' '}
            and{' '}
            <a href="#" className="underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
        <p className="text-xs text-muted-foreground">
          <Link href="/" className="hover:underline">
            ← Back to home
          </Link>
        </p>
      </div>

      {/* Right marketing panel */}
      <div className="relative hidden overflow-hidden bg-primary lg:flex lg:flex-col lg:justify-between">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.15),transparent_60%)]" />
        <div className="relative p-16 text-primary-foreground">
          <p className="font-mono text-xs font-semibold uppercase tracking-widest text-primary-foreground/70">
            HireAI Platform
          </p>
          <h2 className="mt-6 font-display text-4xl font-extrabold leading-tight">
            The AI recruiting stack for teams that ship.
          </h2>
          <p className="mt-6 max-w-md text-primary-foreground/80">
            Join 500+ teams using HireAI to find, screen, and hire top technical
            talent 3x faster.
          </p>
          <ul className="mt-10 space-y-3 text-sm">
            {[
              'AI resume parsing & scoring',
              'Automated hiring pipelines',
              'Enterprise SSO & audit logs',
              'SOC 2 Type II compliant',
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <CheckCircle2 className="size-4" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <blockquote className="relative m-16 rounded-2xl border border-primary-foreground/20 bg-primary-foreground/10 p-6 text-primary-foreground backdrop-blur-sm">
          <p className="text-sm leading-relaxed">
            "HireAI cut our time-to-first-interview by 68%. It's the most
            impactful tool we've adopted this year."
          </p>
          <footer className="mt-4 text-xs text-primary-foreground/70">
            Priya Patel · Head of Talent, Linear
          </footer>
        </blockquote>
      </div>
    </div>
  );
}
