import { Link } from 'wouter';
import { Linkedin, Mail, Phone, MapPin } from 'lucide-react';
import { Setting, T, useContactLinks } from '@/lib/content';

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const links = useContactLinks();

  const navigation = {
    company: [
      { name: 'About', href: '/about' },
      { name: 'Services', href: '/services' },
      { name: 'Clients', href: '/clients' },
      { name: 'Contact', href: '/contact' },
    ],
    legal: [
      { name: 'Privacy Policy', href: '/privacy' },
      { name: 'Terms of Service', href: '/terms' },
    ],
  };

  return (
    <footer className="bg-card border-t border-card-border">
      <div className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 lg:gap-12">
          <div className="space-y-4">
            <h3 className="text-lg font-semibold text-foreground"><T id="footer.name">AMJ Solutions Group, LLC.</T></h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              <T id="footer.text">Aligning leadership and operations during risk, change, and uncertainty to protect what you've built and strengthen execution.</T>
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Company</h3>
            <ul className="space-y-1">
              {navigation.company.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} data-testid={`link-footer-${item.name.toLowerCase().replace(' ', '-')}`}>
                    <span className="inline-block py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Contact</h3>
            <ul className="space-y-3">
              <li>
                <a href={links.email} className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-email">
                  <Mail className="h-4 w-4 flex-shrink-0" />
                  <Setting name="site.email" />
                </a>
              </li>
              <li>
                <a href={links.phone} className="flex items-center gap-2 py-2 text-sm text-muted-foreground hover:text-primary transition-colors" data-testid="link-phone">
                  <Phone className="h-4 w-4 flex-shrink-0" />
                  <Setting name="site.phone" />
                </a>
              </li>
              <li className="flex items-center gap-2 py-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4 flex-shrink-0" />
                <span><Setting name="site.location" /></span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-foreground mb-4">Legal</h3>
            <ul className="space-y-1">
              {navigation.legal.map((item) => (
                <li key={item.name}>
                  <Link href={item.href} data-testid={`link-footer-${item.name.toLowerCase().replace(' ', '-')}`}>
                    <span className="inline-block py-2 text-sm text-muted-foreground hover:text-primary transition-colors">
                      {item.name}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <a
                href={links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-5 w-5" />
                <span><Setting name="site.linkedin">LinkedIn</Setting></span>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-sm text-muted-foreground">
              © {currentYear} <T id="footer.rights">AMJ Solutions Group. All rights reserved.</T>
            </p>
            <p className="text-xs text-muted-foreground text-center sm:text-right">
              <T id="footer.note">All client engagements conducted under strict confidentiality.</T>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
