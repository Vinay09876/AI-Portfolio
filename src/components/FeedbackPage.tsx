'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useApp } from '../context/AppContext';
import { Star, ThumbsUp, ThumbsDown, Sparkles, ArrowRight } from 'lucide-react';
import { Eyebrow, PageShell } from './ui';

const RATING_LABELS = ['', 'Poor', 'Fair', 'Good', 'Great', 'Excellent!'];

export const FeedbackPage: React.FC = () => {
  const { submitFeedback } = useApp();

  const [rating, setRating] = useState<number>(0);
  const [hoverRating, setHoverRating] = useState<number>(0);
  const [thumbs, setThumbs] = useState<'up' | 'down' | null>(null);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (rating === 0 && thumbs === null) return;

    setIsSubmitting(true);
    try {
      const result = await submitFeedback(rating, thumbs, comment);
      if (result) {
        setSubmitted(true);
        setRating(0);
        setThumbs(null);
        setComment('');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const QLabel: React.FC<{ index: string; children: React.ReactNode }> = ({ index, children }) => (
    <span className="flex items-baseline gap-3">
      <span className="font-mono text-[11px] text-accent">{index}</span>
      <span className="font-display text-2xl leading-tight text-fg">{children}</span>
    </span>
  );

  return (
    <PageShell className="flex min-h-full max-w-2xl items-center">
      <div
        className="animate-rise relative w-full overflow-hidden rounded-[32px] border border-line bg-surface/75 p-7 sm:p-10"
      >
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full opacity-40 blur-3xl"
          style={{ background: 'radial-gradient(circle, var(--amber), transparent 70%)' }}
        />

        <AnimatePresence mode="wait">
          {submitted ? (
            <motion.div
              key="done"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="relative space-y-6 py-8 text-center"
            >
              <motion.div
                initial={{ scale: 0, rotate: -90 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ type: 'spring', stiffness: 240, damping: 16 }}
                className="bg-ember mx-auto flex h-20 w-20 items-center justify-center rounded-full text-white shadow-[0_20px_50px_-15px_var(--accent)]"
              >
                <Sparkles className="h-8 w-8" />
              </motion.div>
              <div className="space-y-2">
                <h3 className="font-display text-5xl text-fg">Thank <em className="text-gradient pr-1">you.</em></h3>
                <p className="mx-auto max-w-sm text-[14px] leading-relaxed text-muted">
                  Thank you so much! Your response helps me iterate and improve this portfolio experience.
                </p>
              </div>
              <button
                onClick={() => setSubmitted(false)}
                className="rounded-full border border-line-strong px-5 py-2.5 text-sm font-medium text-fg transition-colors hover:border-fg cursor-pointer"
              >
                Submit More Feedback
              </button>
            </motion.div>
          ) : (
            <motion.form
              key="form"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onSubmit={handleSubmit}
              className="relative space-y-9"
            >
              {/* Header */}
              <div className="space-y-4">
                <Eyebrow>Feedback</Eyebrow>
                <h1 className="font-display text-5xl leading-[0.95] tracking-tight text-fg sm:text-6xl">
                  How did it <em className="text-gradient pr-2">feel?</em>
                </h1>
                <p className="max-w-md text-[15px] leading-relaxed text-muted">
                  How was your conversation with the portfolio assistant? Help me refine its responses and capabilities.
                </p>
              </div>

              {/* Question 1: Experience rating */}
              <div className="space-y-4">
                <QLabel index="01">Rate your experience</QLabel>
                <div className="flex items-center gap-1" onMouseLeave={() => setHoverRating(0)}>
                  {[1, 2, 3, 4, 5].map((star) => {
                    const isFilled = star <= (hoverRating || rating);
                    return (
                      <motion.button
                        key={star}
                        type="button"
                        whileHover={{ scale: 1.2, rotate: -8 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoverRating(star)}
                        className="p-1 cursor-pointer"
                      >
                        <Star
                          className={`h-9 w-9 transition-colors duration-200 ${isFilled ? 'fill-accent text-accent' : 'text-line-strong'}`}
                          strokeWidth={1.5}
                        />
                      </motion.button>
                    );
                  })}
                  <AnimatePresence mode="wait">
                    {(hoverRating || rating) > 0 && (
                      <motion.span
                        key={hoverRating || rating}
                        initial={{ opacity: 0, x: -6 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="pl-3 font-display text-2xl italic text-muted"
                      >
                        {RATING_LABELS[hoverRating || rating]}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Question 2: Helpful / accurate? */}
              <div className="space-y-4">
                <QLabel index="02">Was the assistant helpful and accurate?</QLabel>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setThumbs('up')}
                    className={`group flex items-center justify-center gap-2.5 rounded-2xl border px-4 py-4 text-sm font-medium transition-all duration-300 cursor-pointer
                      ${thumbs === 'up'
                        ? 'border-accent bg-accent text-white shadow-[0_12px_30px_-12px_var(--accent)]'
                        : 'border-line-strong text-muted hover:border-fg hover:text-fg'
                      }`}
                  >
                    <ThumbsUp className={`h-4 w-4 transition-transform group-hover:-rotate-12 ${thumbs === 'up' ? 'fill-white/20' : ''}`} />
                    <span>Yes, very helpful</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setThumbs('down')}
                    className={`group flex items-center justify-center gap-2.5 rounded-2xl border px-4 py-4 text-sm font-medium transition-all duration-300 cursor-pointer
                      ${thumbs === 'down'
                        ? 'border-fg bg-fg text-bg'
                        : 'border-line-strong text-muted hover:border-fg hover:text-fg'
                      }`}
                  >
                    <ThumbsDown className={`h-4 w-4 transition-transform group-hover:rotate-12 ${thumbs === 'down' ? 'fill-bg/20' : ''}`} />
                    <span>No, needs work</span>
                  </button>
                </div>
              </div>

              {/* Question 3: Comments */}
              <div className="space-y-3">
                <QLabel index="03">
                  Any comments or suggestions? <span className="font-mono text-[11px] uppercase tracking-wider text-subtle">(Optional)</span>
                </QLabel>
                <textarea
                  rows={3}
                  value={comment}
                  onChange={(e) => setComment(e.target.value)}
                  placeholder="Tell me what you liked, what can be improved, or suggestions for additional skills/projects to showcase..."
                  disabled={isSubmitting}
                  className="w-full resize-none rounded-2xl border border-line-strong bg-bg/50 px-4 py-3.5 text-[15px] text-fg placeholder:text-subtle/80 transition-colors focus:border-accent focus:outline-none focus:ring-0"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting || (rating === 0 && thumbs === null)}
                className="group relative flex w-full items-center justify-between overflow-hidden rounded-full bg-fg py-2 pl-6 pr-2 text-[15px] font-medium text-bg transition-all duration-300 hover:shadow-[0_15px_40px_-15px_var(--accent)] disabled:opacity-40 disabled:hover:shadow-none cursor-pointer"
              >
                <span className="absolute inset-0 origin-left scale-x-0 bg-accent transition-transform duration-500 ease-out group-hover:scale-x-100 group-disabled:scale-x-0" />
                <span className="relative transition-colors group-hover:text-white group-disabled:text-bg">
                  {isSubmitting ? 'Submitting…' : 'Submit Feedback'}
                </span>
                <span className="relative flex h-10 w-10 items-center justify-center rounded-full bg-bg text-fg">
                  {isSubmitting ? (
                    <span className="h-4 w-4 animate-spin rounded-full border-2 border-fg border-t-transparent" />
                  ) : (
                    <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:-rotate-45" />
                  )}
                </span>
              </button>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </PageShell>
  );
};
