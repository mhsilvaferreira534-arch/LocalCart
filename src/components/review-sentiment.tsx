"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Smile, Meh, Frown, Sparkles } from 'lucide-react';
import { useLanguage } from '@/context/language-context';

interface ReviewSentimentProps {
  sentiment: string | undefined;
}

const calculateScore = (sentiment: string | undefined) => {
  if (!sentiment) return 50;
  const lowerSentiment = sentiment.toLowerCase();
  if (lowerSentiment.includes('overwhelmingly positive')) return 95;
  if (lowerSentiment.includes('positive')) return 80;
  if (lowerSentiment.includes('mostly positive')) return 70;
  if (lowerSentiment.includes('neutral') || lowerSentiment.includes('mixed')) return 50;
  if (lowerSentiment.includes('mostly negative')) return 30;
  if (lowerSentiment.includes('negative')) return 20;
  return 50;
};

export function ReviewSentiment({ sentiment }: ReviewSentimentProps) {
  const [progress, setProgress] = useState(0);
  const score = calculateScore(sentiment);
  const { t } = useLanguage();

  useEffect(() => {
    const timer = setTimeout(() => setProgress(score), 100);
    return () => clearTimeout(timer);
  }, [score]);

  const getSentimentIcon = () => {
    if (score >= 70) return <Smile className="h-6 w-6 text-green-500" />;
    if (score >= 40) return <Meh className="h-6 w-6 text-yellow-500" />;
    return <Frown className="h-6 w-6 text-red-500" />;
  };
  
  if (!sentiment) return null;

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Sparkles className="h-5 w-5 text-primary" />
          {t('reviews.ai_sentiment_analysis')}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          {getSentimentIcon()}
          <div className="flex-grow space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{t('reviews.overall_sentiment')}</p>
            <p className="font-semibold">{sentiment || t('reviews.awaiting_analysis')}</p>
          </div>
        </div>
        <div className="mt-4">
          <Progress value={progress} className="h-2" />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>{t('reviews.negative')}</span>
            <span>{t('reviews.neutral')}</span>
            <span>{t('reviews.positive')}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
