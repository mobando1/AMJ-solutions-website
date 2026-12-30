import { Card } from '@/components/ui/card';
import { Items, Photo } from '@/lib/content';
import { logos, LOGOS_ID } from '@/lib/logos';

interface LogoWallProps {
  className?: string;
}

export default function LogoWall({ className = '' }: LogoWallProps) {
  return (
    <div className={`grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 ${className}`}>
      <Items id={LOGOS_ID} items={logos}>
        {(client, key) => (
          <Card
            className="flex items-center justify-center p-8 transition-all duration-200 hover-elevate"
            data-testid={`logo-${client.name.toLowerCase().replace(/\s+/g, '-')}`}
          >
            <div className="flex items-center justify-center h-16 w-full">
              <Photo
                id={`${key}.photo`}
                src={client.logo}
                alt={client.alt}
                loading="lazy"
                className="max-h-16 max-w-full object-contain"
              />
            </div>
          </Card>
        )}
      </Items>
    </div>
  );
}
