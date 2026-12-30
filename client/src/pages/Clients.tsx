import PageMeta from '@/components/PageMeta';
import Section from '@/components/Section';
import LogoWall from '@/components/LogoWall';
import Testimonials from '@/components/Testimonials';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ArrowRight } from 'lucide-react';
import { Block, Items, Sections, T } from '@/lib/content';

export default function Clients() {
  const caseStudies = [
    {
      id: 'leadership',
      title: 'Leadership Alignment & Executive Advisory',
      subtitle: 'Aligned to: Executive Leadership Transition',
      challenge: 'A CEO transition during a period of organizational uncertainty created misalignment across leadership, inconsistent communication, and risk to operational continuity.',
      approach: 'Aligned leadership priorities, clarified decision pathways, and established structured communication across internal and external stakeholders to maintain consistency and control.',
      result: 'Transition executed smoothly with sustained employee confidence, stable operations, and consistent external perception—avoiding disruption during a critical leadership moment.',
    },
    {
      id: 'resilience',
      title: 'Risk & Operational Resilience',
      subtitle: 'Aligned to: Crisis Response & Leadership Stabilization | Financial Services',
      challenge: 'A major data security incident created immediate risk to customer trust, regulatory compliance, and executive decision-making under pressure.',
      approach: 'Centralized leadership response, established clear decision frameworks, and aligned communication across stakeholders to stabilize operations and maintain control.',
      result: 'Incident contained without long-term reputational impact. Customer confidence recovered to pre-incident levels within one quarter.',
    },
    {
      id: 'communications',
      title: 'Strategic Communications & Stakeholder Alignment',
      subtitle: 'Aligned to: Reputation Stabilization | Healthcare System',
      challenge: 'Negative media coverage and quality-of-care concerns led to fragmented messaging, declining stakeholder trust, and increased external scrutiny.',
      approach: 'Aligned leadership messaging, established communication discipline, and coordinated stakeholder engagement to restore clarity and consistency.',
      result: 'Media sentiment improved significantly, stakeholder confidence increased, and the organization regained a stable external position.',
    },
    {
      id: 'technology',
      title: 'Technology Risk, AI Governance & Leadership Alignment',
      subtitle: 'Aligned to: Technology Governance & Risk Alignment | Enterprise Environment',
      challenge: 'A critical technology initiative introduced regulatory exposure, unclear governance, and misalignment between leadership and technical teams—creating risk to execution and oversight.',
      approach: 'Established governance structure, clarified roles and decision authority, and aligned leadership, risk, and technology teams to ensure disciplined oversight and execution.',
      result: 'Improved alignment across leadership and technical stakeholders, reduced risk exposure, and restored confidence—allowing the initiative to move forward with control.',
    },
    {
      id: 'programs',
      title: 'Program & Execution Stabilization',
      subtitle: 'Aligned to: Program Recovery & Execution Realignment | Enterprise Program',
      challenge: 'A large-scale initiative stalled due to unclear governance, fragmented communication, and lack of accountability across teams.',
      approach: 'Led a program reset—clarifying roles, establishing reporting cadence, and aligning leadership, operations, and execution priorities.',
      result: 'Momentum restored, accountability strengthened, and the program met revised milestones with renewed executive confidence.',
    },
  ];

  return (
    <div>
      <PageMeta title="Clients & Case Studies" description="Trusted by leading organizations in financial services, technology, healthcare, energy, insurance and education." />
      <Sections id="clients.sections">
        <Block id="intro" name="Introduction">
          <Section className="bg-card">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl sm:text-5xl font-semibold text-foreground mb-6">
                <T id="clients.title">Trusted by Leading Organizations</T>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                <T id="clients.text">In financial services, technology, healthcare, energy, insurance and education.</T>
              </p>
            </div>
          </Section>
        </Block>

        <Block id="logos" name="Client logos">
          <Section className="bg-background">
            <LogoWall />
          </Section>
        </Block>

        <Block id="cases" name="Case Studies">
          <Section className="bg-card">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                <T id="clients.cases.title">Case Studies</T>
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                <T id="clients.cases.text">Real challenges, strategic approaches, measurable results</T>
              </p>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              <Items id="clients.cases.list" items={caseStudies}>
                {(study, key) => (
                <Card className="hover-elevate transition-all duration-200">
                  <CardHeader>
                    <CardTitle className="text-xl"><T id={`${key}.title`}>{study.title}</T></CardTitle>
                    <p className="text-sm text-primary font-medium"><T id={`${key}.subtitle`}>{study.subtitle}</T></p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-primary">Challenge</span>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        <T id={`${key}.challenge`}>{study.challenge}</T>
                      </p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-primary">Approach</span>
                        <ArrowRight className="h-3 w-3 text-primary" />
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed"><T id={`${key}.approach`}>{study.approach}</T></p>
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-foreground mb-2 flex items-center gap-2">
                        <span className="text-primary">Result</span>
                      </h3>
                      <p className="text-sm text-muted-foreground leading-relaxed"><T id={`${key}.result`}>{study.result}</T></p>
                    </div>
                  </CardContent>
                </Card>
                )}
              </Items>
            </div>
          </Section>
        </Block>

        <Block id="testimonials" name="Testimonials">
          <Section className="bg-background">
            <div className="text-center mb-12">
              <h2 className="text-3xl sm:text-4xl font-semibold text-foreground mb-4">
                <T id="clients.testimonials.title">What Clients Say</T>
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto">
              <Testimonials />
            </div>
          </Section>
        </Block>
      </Sections>
    </div>
  );
}
