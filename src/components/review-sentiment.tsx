"use client";

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Smile, Meh, Frown, Sparkles } from 'lucide-react';

interface ReviewSentimentProps {
  sentiment: string | undefined;
}

export function ReviewSentiment({ sentiment }: ReviewSentimentProps) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Animate progress bar on mount
    const timer = setTimeout(() => setProgress(calculateScore(sentiment)), 100);
    return () => clearTimeout(timer);
  }, [sentiment]);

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
  
  const score = calculateScore(sentiment);

  const getSentimentIcon = () => {
    if (score >= 70) return <Smile className="h-6 w-6 text-green-500" />;
    if (score >= 40) return <Meh className="h-6 w-6 text-yellow-500" />;
    return <Frown className="h-6 w-6 text-red-500" />;
  };

  return (
    <Card className="bg-secondary/50">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Sparkles className="h-5 w-5 text-primary" />
          AI Sentiment Analysis
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-4">
          {getSentimentIcon()}
          <div className="flex-grow space-y-2">
            <p className="text-sm font-medium text-muted-foreground">Overall Sentiment</p>
            <p className="font-semibold">{sentiment || 'Awaiting analysis...'}</p>
          </div>
        </div>
        <div className="mt-4">
          <Progress value={progress} className="h-2" />
          <div className="mt-2 flex justify-between text-xs text-muted-foreground">
            <span>Negative</span>
            <span>Neutral</span>
            <span>Positive</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
