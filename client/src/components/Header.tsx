import { useState } from 'react';
import { Link, useLocation } from 'wouter';
import { Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { T } from '@/lib/content';
import butterflyLogo from '@assets/ChatGPT Image Oct 22 2025 from Crear Prompt_1761182134105.webp';

export default function Header() {
  const [location] = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navigation = [
    { name: 'Home', href: '/' },
    { name: 'About', href: '/about' },
    { name: 'Services', href: '/services' },
    { name: 'Clients', href: '/clients' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background border-b border-border">
      <nav className="mx-auto max-w-screen-xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Link href="/" data-testid="link-home" className="flex items-center gap-3">
              <img src={butterflyLogo} alt="AMJ Butterfly Logo" className="h-12 w-12 object-contain" />
              <span className="text-base sm:text-xl font-semibold text-foreground">AMJ Solutions Group</span>
            </Link>
          </div>

          <div className="hidden md:flex md:items-center md:space-x-8">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                data-testid={`link-${item.name.toLowerCase()}`}
              >
                <span
                  className={`text-sm font-medium transition-colors hover:text-primary ${
                    location === item.href ? 'text-primary' : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </span>
              </Link>
            ))}
            <Link href="/contact">
              <Button size="sm" className="nav-cta-glow" data-testid="button-consultation">
                <T id="header.button">Book Consultation</T>
              </Button>
            </Link>
          </div>

          <div className="md:hidden">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden border-t border-border py-4 space-y-2">
            {navigation.map((item) => (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                data-testid={`link-mobile-${item.name.toLowerCase()}`}
              >
                <div
                  className={`block px-4 py-2 text-base font-medium rounded-md hover-elevate ${
                    location === item.href
                      ? 'text-primary bg-primary/5'
                      : 'text-muted-foreground'
                  }`}
                >
                  {item.name}
                </div>
              </Link>
            ))}
            <div className="px-4 pt-2">
              <Link href="/contact">
                <Button className="w-full nav-cta-glow" size="sm" data-testid="button-mobile-consultation">
                  <T id="header.button">Book Consultation</T>
                </Button>
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
