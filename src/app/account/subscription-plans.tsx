'use client';

import { Button } from '@/components/ui/button';
import { Card, CardHeader, CardTitle, CardContent, CardDescription, CardFooter } from '@/components/ui/card';
import { Check } from 'lucide-react';

interface SubscriptionPlansProps {
  onSubscribe: (plan: 'basic' | 'premium') => void;
}

const plans = [
  {
    name: 'Básico',
    price: 'R$29,90',
    id: 'basic' as 'basic',
    features: [
      'Catálogo de produtos limitado',
      'Funcionalidades básicas de venda',
      'Suporte por e-mail'
    ],
  },
  {
    name: 'Premium',
    price: 'R$59,90',
    id: 'premium' as 'premium',
    features: [
      'Catálogo de produtos ilimitado',
      'Destaque em resultados de busca',
      'Acesso a relatórios de vendas',
      'Suporte prioritário'
    ],
  },
];

export function SubscriptionPlans({ onSubscribe }: SubscriptionPlansProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Escolha seu Plano de Vendedor</CardTitle>
        <CardDescription>Comece a vender na LocalCart escolhendo o plano que melhor se adapta ao seu negócio.</CardDescription>
      </CardHeader>
      <CardContent className="grid md:grid-cols-2 gap-6">
        {plans.map((plan) => (
          <Card key={plan.id} className="flex flex-col">
            <CardHeader>
              <CardTitle>{plan.name}</CardTitle>
              <CardDescription className="text-3xl font-bold">{plan.price}<span className="text-sm font-normal text-muted-foreground">/mês</span></CardDescription>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <ul className="space-y-2">
                {plan.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span className="text-sm text-muted-foreground">{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button className="w-full" onClick={() => onSubscribe(plan.id)}>Assinar {plan.name}</Button>
            </CardFooter>
          </Card>
        ))}
      </CardContent>
    </Card>
  );
}
