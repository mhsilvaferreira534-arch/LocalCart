
'use client';

import { useForm, SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/hooks/use-toast';
import { useLanguage } from '@/context/language-context';
import { useAuth, useFirestore, setDocumentNonBlocking } from '@/firebase';
import { createUserWithEmailAndPassword, AuthErrorCodes } from 'firebase/auth';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import Link from 'next/link';

const regions = ['Recife', 'Olinda', 'Caruaru', 'Garanhuns', 'Petrolina'];

const signupSchema = z.object({
  firstName: z.string().min(1, { message: 'errors.firstName_required' }),
  lastName: z.string().min(1, { message: 'errors.lastName_required' }),
  email: z.string().email({ message: 'errors.invalid_email' }),
  password: z.string().min(6, { message: 'errors.weak_password' }),
  region: z.string().min(1, { message: 'errors.region_required' }),
});

type SignupFormValues = z.infer<typeof signupSchema>;

export default function SignupPage() {
  const { toast } = useToast();
  const { t } = useLanguage();
  const auth = useAuth();
  const firestore = useFirestore();
  const router = useRouter();

  const form = useForm<SignupFormValues>({
    resolver: zodResolver(signupSchema),
    defaultValues: { firstName: '', lastName: '', email: '', password: '', region: '' },
  });

  const onSubmit: SubmitHandler<SignupFormValues> = async (data) => {
    const { id } = toast({
      title: t('signup.toast_title'),
      description: t('signup.toast_description'),
    });

    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;

      const userProfile = {
        firstName: data.firstName,
        lastName: data.lastName,
        email: data.email,
        region: data.region,
        registrationDate: new Date().toISOString(),
      };
      
      const userDocRef = doc(firestore, 'users', user.uid);
      setDocumentNonBlocking(userDocRef, userProfile, { merge: true });

      router.push('/account');
    } catch (error: any) {
      let description = t('signup.errors.default');
      if (error.code === AuthErrorCodes.EMAIL_EXISTS) {
        description = t('signup.errors.email_in_use');
      } else if (error.code === AuthErrorCodes.WEAK_PASSWORD) {
        description = t('signup.errors.weak_password');
      }

      toast({
        variant: 'destructive',
        title: t('signup.errors.title'),
        description,
      });
    } finally {
      toast({ id, title: '', description: '' });
    }
  };

  return (
    <div className="container mx-auto flex min-h-[calc(100vh-10rem)] items-center justify-center px-4 py-8">
      <div className="w-full max-w-md space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold tracking-tight font-headline">{t('signup.title')}</h1>
          <p className="mt-2 text-muted-foreground">{t('signup.description')}</p>
        </div>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">{t('signup.firstName_label')}</Label>
              <Input id="firstName" {...form.register('firstName')} placeholder={t('signup.firstName_placeholder')} />
              {form.formState.errors.firstName && <p className="text-sm text-destructive">{t(`signup.${form.formState.errors.firstName.message}`)}</p>}
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">{t('signup.lastName_label')}</Label>
              <Input id="lastName" {...form.register('lastName')} placeholder={t('signup.lastName_placeholder')} />
              {form.formState.errors.lastName && <p className="text-sm text-destructive">{t(`signup.${form.formState.errors.lastName.message}`)}</p>}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">{t('signup.email_label')}</Label>
            <Input id="email" type="email" {...form.register('email')} />
            {form.formState.errors.email && <p className="text-sm text-destructive">{t(`signup.${form.formState.errors.email.message}`)}</p>}
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">{t('signup.password_label')}</Label>
            <Input id="password" type="password" {...form.register('password')} />
            {form.formState.errors.password && <p className="text-sm text-destructive">{t(`signup.${form.formState.errors.password.message}`)}</p>}
          </div>
          
           <div className="space-y-2">
              <Label htmlFor="region">{t('account.sell.form.region')}</Label>
              <select id="region" {...form.register('region')} className="flex h-10 w-full items-center justify-between rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50">
                <option value="" disabled>{t('account.sell.form.select_region')}</option>
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              {form.formState.errors.region && <p className="text-sm text-destructive">{t(`signup.${form.formState.errors.region.message}`)}</p>}
            </div>

          <Button type="submit" className="w-full" disabled={form.formState.isSubmitting}>
            {form.formState.isSubmitting ? t('signup.toast_description') : t('signup.submit_button')}
          </Button>
        </form>
        <p className="text-center text-sm text-muted-foreground">
          {t('signup.has_account')}{' '}
          <Link href="/login" className="font-semibold text-primary hover:underline">
            {t('signup.login_link')}
          </Link>
        </p>
      </div>
    </div>
  );
}
