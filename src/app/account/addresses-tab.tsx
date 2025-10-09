'use client';

import { useState, useMemo } from 'react';
import { useUser, useFirestore, useCollection, useMemoFirebase, addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';
import { collection, doc } from 'firebase/firestore';
import type { Address } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { AddressForm } from './address-form';
import { AddressCard } from './address-card';
import { Home, Plus } from 'lucide-react';
import { useLanguage } from '@/context/language-context';
import { Skeleton } from '@/components/ui/skeleton';

export function AddressesTab() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { t } = useLanguage();
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const addressesCollectionRef = useMemoFirebase(() => {
    if (!user) return null;
    return collection(firestore, `users/${user.uid}/addresses`);
  }, [firestore, user]);

  const { data: addresses, isLoading } = useCollection<Address>(addressesCollectionRef);

  const handleAddAddress = () => {
    setEditingAddress(null);
    setIsDialogOpen(true);
  };

  const handleEditAddress = (address: Address) => {
    setEditingAddress(address);
    setIsDialogOpen(true);
  };

  const handleDeleteAddress = (addressId: string) => {
    if (!user) return;
    const addressDocRef = doc(firestore, `users/${user.uid}/addresses`, addressId);
    deleteDocumentNonBlocking(addressDocRef);
  };

  const handleFormSubmit = (values: Omit<Address, 'id'>) => {
    if (!user || !addressesCollectionRef) return;

    if (editingAddress?.id) {
      const addressDocRef = doc(firestore, `users/${user.uid}/addresses`, editingAddress.id);
      updateDocumentNonBlocking(addressDocRef, values);
    } else {
      addDocumentNonBlocking(addressesCollectionRef, values);
    }
    setIsDialogOpen(false);
    setEditingAddress(null);
  };

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>{t('account.addresses.title')}</CardTitle>
          <CardDescription>{t('account.addresses.description')}</CardDescription>
        </div>
      </CardHeader>
      <CardContent>
        {isLoading && (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full" />
            <Skeleton className="h-24 w-full" />
          </div>
        )}
        {!isLoading && addresses && addresses.length > 0 ? (
          <div className="space-y-4">
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <DialogTrigger asChild>
                <Button onClick={handleAddAddress}>
                  <Plus className="mr-2 h-4 w-4" /> {t('account.addresses.add_button')}
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>
                    {editingAddress ? t('account.addresses.edit_title') : t('account.addresses.add_title')}
                  </DialogTitle>
                </DialogHeader>
                <AddressForm
                  onSubmit={handleFormSubmit}
                  initialData={editingAddress}
                  onCancel={() => setIsDialogOpen(false)}
                />
              </DialogContent>
            </Dialog>
            <div className="grid gap-4 md:grid-cols-2">
              {addresses.map((address) => (
                <AddressCard
                  key={address.id}
                  address={address}
                  onEdit={() => handleEditAddress(address)}
                  onDelete={() => handleDeleteAddress(address.id)}
                />
              ))}
            </div>
          </div>
        ) : (
          !isLoading && (
            <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
              <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
                <Home className="h-16 w-16 text-muted-foreground" />
                <h2 className="mt-4 text-xl font-semibold">{t('account.addresses.empty_title')}</h2>
                <p className="mt-2 text-muted-foreground">{t('account.addresses.empty_desc')}</p>
                <DialogTrigger asChild>
                  <Button className="mt-4" onClick={handleAddAddress}>
                    {t('account.addresses.add_button')}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>{t('account.addresses.add_title')}</DialogTitle>
                  </DialogHeader>
                  <AddressForm
                    onSubmit={handleFormSubmit}
                    initialData={null}
                    onCancel={() => setIsDialogOpen(false)}
                  />
                </DialogContent>
              </div>
            </Dialog>
          )
        )}
      </CardContent>
    </Card>
  );
}
