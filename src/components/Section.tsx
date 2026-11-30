interface SectionProps {
  title: string;
  children: React.ReactNode;
}

const slugify = (s: string) =>
  s.toLowerCase().replace(/&/g, "and").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export default function Section({ title, children }: SectionProps) {
  const id = slugify(title);
  return (
    <section aria-labelledby={id} className="mt-20 scroll-mt-12">
      <div className="flex items-center gap-4 mb-10 max-w-4xl mx-auto">
        <span className="h-px flex-1 bg-gradient-to-r from-transparent to-white/10" />
        <h2 id={id} className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          {title}
        </h2>
        <span className="h-px flex-1 bg-gradient-to-l from-transparent to-white/10" />
      </div>
      {children}
    </section>
  );
}
