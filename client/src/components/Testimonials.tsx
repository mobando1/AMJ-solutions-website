import FadeIn from '@/components/FadeIn';
import Testimonial from '@/components/Testimonial';
import { Items } from '@/lib/content';
import hannahAvatar from '@assets/generated_images/Hannah_natural_portrait_bcd615dc.webp';
import tedAvatar from '@assets/generated_images/Ted_natural_portrait_6c2bab24.webp';
import lorenaAvatar from '@assets/generated_images/Lorena_hyperrealistic_portrait_7d19e8ed.webp';

const testimonials = [
  {
    id: 'hannah',
    quote: 'AMJ has done a great job bringing structure and order to a challenging group of stakeholders. We are happy with all that they have accomplished with our company.',
    author: 'Hannah Morales',
    role: 'Senior Director',
    avatar: hannahAvatar,
  },
  {
    id: 'ted',
    quote: 'AMJ Solutions Group helped us navigate a complex program transition with clarity and professionalism. Their strategic insight was critical to our success.',
    author: 'Ted Johnson',
    role: 'Director of Communications',
    avatar: tedAvatar,
  },
  {
    id: 'lorena',
    quote: 'Ana and her team were essential during our crisis response activation. Their calm leadership and precise messaging kept our stakeholders informed and confident.',
    author: 'Lorena Rodriguez',
    role: 'Director of Emergency Management',
    avatar: lorenaAvatar,
  },
];

/** Shown on Home and Clients; editing one updates both. */
export default function Testimonials({ fade = false }: { fade?: boolean }) {
  return (
    <Items id="shared.testimonials" items={testimonials}>
      {({ id, ...testimonial }, key, index) => {
        const card = <Testimonial id={key} {...testimonial} />;
        return fade ? <FadeIn delay={index * 150}>{card}</FadeIn> : card;
      }}
    </Items>
  );
}
