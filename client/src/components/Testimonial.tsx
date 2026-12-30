import { Card, CardContent } from '@/components/ui/card';
import { Quote } from 'lucide-react';
import { Photo, T } from '@/lib/content';

interface TestimonialProps {
  /** Where this testimonial's edited copy is stored. */
  id: string;
  quote: string;
  author: string;
  role: string;
  avatar?: string;
}

export default function Testimonial({ id, quote, author, role, avatar }: TestimonialProps) {
  return (
    <Card className="border-l-4 border-l-primary">
      <CardContent className="pt-6">
        <div className="flex flex-col gap-4">
          <Quote className="h-8 w-8 text-primary/20" />
          <blockquote className="text-base sm:text-lg leading-relaxed text-foreground italic">
            "<T id={`${id}.quote`}>{quote}</T>"
          </blockquote>
          <div className="flex items-center gap-3">
            {avatar && (
              <Photo
                id={`${id}.photo`}
                src={avatar}
                alt={`${author}, ${role}`}
                loading="lazy"
                className="w-12 h-12 rounded-full object-cover border-2 border-primary/20"
              />
            )}
            <div className="flex flex-col gap-1">
              <cite className="not-italic text-sm font-semibold text-foreground"><T id={`${id}.author`}>{author}</T></cite>
              <p className="text-sm text-muted-foreground"><T id={`${id}.role`}>{role}</T></p>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
