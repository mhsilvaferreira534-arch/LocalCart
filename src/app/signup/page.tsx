'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { useLanguage } from '@/context/language-context';
import { useAuth, useUser, setDocumentNonBlocking } from '@/firebase';
import { initiateEmailSignUp } from '@/firebase/non-blocking-login';
import { useToast } from '@/hooks/use-toast';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useEffect } from 'react';
import { FirebaseError } from 'firebase/app';
import { getFirestore, doc } from 'firebase/firestore';
import type { UserCredential } from 'firebase/auth';

const formSchema = z.object({
  firstName: z.string().min(2, 'First name must be at least 2 characters.'),
  lastName: z.string().min(2, 'Last name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  password: z.string().min(6, 'Password must be at least 6 characters.'),
});

export default function SignUpPage() {
  const { t } = useLanguage();
  const auth = useAuth();
  const { user } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  const firestore = getFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
  });

  useEffect(() => {
    if (user) {
      router.push('/account');
    }
  }, [user, router]);

  const handleSuccessfulSignUp = async (userCredential: UserCredential, values: z.infer<typeof formSchema>) => {
    const user = userCredential.user;
    if (user) {
      const userAccount = {
        id: user.uid,
        email: values.email,
        firstName: values.firstName,
        lastName: values.lastName,
        registrationDate: new Date().toISOString(),
      };
      const userDocRef = doc(firestore, `users/${user.uid}/account`);
      setDocumentNonBlocking(userDocRef, userAccount, { merge: true });
    }
  };

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    try {
      const userCredential = await initiateEmailSignUp(auth, values.email, values.password);
      await handleSuccessfulSignUp(userCredential, values);

      toast({
        title: t('signup.toast_title'),
        description: t('signup.toast_description'),
      });
    } catch (error) {
      console.error("Sign up failed:", error);
      let errorMessage = 'An unexpected error occurred.';
      if (error instanceof FirebaseError) {
        switch (error.code) {
          case 'auth/email-already-in-use':
            errorMessage = 'This email is already in use by another account.';
            break;
          case 'auth/weak-password':
            errorMessage = 'The password is too weak. Please use at least 6 characters.';
            break;
          default:
            errorMessage = 'Sign up failed. Please try again.';
            break;
        }
      }
      toast({
        variant: 'destructive',
        title: 'Sign Up Failed',
        description: errorMessage,
      });
    }
  };

  return (
    <div className="container mx-auto flex max-w-sm flex-col items-center justify-center py-12">
      <Card className="w-full">
        <CardHeader>
          <CardTitle className="font-headline">{t('signup.title')}</CardTitle>
          <CardDescription>{t('signup.description')}</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
               <div className="flex gap-4">
                 <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>{t('signup.firstName_label')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('signup.firstName_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem className="flex-1">
                      <FormLabel>{t('signup.lastName_label')}</FormLabel>
                      <FormControl>
                        <Input placeholder={t('signup.lastName_placeholder')} {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
               </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('signup.email_label')}</FormLabel>
                    <FormControl>
                      <Input placeholder="you@example.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>{t('signup.password_label')}</FormLabel>
                    <FormControl>
                      <Input type="password" placeholder="••••••••" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full">
                {t('signup.submit_button')}
              </Button>
            </form>
          </Form>
          <div className="mt-4 text-center text-sm">
            {t('signup.has_account')}{' '}
            <Link href="/login" className="underline">
              {t('signup.login_link')}
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
