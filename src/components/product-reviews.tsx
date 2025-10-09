"use client";

import { useState, useEffect, useTransition, useCallback } from 'react';
import type { Product, Review, ProductAnalysis } from '@/lib/types';
import { analyzeProductReviews } from '@/ai/flows/analyze-product-reviews';
import { ReviewList } from './review-list';
import { ReviewForm } from './review-form';
import { ReviewSentiment } from './review-sentiment';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from './ui/skeleton';
import { Separator } from './ui/separator';
import { useLanguage } from '@/context/language-context';

interface ProductReviewsProps {
  product: Product;
}

export function ProductReviews({ product }: ProductReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>(product.reviews);
  const [analysis, setAnalysis] = useState<ProductAnalysis | null>(null);
  const [isAnalyzing, startTransition] = useTransition();
  const { toast } = useToast();
  const { t } = useLanguage();

  const handleAnalyzeReviews = useCallback(() => {
    startTransition(async () => {
      if (reviews.length === 0) {
        setAnalysis(null);
        return;
      };
      try {
        const result = await analyzeProductReviews({
          productName: product.name,
          reviews: reviews.map((r) => r.text),
        });
        setAnalysis({ ...result, productName: product.name });
      } catch (error) {
        console.error("Failed to analyze reviews:", error);
        toast({
          variant: "destructive",
          title: t('reviews.analysis_failed_title'),
          description: t('reviews.analysis_failed_desc'),
        });
      }
    });
  }, [reviews, product.name, toast, t]);

  useEffect(() => {
    handleAnalyzeReviews();
  }, [handleAnalyzeReviews]);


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
      <div>
        {isAnalyzing && !analysis ? (
          <Skeleton className="h-64 w-full" />
        ) : (
          <ReviewSentiment sentiment={analysis?.overallSentiment} />
        )}
      </div>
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
