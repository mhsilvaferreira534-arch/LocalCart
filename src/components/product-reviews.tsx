"use client";

import { useState } from 'react';
import type { Product, Review } from '@/lib/types';
import { ReviewList } from './review-list';
import { ReviewForm } from './review-form';
import { useToast } from '@/hooks/use-toast';
import { Separator } from './ui/separator';
import { useLanguage } from '@/context/language-context';

interface ProductReviewsProps {
  product: Product;
}

export function ProductReviews({ product }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(product.reviews);
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleAddReview = (newReviewData: Omit<Review, 'id' | 'date'>) => {
    const newReview: Review = {
      id: `r${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      ...newReviewData,
    };
    setReviews((prev) => [...prev, newReview]);
    toast({
      title: t('reviews.submitted_title'),
      description: t('reviews.submitted_desc'),
    });
  };

  return (
    <div className="space-y-12">
      <div className="space-y-8">
        <h3 className="text-2xl font-bold font-headline">{t('reviews.customer_reviews_title')} ({reviews.length})</h3>
        <ReviewList reviews={reviews} />
      </div>
       <Separator />
      <div>
        <ReviewForm onSubmit={handleAddReview} />
      </div>
    </div>
  );
}
