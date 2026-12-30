import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import FadeIn from '@/components/FadeIn';
import ContactForm from '@/components/ContactForm';
import { Card, CardContent } from '@/components/ui/card';
import { Mail, Phone, MapPin, Linkedin, Calendar, MessageSquare, CheckCircle2, Clock, Shield, Users } from 'lucide-react';
import { Block, Items, Sections, Setting, T, useContactLinks, useSetting } from '@/lib/content';

export default function Contact() {
  const bookingUrl = useSetting('site.booking');
  const links = useContactLinks();

  return (
    <div>
      <PageMeta title="Contact" description="Schedule a confidential strategy call or send a message. Let's discuss how AMJ Solutions Group can help your organization." />
      <Sections id="contact.sections">
        <Block id="intro" name="Introduction">
          <section className="bg-card py-4 sm:py-6">
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <div className="text-center max-w-3xl mx-auto">
                  <h1 className="text-3xl sm:text-4xl font-semibold text-foreground mb-3">
                    <T id="contact.title">Let's Talk</T>
                  </h1>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    <T id="contact.text">Schedule a confidential strategy call or send us a message.</T>
                  </p>
                </div>
              </FadeIn>
            </div>
          </section>
        </Block>

        <Block id="booking" name="Booking">
          <section className="bg-background py-6 sm:py-8">
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <div className="max-w-3xl mb-6">
                  <h2 className="text-2xl font-semibold text-foreground mb-3">
                    <T id="contact.booking.title">Schedule a Strategy Call</T>
                  </h2>
                  <p className="text-muted-foreground mb-5">
                    <T id="contact.booking.text">A 30-minute confidential conversation to understand your situation and explore how we can help.</T>
                  </p>
                  <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-primary" />
                      <span><T id="contact.booking.length">30 minutes</T></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Shield className="h-4 w-4 text-primary" />
                      <span><T id="contact.booking.private">Confidential</T></span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-primary" />
                      <span><T id="contact.booking.with">With Ana Nelson</T></span>
                    </div>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={100}>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-3 mb-8">
                  <Items
                    id="contact.expect"
                    items={[
                      { id: 'discuss', text: 'Discuss your current challenges and priorities' },
                      { id: 'assess', text: 'Get an honest assessment of how we might help' },
                      { id: 'explore', text: 'Explore potential engagement approaches' },
                      { id: 'pressure', text: 'No pressure, no obligation — just a conversation' },
                    ]}
                  >
                    {(item, key) => (
                      <div className="flex items-start gap-3">
                        <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <p className="text-sm text-muted-foreground"><T id={`${key}.text`}>{item.text}</T></p>
                      </div>
                    )}
                  </Items>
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
                      <T id="contact.mobile.title">Book your 30-minute call</T>
                    </span>
                    <span className="block text-sm text-muted-foreground">
                      <T id="contact.mobile.text">Tap to choose a date and time on our secure booking page.</T>
                    </span>
                  </span>
                  <span className="mt-1 inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-medium text-primary-foreground">
                    <T id="contact.mobile.button">Open booking calendar</T>
                  </span>
                </a>
              </FadeIn>
            </div>
          </section>
        </Block>

        <Block id="message" name="Message and details">
          <Section className="bg-card">
            <div className="max-w-5xl mx-auto">
              <FadeIn>
                <div className="text-center mb-8">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10 mb-4">
                    <MessageSquare className="h-6 w-6 text-primary" />
                  </div>
                  <h2 className="text-xl sm:text-2xl font-semibold text-foreground mb-2">
                    <T id="contact.message.title">Or Send Us a Message</T>
                  </h2>
                  <p className="text-muted-foreground text-sm">
                    <T id="contact.message.before">Prefer to write first? Use the form below or</T>{' '}
                    <a
                      href={links.email}
                      className="text-primary hover:underline font-medium"
                      data-testid="link-direct-email"
                    >
                      <T id="contact.message.link">email us directly</T>
                    </a>
                    <T id="contact.message.after">. We'll respond within 24 hours.</T>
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
                  <h3 className="text-lg font-semibold text-foreground mb-4"><T id="contact.details.title">Contact Information</T></h3>
                  <Card>
                    <CardContent className="pt-6 space-y-4">
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Mail className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-1">Email</h4>
                          <a
                            href={links.email}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            data-testid="link-contact-email"
                          >
                            <Setting name="site.email" />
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
                            href={links.phone}
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            data-testid="link-contact-phone"
                          >
                            <Setting name="site.phone" />
                          </a>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <MapPin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-1">Location</h4>
                          <p className="text-sm text-muted-foreground"><Setting name="site.location" /></p>
                        </div>
                      </div>

                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
                          <Linkedin className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h4 className="text-sm font-semibold text-foreground mb-1">LinkedIn</h4>
                          <a
                            href={links.linkedin}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground hover:text-primary transition-colors"
                            data-testid="link-contact-linkedin"
                          >
                            <Setting name="site.linkedin">Connect on LinkedIn</Setting>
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
        </Block>

        <Block id="private" name="Confidentiality">
          <Section className="bg-background">
            <FadeIn>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="text-xl font-semibold text-foreground mb-4">
                <T id="contact.private.title">Confidential Consultations</T>
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                <T id="contact.private.text">
                    All consultations are conducted with strict confidentiality. We understand the
                sensitive nature of communications challenges and provide white-glove service with the
                discretion you expect at the executive level.
                  </T>
              </p>
            </div>
            </FadeIn>
          </Section>
        </Block>
      </Sections>
    </div>
  );
}
