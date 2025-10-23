
'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';
import { useAuth } from '@/firebase';
import { signInWithEmailAndPassword, AuthErrorCodes } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const loginSchema = z.object({
  email: z.string().email({ message: 'errors.invalid_email' }),
  password: z.string().min(1, { message: 'errors.password_required' }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export default function LoginPage() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const auth = useAuth();
  const router = useRouter();

  const form = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: '', password: '' },
  });

  const onSubmit: SubmitHandler<LoginFormValues> = async (data) => {
    const { id } = toast({
      title: t('login.toast_title'),
      description: t('login.toast_description'),
    });

    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      router.push('/account');
    } catch (error: any) {
      console.error(error);
      let description = t('login.errors.default');
      if (error.code === AuthErrorCodes.INVALID_LOGIN_CREDENTIALS) {
        description = t('login.errors.invalid_credentials');
      }

      toast({
        variant: 'destructive',
        title: t('login.errors.title'),
        description: description,
      });
    } finally {
       toast({ id, title: '', description: '' }); // Dismiss the "Attempting login" toast
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight font-headline">{t('login.title')}</h1>
          <p className="mt-2 text-muted-foreground">{t('login.description')}</p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">{t('login.email_label')}</Label>
            <Input id="email" type="email" {...form.register('email')} />
            {form.formState.errors.email && <p className="text-sm text-destructive">{t(`login.${form.formState.errors.email.message}`)}</p>}
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">{t('login.password_label')}</Label>
            <Input id="password" type="password" {...form.register('password')} />
            {form.formState.errors.password && <p className="text-sm text-destructive">{t(`login.${form.formState.errors.password.message}`)}</p>}
          </div>
          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t('login.toast_description') : t('login.submit_button')}
          </Button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          {t('login.no_account')}{' '}
          <Link href="/signup" className="font-semibold text-primary hover:underline">
            {t('login.signup_link')}
          </Link>
        </p>
      </div>
    </div>
  );
}
