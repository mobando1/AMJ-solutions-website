import { useContent, useItems } from '@/lib/content';
import { logos, LOGOS_ID } from '@/lib/logos';

export default function LogoMarquee() {
  const { content, ui } = useContent();
  const clients = useItems(LOGOS_ID, logos).map(({ entry, item }) => {
    const photo = `${LOGOS_ID}.${entry.id}.photo`;
    return { src: content.image[photo] ?? item.logo, alt: content.text[`${photo}.alt`] ?? `${item.name} logo` };
  });

  return (
    <div className="relative w-full overflow-hidden bg-muted/30 py-8 border-y border-border">
      <div className="flex items-center gap-8 animate-marquee">
        {[...clients, ...clients, ...clients, ...clients].map((client, index) => (
          <div
            key={index}
            className="flex items-center justify-center opacity-80 hover:opacity-100 transition-all duration-300 flex-shrink-0"
          >
            <img
              src={client.src}
              alt={client.alt}
              loading="lazy"
              className="h-8 w-auto object-contain"
            />
          </div>
        ))}
      </div>
      {ui && <ui.LogoStripNote />}
    </div>
  );
}
