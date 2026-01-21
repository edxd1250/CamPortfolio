import type { ReactNode } from "react";

type CardProps = {
  title: string;
  description?: string;
  children?: ReactNode;
};

export default function Card({ title, description, children }: CardProps) {
  return (
    <div className="rounded-xl bg-white p-5 shadow-soft md:p-6">
      <h3 className="text-xl font-semibold text-navy">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-graytext">{description}</p>
      )}
      {children && <div className="mt-4 space-y-2 text-sm">{children}</div>}
    </div>
  );
}
