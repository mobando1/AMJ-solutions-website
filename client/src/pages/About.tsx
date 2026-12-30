import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import FadeIn from '@/components/FadeIn';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle2 } from 'lucide-react';
import { Block, Items, Photo, Sections, T } from '@/lib/content';
import headshotImage from '@assets/Profile Pic from Mateo\'s Team_1761590706734.webp';
import butterflyImage from '@assets/ChatGPT Image Oct 22 2025 from Crear Prompt_1761182134105.webp';

export default function About() {
  const methodology = [
    {
      id: 'assess',
      title: 'Assess & Stabilize',
      description: 'Rapidly assess the situation, risks, leadership dynamics, and decision constraints. Immediate priorities are clarified, and structure is established to restore control and early stability.',
    },
    {
      id: 'align',
      title: 'Align Leadership Direction',
      description: 'Establish clear decision pathways, leadership alignment, and consistent communication, reducing friction and ensuring leaders operate with shared direction and control.',
    },
    {
      id: 'guide',
      title: 'Guide Execution',
      description: 'Translate leadership direction into disciplined action; ensuring communication, risk management, and execution remain aligned and moving together.',
    },
    {
      id: 'prepare',
      title: 'Prepare Leadership',
      description: 'Strengthen executive readiness through scenario planning, structured decision support, and leadership guidance across risk, technology, and AI-driven environments.',
    },
    {
      id: 'reinforce',
      title: 'Reinforce & Prepare Forward',
      description: 'Confirm stability, reinforce operational discipline, and position leadership to move forward with clarity, alignment, and confidence.',
    },
  ];

  const strengths = [
    { id: 'industry', text: 'Fortune 500 and Regulated Industry Experience' },
    { id: 'crisis', text: 'Executive Crisis and Risk Leadership' },
    { id: 'communication', text: 'Executive Communication, Media Readiness and Stakeholder Alignment' },
  ];

  return (
    <div>
      <PageMeta title="About Ana Nelson" description="Executive Advisor & Fractional COO — aligning leadership, communication, risk, technology, and AI governance to maintain stability." />
      <Sections id="about.sections">
        <Block id="intro" name="Introduction">
          <section className="bg-card pt-6 pb-4 sm:pt-8 sm:pb-4">
            <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
              <FadeIn>
                <div className="text-center">
                  <h1 className="text-2xl sm:text-4xl font-semibold text-foreground mb-2">
                    <T id="about.title">About Ana Nelson</T>
                  </h1>
                  <p className="text-lg text-primary font-medium mb-2">
                    <T id="about.role">Executive Advisor & Fractional COO</T>
                  </p>
                  <p className="text-base text-muted-foreground max-w-2xl mx-auto">
                    <T id="about.summary">Aligning leadership, communication, risk, technology, and AI governance to maintain stability and move forward with clarity</T>
                  </p>
                </div>
              </FadeIn>
            </div>
          </section>
        </Block>

        <Block id="counsel" name="Profile">
          <Section className="bg-background pt-4 pb-6 sm:pt-4 sm:pb-8">
            <FadeIn>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                <div>
                  <Photo
                    id="about.photo"
                    src={headshotImage}
                    alt="Ana Nelson, Founder of AMJ Solutions Group"
                    loading="lazy"
                    className="rounded-lg shadow-lg w-full max-w-md mx-auto"
                    data-testid="img-ana-nelson"
                  />
                </div>
                <div className="space-y-4">
                  <h2 className="text-3xl font-semibold text-foreground">
                    <T id="about.counsel.title">Trusted Executive Counsel</T>
                  </h2>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    <T id="about.counsel.text1">
                    Ana Nelson brings more than 25 years of experience advising C-suite leaders across energy, financial services, education, government, and defense-adjacent environments, where decisions carry consequence and execution must hold under pressure. She has led mission-critical initiatives, stabilized complex programs, and supported executives through crisis, transformation, and operational strain, including aligning leadership and governance across enterprise technology, data, and AI-driven environments.
                  </T>
                  </p>
                  <p className="text-base text-muted-foreground leading-relaxed">
                    <T id="about.counsel.text2">
                    Respected for her execution rigor, sound judgment, and clear, candid counsel, Ana brings the structure and perspective leaders rely on to maintain alignment and make decisions that hold under pressure. Her approach is grounded in resilience and discipline; informing how she helps organizations move forward with clarity and confidence when it matters most.
                  </T>
                  </p>
                  <div className="space-y-3 pt-4">
                    <Items id="about.strengths" items={strengths} layout="stack">
                      {(item, key) => (
                        <div className="flex items-start gap-3">
                          <CheckCircle2 className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                          <p className="text-sm text-muted-foreground"><T id={`${key}.text`}>{item.text}</T></p>
                        </div>
                      )}
                    </Items>
                  </div>
                </div>
              </div>
            </FadeIn>
          </Section>
        </Block>

        <Block id="method" name="How We Work">
          <Section className="bg-card py-6 sm:py-8">
            <FadeIn>
              <div className="text-center mb-12">
                <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                  <T id="about.method.title">How We Work</T>
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                  <T id="about.method.text">This is how we bring structure and alignment to leadership in practice</T>
                </p>
              </div>
            </FadeIn>

            <div className="max-w-4xl mx-auto">
              <div className="relative">
                <div className="hidden md:block absolute left-8 top-8 bottom-8 w-0.5 bg-gradient-to-b from-primary via-primary/50 to-primary/20" />

                <div className="space-y-8">
                  <Items id="about.method.list" items={methodology} layout="stack">
                    {(item, key, index) => (
                    <FadeIn delay={index * 100}>
                      <div className="relative flex gap-6">
                        <div className="flex-shrink-0 relative z-10">
                          <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-primary text-primary-foreground font-bold text-lg sm:text-xl flex items-center justify-center shadow-lg">
                            {index + 1}
                          </div>
                        </div>

                        <Card className="flex-1 hover-elevate transition-all duration-200">
                          <CardContent className="p-6">
                            <h3 className="text-xl font-semibold text-foreground mb-2"><T id={`${key}.title`}>{item.title}</T></h3>
                            <p className="text-muted-foreground leading-relaxed"><T id={`${key}.text`}>{item.description}</T></p>
                          </CardContent>
                        </Card>
                      </div>
                    </FadeIn>
                    )}
                  </Items>
                </div>
              </div>
            </div>
          </Section>
        </Block>

        <Block id="butterfly" name="Butterfly">
          <Section className="bg-background py-6 sm:py-8">
            <FadeIn>
              <div className="max-w-3xl mx-auto text-center">
                <div className="inline-block mb-4">
                  <Photo
                    id="about.butterfly.photo"
                    src={butterflyImage}
                    alt="Transformation symbol"
                    loading="lazy"
                    className="h-16 w-16 sm:h-24 sm:w-24 opacity-80"
                    data-testid="img-butterfly"
                  />
                </div>
                <h2 className="text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                  <T id="about.butterfly.title">Transformation Through Communication</T>
                </h2>
                <p className="text-base text-muted-foreground leading-relaxed">
                  <T id="about.butterfly.text">
                    Just as a butterfly emerges transformed, we help organizations navigate change and
                  crisis to emerge stronger, more resilient, and better positioned for the future. Our
                  approach focuses on authentic transformation—not just managing the moment, but building
                  lasting capabilities that serve you well beyond the immediate challenge.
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
