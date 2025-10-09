'use client';

import type { Address } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Home, Briefcase, Building } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

interface AddressCardProps {
  address: Address;
  onEdit: () => void;
  onDelete: () => void;
}

const AddressIcon = ({ type }: { type: Address['type'] }) => {
  switch (type) {
    case 'Home':
      return <Home className="h-5 w-5 text-muted-foreground" />;
    case 'Work':
      return <Briefcase className="h-5 w-5 text-muted-foreground" />;
    case 'Other':
      return <Building className="h-5 w-5 text-muted-foreground" />;
  }
};

export function AddressCard({ address, onEdit, onDelete }: AddressCardProps) {
  const { t } = useLanguage();

  return (
    <Card className="flex h-full flex-col">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <AddressIcon type={address.type} />
          {t(`account.addresses.type_${address.type.toLowerCase()}`)}
        </CardTitle>
      </CardHeader>
      <CardContent className="flex-grow space-y-1 text-sm text-muted-foreground">
        <p>{address.street}</p>
        <p>{`${address.city}, ${address.state} ${address.zipCode}`}</p>
        <p>{address.country}</p>
      </CardContent>
      <CardFooter className="flex justify-end gap-2">
        <Button variant="outline" size="sm" onClick={onEdit}>
          {t('account.addresses.edit_button')}
        </Button>
        <Button variant="destructive" size="sm" onClick={onDelete}>
          {t('account.addresses.delete_button')}
        </Button>
      </CardFooter>
    </Card>
  );
}
