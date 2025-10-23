
"use client";

import { useState } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLanguage } from '@/context/language-context';
import useLocalStorage from '@/hooks/use-local-storage';
import type { Address } from '@/lib/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';
import { MapPin, Home, Briefcase, Plus, Edit2, Trash2 } from 'lucide-react';

const addressSchema = z.object({
  type: z.enum(['Home', 'Work', 'Other'], { required_error: "errors.type_required" }),
  street: z.string().min(1, { message: "errors.street_required" }),
  city: z.string().min(1, { message: "errors.city_required" }),
  state: z.string().min(1, { message: "errors.state_required" }),
  zipCode: z.string().min(1, { message: "errors.zipCode_required" }),
  country: z.string().min(1, { message: "errors.country_required" }),
});

type AddressFormValues = z.infer<typeof addressSchema>;

const AddressIcon = ({ type }: { type: Address['type'] }) => {
  switch (type) {
    case 'Home':
      return <Home className="h-5 w-5" />;
    case 'Work':
      return <Briefcase className="h-5 w-5" />;
    default:
      return <MapPin className="h-5 w-5" />;
  }
};


export function AddressesTab() {
  const { t } = useLanguage();
  const { toast } = useToast();
  const [addresses, setAddresses] = useLocalStorage<Address[]>('user-addresses', []);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [editingAddress, setEditingAddress] = useState<Address | null>(null);

  const form = useForm<AddressFormValues>({
    resolver: zodResolver(addressSchema),
    defaultValues: {
      type: 'Home',
      street: '',
      city: '',
      state: '',
      zipCode: '',
      country: ''
    }
  });
  
  const handleOpenDialog = (address: Address | null = null) => {
    setEditingAddress(address);
    if (address) {
      form.reset(address);
    } else {
      form.reset({
        type: 'Home',
        street: '',
        city: '',
        state: '',
        zipCode: '',
        country: ''
      });
    }
    setIsDialogOpen(true);
  }

  const onSubmit = (data: AddressFormValues) => {
    if (editingAddress) {
      // Update existing address
      setAddresses(addresses.map(addr => addr.id === editingAddress.id ? { ...addr, ...data } : addr));
      toast({ title: "Endereço atualizado com sucesso!" });
    } else {
      // Add new address
      const newAddress: Address = {
        ...data,
        id: `addr-${Date.now()}`,
      };
      setAddresses([...addresses, newAddress]);
      toast({ title: "Endereço adicionado com sucesso!" });
    }
    
    setIsDialogOpen(false);
    setEditingAddress(null);
  };
  
  const handleDelete = (id: string) => {
    setAddresses(addresses.filter(addr => addr.id !== id));
    toast({ title: "Endereço removido.", variant: 'destructive' });
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t('account.addresses.title')}</CardTitle>
        <CardDescription>{t('account.addresses.description')}</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex justify-end mb-6">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
               <Button onClick={() => handleOpenDialog()}>
                <Plus className="mr-2 h-4 w-4" />
                {t('account.addresses.add_button')}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <DialogHeader>
                <DialogTitle>{editingAddress ? t('account.addresses.edit_title') : t('account.addresses.add_title')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 py-4">
                 <div className="space-y-2">
                    <Label htmlFor="type">{t('account.addresses.form.type')}</Label>
                    <Controller
                        name="type"
                        control={form.control}
                        render={({ field }) => (
                           <Select onValueChange={field.onChange} value={field.value}>
                            <SelectTrigger>
                                <SelectValue placeholder={t('account.addresses.form.select_type')} />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Home">{t('account.addresses.type_home')}</SelectItem>
                                <SelectItem value="Work">{t('account.addresses.type_work')}</SelectItem>
                                <SelectItem value="Other">{t('account.addresses.type_other')}</SelectItem>
                            </SelectContent>
                            </Select>
                        )}
                    />
                     {form.formState.errors.type && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.type.message}`)}</p>}
                </div>
                 <div className="space-y-2">
                    <Label htmlFor="street">{t('account.addresses.form.street')}</Label>
                    <Input id="street" {...form.register('street')} placeholder={t('account.addresses.form.street_placeholder')} />
                    {form.formState.errors.street && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.street.message}`)}</p>}
                 </div>
                 <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="city">{t('account.addresses.form.city')}</Label>
                        <Input id="city" {...form.register('city')} />
                        {form.formState.errors.city && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.city.message}`)}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="state">{t('account.addresses.form.state')}</Label>
                        <Input id="state" {...form.register('state')} />
                         {form.formState.errors.state && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.state.message}`)}</p>}
                    </div>
                 </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                     <div className="space-y-2">
                        <Label htmlFor="zipCode">{t('account.addresses.form.zipCode')}</Label>
                        <Input id="zipCode" {...form.register('zipCode')} />
                         {form.formState.errors.zipCode && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.zipCode.message}`)}</p>}
                    </div>
                     <div className="space-y-2">
                        <Label htmlFor="country">{t('account.addresses.form.country')}</Label>
                        <Input id="country" {...form.register('country')} />
                         {form.formState.errors.country && <p className="text-sm text-destructive mt-1">{t(`account.addresses.${form.formState.errors.country.message}`)}</p>}
                    </div>
                </div>
                <DialogFooter className="pt-4">
                  <DialogClose asChild>
                    <Button type="button" variant="secondary">{t('account.addresses.form.cancel')}</Button>
                  </DialogClose>
                  <Button type="submit">{t('account.addresses.form.save')}</Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </div>
        
        {addresses.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-lg border-2 border-dashed border-muted-foreground/30 bg-muted/20 py-24 text-center">
            <MapPin className="h-16 w-16 text-muted-foreground" />
            <h2 className="mt-4 text-xl font-semibold">{t('account.addresses.empty_title')}</h2>
            <p className="mt-2 text-muted-foreground">{t('account.addresses.empty_desc')}</p>
          </div>
        ) : (
          <div className="space-y-4">
            {addresses.map((address) => (
               <Card key={address.id} className="flex items-center justify-between p-4">
                <div className="flex items-start gap-4">
                    <div className="bg-secondary p-3 rounded-full">
                        <AddressIcon type={address.type} />
                    </div>
                    <div>
                        <p className="font-semibold">{t(`account.addresses.type_${address.type.toLowerCase()}`)}</p>
                        <p className="text-sm text-muted-foreground">{address.street}, {address.city}</p>
                        <p className="text-sm text-muted-foreground">{address.state}, {address.zipCode}, {address.country}</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="ghost" size="icon" onClick={() => handleOpenDialog(address)}>
                        <Edit2 className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" onClick={() => handleDelete(address.id!)}>
                        <Trash2 className="h-4 w-4" />
                    </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
