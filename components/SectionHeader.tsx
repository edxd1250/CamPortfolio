type SectionHeaderProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="mb-6 max-w-2xl md:mb-8">
      {eyebrow && (
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-accent md:text-sm">
          {eyebrow}
        </p>
      )}
      <h2 className="mt-3 text-2xl font-semibold text-navy sm:text-3xl md:text-4xl">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-sm text-graytext sm:text-base md:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
