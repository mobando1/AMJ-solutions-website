// Home page - AMJ Solutions Group
import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import ServiceCard from '@/components/ServiceCard';
import LogoWall from '@/components/LogoWall';
import LogoMarquee from '@/components/LogoMarquee';
import Testimonials from '@/components/Testimonials';
import FadeIn from '@/components/FadeIn';
import { Button } from '@/components/ui/button';
import { Shield, Award, Users, TrendingUp, Target, MessageCircle, RefreshCw, Zap, Calendar, Cpu, Server, AlertTriangle } from 'lucide-react';
import anaPhoto from '@assets/Ana Nelson FluxLoRA Image_1761180719803.webp';
import { Link } from 'wouter';
import { Block, EditableIcon, Items, Photo, Sections, T } from '@/lib/content';
import heroImage from '@assets/generated_images/Corporate_hero_background_image_882859ed.webp';

export default function Home() {
  const services = [
    {
      id: 'leadership',
      title: 'Leadership Alignment & Executive Advisory',
      description: 'Clear direction, aligned leadership, and disciplined decision-making.',
      icon: Users,
    },
    {
      id: 'resilience',
      title: 'Risk & Operational Resilience',
      description: 'Maintaining control and continuity when risk threatens stability.',
      icon: Shield,
    },
    {
      id: 'communications',
      title: 'Strategic Communications & Stakeholder Alignment',
      description: 'Consistent communication that reinforces leadership control.',
      icon: MessageCircle,
    },
    {
      id: 'technology',
      title: 'Technology Risk & AI Governance',
      description: 'Ensuring technology and AI are governed with the same discipline as leadership, risk, and operations, so innovation does not introduce instability or unmanaged risk.',
      icon: Cpu,
    },
    {
      id: 'programs',
      title: 'Program & Execution Stabilization',
      description: 'Restoring momentum and reinforcing execution discipline.',
      icon: Target,
    },
  ];

  const whyAmj = [
    {
      id: 'experience',
      icon: Award,
      title: '25+ Years Executive Experience',
      description: 'Supporting leadership across financial services, enterprise technology, energy, government, and mission-critical operational environments.',
    },
    {
      id: 'incidents',
      icon: Shield,
      title: 'Enterprise Risk & Incident Leadership',
      description: 'Designed and supported leadership coordination during high-impact operational and technology disruption events across complex organizations.',
    },
    {
      id: 'governance',
      icon: Cpu,
      title: 'Technology, Data, & Governance Experience',
      description: 'Supporting governance across enterprise data environments, analytics programs, and AI-enabled decision systems.',
    },
    {
      id: 'execution',
      icon: TrendingUp,
      title: 'Enterprise Coordination & Execution',
      description: 'Led cross-functional alignment across large-scale programs, enterprise systems, and multi-organization environments.',
    },
  ];

  return (
    <div>
      <PageMeta title="Executive Stability Advisory" description="Aligning leadership, risk, operations, and technology governance to maintain stability and control during disruption." />
      <Sections id="home.sections">
        <Block id="hero" name="Welcome">
          <div className="relative">
            <Photo
              id="home.hero.photo"
              background
              src={heroImage}
              alt="Executive boardroom environment representing AMJ Solutions Group's advisory work with senior leaders"
              className="absolute inset-0 w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/90 to-background/80" />
            <Section className="relative py-20 lg:py-32">
              <FadeIn direction="left" duration={800}>
                <div className="max-w-3xl">
                  <h1 className="text-2xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-snug mb-4">
                    <T id="home.hero.title">Protect what you've built.</T>
                  </h1>
                  <p className="text-xl sm:text-2xl font-medium text-foreground/80 mb-4">
                    <T id="home.hero.subtitle">Aligning Leadership and Operations to Strengthen Execution</T>
                  </p>
                  <p className="text-lg sm:text-xl text-muted-foreground leading-relaxed mb-8">
                    <T id="home.hero.text">Bringing structure to risk, communication, and technology environments, including AI and enterprise systems, so leaders make clear decisions, reduce exposure, and sustain momentum during disruption.</T>
                  </p>
                  <div className="flex flex-col sm:flex-row gap-4">
                    <Link href="/contact">
                      <Button size="lg" data-testid="hero-cta">
                        <T id="home.hero.contact">Let's Talk</T>
                      </Button>
                    </Link>
                    <a href="#services-section">
                      <Button variant="default" size="lg" data-testid="button-services">
                        <T id="home.hero.services">See How We Work</T>
                      </Button>
                    </a>
                  </div>
                </div>
              </FadeIn>
            </Section>
          </div>
        </Block>

        <Block id="marquee" name="Logo strip">
          <LogoMarquee />
        </Block>

        <Block id="intro" name="Introduction">
          <Section className="bg-card">
            <FadeIn>
              <div className="max-w-4xl mx-auto text-center">
                <p className="text-xl sm:text-2xl font-semibold text-foreground mb-8 leading-relaxed">
                  <T id="home.intro.lead">We partner with senior leaders when risk, technology, and operations, including AI-enabled systems, begin to strain decisions, fragment communication, or stall execution; restoring clarity, alignment, and control so the organization moves forward with confidence.</T>
                </p>
                <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8">
                  <T id="home.intro.text">AMJ Solutions Group was founded by Ana Nelson after more than 25 years of experience supporting leadership teams across financial services, enterprise technology, energy, government, and mission-critical operational environments.</T>
                </p>
                <Link href="/about">
                  <Button variant="outline" size="lg" data-testid="button-meet-ana">
                    <T id="home.intro.button">Meet Ana Nelson</T>
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </Section>
        </Block>

        <Block id="moments" name="Key Moments">
          <Section id="how-we-work" className="relative bg-primary">
            <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-card to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-card to-transparent pointer-events-none" />
            <FadeIn>
              <div className="mb-12 text-center text-primary-foreground relative">
                <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
                  <T id="home.moments.title">Key Moments to Reach Out</T>
                </h2>
                <p className="text-lg max-w-2xl mx-auto opacity-95">
                  <T id="home.moments.text">Leaders typically engage when:</T>
                </p>
              </div>
            </FadeIn>

            <FadeIn delay={200}>
              <div className="max-w-4xl mx-auto">
                <div className="bg-card border border-border rounded-lg p-4 sm:p-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Items id="home.moments.list" items={[
                      { id: 'platforms', icon: Server, text: 'Enterprise technology platforms become unstable or disrupted' },
                      { id: 'initiatives', icon: Cpu, text: 'AI, data, or technology initiatives introduce governance gaps, risk exposure, or leadership misalignment' },
                      { id: 'coordination', icon: MessageCircle, text: 'Leadership coordination breaks down during high-visibility events' },
                      { id: 'alignment', icon: RefreshCw, text: 'Operational Resilience is not aligned across complex environments' },
                      { id: 'recovery', icon: AlertTriangle, text: 'Disaster Recovery requires clear leadership structure following disruption' },
                    ]}>
                      {(item, key) => (
                      <div className="flex gap-4 items-start">
                        <div className="flex-shrink-0">
                          <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-primary/10">
                            <EditableIcon id={`${key}.icon`} icon={item.icon} className="h-5 w-5 text-primary" />
                          </div>
                        </div>
                        <p className="text-foreground leading-relaxed pt-2"><T id={`${key}.text`}>{item.text}</T></p>
                      </div>
                      )}
                    </Items>
                  </div>
                </div>
              </div>
            </FadeIn>
          </Section>
        </Block>

        <Block id="services" name="Services">
          <Section id="services-section" className="bg-card">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                  <T id="home.services.title">Executive Stability Advisory</T>
                </h2>
                <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
                  <T id="home.services.text">Maintaining stability across leadership, communication, risk, technology, and execution—so organizations move forward with clarity.</T>
                </p>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
              <Items id="home.services.list" items={services}>
                {({ id, ...service }, key, index) => (
                  <FadeIn delay={index * 100}>
                    <ServiceCard {...service} id={key} hideButton />
                  </FadeIn>
                )}
              </Items>
            </div>

            <FadeIn delay={200}>
              <div className="max-w-2xl mx-auto text-center">
                <p className="text-lg text-muted-foreground mb-8">
                  <T id="home.services.note">Click below to view each engagement offering:</T>
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a href="/services#engagement-timeline">
                    <Button size="lg" variant="default">
                      <T id="home.services.sprint">90-Day Stabilization Sprint</T>
                    </Button>
                  </a>
                  <a href="/services#engagement-timeline">
                    <Button size="lg" variant="default">
                      <T id="home.services.retainer">Annual Retainer for Executive Stability Advisory</T>
                    </Button>
                  </a>
                </div>
              </div>
            </FadeIn>
          </Section>
        </Block>

        <Block id="logos" name="Client logos">
          <Section className="bg-card">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                  <T id="home.logos.title">Trusted by Leading Organizations</T>
                </h2>
              </div>
              <LogoWall />
            </FadeIn>
          </Section>
        </Block>

        <Block id="why" name="Experience">
          <Section className="bg-background">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4"><T id="home.why.title">Experience You Can Rely On</T></h2>
              </div>
            </FadeIn>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 mb-16">
              <Items id="home.why.list" items={whyAmj}>
                {(item, key, index) => (
                  <FadeIn delay={index * 100}>
                    <div className="text-center">
                      <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-primary/10 mb-4">
                        <EditableIcon id={`${key}.icon`} icon={item.icon} className="h-8 w-8 text-primary" />
                      </div>
                      <h3 className="text-lg font-semibold text-foreground mb-2"><T id={`${key}.title`}>{item.title}</T></h3>
                      <p className="text-sm text-muted-foreground leading-relaxed"><T id={`${key}.text`}>{item.description}</T></p>
                    </div>
                  </FadeIn>
                )}
              </Items>
            </div>

            <FadeIn delay={200}>
              <div className="flex flex-col md:flex-row items-center gap-8 md:gap-12 max-w-4xl mx-auto">
                <div className="flex-1 order-2 md:order-1">
                  <p className="text-lg text-muted-foreground leading-relaxed">
                    <T id="home.why.note">I'm a proud mom to two military kids. My career has been shaped by service, accountability, and resilience. Leadership clarity, calm under pressure and a strong work ethic are not concepts to me, they are the foundation on which I have built AMJ Solutions Group.</T>
                  </p>
                </div>
                <div className="flex-shrink-0 order-1 md:order-2">
                  <Photo
                    id="home.why.photo"
                    src={anaPhoto}
                    alt="Ana Nelson"
                    loading="lazy"
                    className="w-32 h-32 sm:w-48 sm:h-48 object-cover object-top rounded-full border-4 border-primary/20 shadow-lg"
                  />
                </div>
              </div>
            </FadeIn>
          </Section>
        </Block>

        <Block id="engagement" name="Engagement">
          <Section className="bg-card">
            <div className="max-w-4xl mx-auto">
              <FadeIn>
                <div className="text-center mb-12">
                  <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                    <T id="home.engagement.title">Executive Stability Advisory Engagement</T>
                  </h2>
                  <p className="text-lg text-muted-foreground">
                    <T id="home.engagement.text">Aligning leadership, risk, operations, and technology governance to maintain stability and control during disruption, change, and ongoing operational demands.</T>
                  </p>
                </div>
              </FadeIn>

              <FadeIn delay={200}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                  <Items id="home.engagement.list" items={[
                    { id: 'term', icon: Calendar, text: '90-day advisory engagement or ongoing executive retainer support' },
                    { id: 'oversight', icon: Shield, text: 'Executive-level oversight across enterprise risk, technology, and operations' },
                    { id: 'embedded', icon: Target, text: 'Embedded alongside leadership where decisions are made—without disrupting ongoing work' },
                    { id: 'continuous', icon: Zap, text: 'Continuous alignment, escalation support, and decision guidance during disruption and steady-state operations' },
                  ]}>
                    {(item, key) => (
                    <div className="flex gap-4 items-start">
                      <div className="flex-shrink-0">
                        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-primary/10">
                          <EditableIcon id={`${key}.icon`} icon={item.icon} className="h-6 w-6 text-primary" />
                        </div>
                      </div>
                      <p className="text-foreground leading-relaxed pt-3"><T id={`${key}.text`}>{item.text}</T></p>
                    </div>
                    )}
                  </Items>
                </div>
              </FadeIn>

              <div className="text-center">
                <Link href="/contact">
                  <Button size="lg" data-testid="button-strategy-call">
                    <T id="home.engagement.button">Let's Talk</T>
                  </Button>
                </Link>
              </div>
            </div>
          </Section>
        </Block>

        <Block id="testimonials" name="Testimonials">
          <Section className="bg-background">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                <T id="home.testimonials.title">Real Results. Real Impact.</T>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <Testimonials fade />
            </div>
          </Section>
        </Block>

        <Block id="closing" name="Closing">
          <Section className="bg-primary text-primary-foreground text-center">
            <FadeIn>
              <div className="max-w-3xl mx-auto">
                <h2 className="text-3xl sm:text-4xl font-semibold mb-4">
                  <T id="home.closing.title">Ready to Maintain Stability and Control?</T>
                </h2>
                <p className="text-lg mb-8 opacity-90">
                  <T id="home.closing.text">Engage executive advisory support to align leadership, risk, operations, and technology governance during disruption, change, or ongoing operational demands.</T>
                </p>
                <Link href="/contact">
                  <Button
                    variant="secondary"
                    size="lg"
                    className="cta-button-secondary"
                    data-testid="button-contact-cta"
                  >
                    <T id="home.closing.button">Let's Talk</T>
                  </Button>
                </Link>
              </div>
            </FadeIn>
          </Section>
        </Block>
      </Sections>
    </div>
  );
}
