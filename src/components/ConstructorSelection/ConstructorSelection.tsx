import type { ReactNode } from "react";
import { useState } from "react";

interface ConstructorSelectionProps {
  title: string;
  description: string;
  value?: string;
  children: ReactNode;
}

export function ConstructorSelection({
  title,
  description,
  value,
  children,
}: ConstructorSelectionProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div>
      <h2>{title}</h2>
      <p>{value || description}</p>

      <button onClick={() => setIsOpen(!isOpen)}>
        {isOpen ? "Свернуть" : "Добавить +"}
      </button>

      {isOpen && children}
    </div>
  );
}
