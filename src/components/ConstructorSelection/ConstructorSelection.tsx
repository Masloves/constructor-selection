import type { ReactNode } from "react";

interface ConstructorSelectionProps {
  title: string;
  description: string;
  children: ReactNode;
}

export function ConstructorSelection({
  title,
  description,
  children,
}: ConstructorSelectionProps) {
  return (
    <div>
      <h2>{title}</h2>
      <p>{description}</p>

      <div>{children}</div>
    </div>
  );
}
