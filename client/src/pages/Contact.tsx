import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import FadeIn from '@/components/FadeIn';
import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Linkedin, Calendar, MessageSquare, CheckCircle2, Clock, Shield, Users } from 'lucide-react';

export default function Contact() {
  const bookingUrl = 'https://outlook.office.com/book/amjsolutionsgroup@amjsolutionsgroup.com/';

  return (
    <div>
      <PageMeta title="Contact" description="Schedule a confidential strategy call or send a message. Let's discuss how AMJ Solutions Group can help your organization." />
      <section className="bg-card py-4 sm:py-6">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
                Let's Talk
              </h1>
              <p className="text-base text-muted-foreground leading-relaxed">
                Schedule a confidential strategy call or send us a message.
              </p>
            </div>
          </FadeIn>
        </div>
      </section>

      <section className="bg-background py-6 sm:py-8">
        <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
          <FadeIn>
            <div className="max-w-3xl mb-6">
              <h2 className="text-2xl font-semibold text-foreground mb-3">
                Schedule a Strategy Call
              </h2>
              <p className="text-muted-foreground mb-5">
                A 30-minute confidential conversation to understand your situation and explore how we can help.
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-primary" />
                  <span>30 minutes</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="h-4 w-4 text-primary" />
                  <span>Confidential</span>
                </div>
                <div className="flex items-center gap-2">
                  <Users className="h-4 w-4 text-primary" />
                  <span>With Ana Nelson</span>
                </div>
              </div>
            </div>
          </FadeIn>

          <FadeIn delay={100}>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3 mb-8">
              {[
                'Discuss your current challenges and priorities',
                'Get an honest assessment of how we might help',
                'Explore potential engagement approaches',
                'No pressure, no obligation — just a conversation',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                  <p className="text-sm text-muted-foreground">{item}</p>
                </div>
              ))}
            </div>
          </FadeIn>

          <FadeIn delay={200}>
            {/* Desktop / tablet: inline Microsoft Bookings embed (renders well at >=768px) */}
            <iframe
              src={bookingUrl}
              width="100%"
              frameBorder="0"
              title="Schedule a consultation"
              className="hidden md:block w-full h-[820px] lg:h-[960px] bg-transparent"
              data-testid="booking-embed"
            />

            {/* Mobile: the embed is cramped on narrow screens, so open the full-screen booking page */}
            <a
              href={bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-testid="button-booking-mobile"
              className="md:hidden flex flex-col items-center gap-4 rounded-2xl border border-border bg-card px-6 py-10 text-center transition-colors active:bg-muted/50"
            >
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                <Calendar className="h-7 w-7 text-primary" />
              </span>
              <span className="space-y-1">
                <span className="block text-lg font-semibold text-foreground">
                  Book your 30-minute call
                </span>
                <span className="block text-sm text-muted-foreground">
                  Tap to choose a date and time on our secure booking page.
                </span>
              </span>
              <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
                Open booking calendar
              </span>
            </a>
          </FadeIn>
        </div>
      </section>

      <Section className="bg-card">
        <div className="max-w-5xl mx-auto">
          <FadeIn>
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                <MessageSquare className="h-6 w-6 text-primary" />
              </div>
              <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">
                Or Send Us a Message
              </h2>
              <p className="text-muted-foreground text-sm">
                Prefer to write first? Use the form below or{' '}
                <a
                  href="mailto:ana@amjsolutionsgroup.com"
                  className="text-primary hover:underline font-medium"
                  data-testid="link-direct-email"
                >
                  email us directly
                </a>
                . We'll respond within 24 hours.
              </p>
            </div>
          </FadeIn>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            <div>
              <FadeIn delay={100}>
                <ContactForm />
              </FadeIn>
            </div>

            <div>
              <FadeIn delay={200}>
              <h3 className="text-lg font-semibold text-foreground mb-4">Contact Information</h3>
              <Card>
                <CardContent className="pt-6 space-y-4">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Mail className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Email</h4>
                      <a
                        href="mailto:ana@amjsolutionsgroup.com"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        data-testid="link-contact-email"
                      >
                        ana@amjsolutionsgroup.com
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Phone</h4>
                      <a
                        href="tel:+12106063073"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        data-testid="link-contact-phone"
                      >
                        (210) 606-3073
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">Location</h4>
                      <p className="text-sm text-muted-foreground">Boca Raton, Florida</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                      <Linkedin className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-foreground mb-1">LinkedIn</h4>
                      <a
                        href="https://linkedin.com/in/ana-joanicot-nelson-42a63718"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-muted-foreground hover:text-primary transition-colors"
                        data-testid="link-contact-linkedin"
                      >
                        Connect on LinkedIn
                      </a>
                    </div>
                  </div>
                </CardContent>
              </Card>
              </FadeIn>
            </div>
          </div>
        </div>
      </Section>

      <Section className="bg-background">
        <FadeIn>
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-xl font-semibold text-foreground mb-4">
            Confidential Consultations
          </h2>
          <p className="text-sm text-muted-foreground leading-relaxed">
            All consultations are conducted with strict confidentiality. We understand the
            sensitive nature of communications challenges and provide white-glove service with the
            discretion you expect at the executive level.
          </p>
        </div>
        </FadeIn>
      </Section>
    </div>
  );
}
