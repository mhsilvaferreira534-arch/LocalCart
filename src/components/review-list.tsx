"use client";

import type { Review } from '@/lib/types';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Star, StarHalf } from 'lucide-react';
import { Separator } from '@/components/ui/separator';
import { useLanguage } from '@/context/language-context';

interface ReviewListProps {
  reviews: Review[];
}

const StarRating = ({ rating }: { rating: number }) => {
  const fullStars = Math.floor(rating);
  const halfStar = rating % 1 !== 0;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex items-center">
      {[...Array(fullStars)].map((_, i) => (
        <Star key={`full-${i}`} className="h-5 w-5 fill-yellow-400 text-yellow-400" />
      ))}
      {halfStar && <StarHalf className="h-5 w-5 fill-yellow-400 text-yellow-400" />}
      {[...Array(emptyStars)].map((_, i) => (
        <Star key={`empty-${i}`} className="h-5 w-5 text-gray-300" />
      ))}
    </div>
  );
};

export function ReviewList({ reviews }: ReviewListProps) {
  const { t } = useLanguage();
  if (!reviews || reviews.length === 0) {
    return <p className="py-8 text-center text-muted-foreground">{t('reviews.no_reviews')}</p>;
  }

  const sortedReviews = [...reviews].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());

  return (
    <div className="space-y-6">
      {sortedReviews.map((review, index) => (
        <div key={review.id}>
          <div className="flex items-start space-x-4">
            <Avatar>
              <AvatarImage src={review.avatarUrl} alt={review.author} />
              <AvatarFallback>{review.author.charAt(0).toUpperCase()}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-semibold">{review.author}</p>
                  <p className="text-xs text-muted-foreground">
                    {new Date(review.date).toLocaleDateString()}
                  </p>
                </div>
                <StarRating rating={review.rating} />
              </div>
              <p className="mt-2 text-foreground/90">{review.text}</p>
            </div>
          </div>
          {index < sortedReviews.length - 1 && <Separator className="mt-6" />}
        </div>
      ))}
    </div>
  );
}
