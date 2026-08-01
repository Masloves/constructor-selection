import type { ReactNode } from "react";
import { useState } from "react";
import styles from './ConstructorSelection.module.css';
import MapMarkerIcon from '../../assets/mapMarker.svg?react'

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
    <div className={styles.card}>
      <div className={styles.header}>
        <div className={styles.icon}>
          <MapMarkerIcon />
        </div>

        <div className={styles.info}>
          <h2 className={styles.title}>{title}</h2>

          <p className={styles.description}>
            {value ?? description}
          </p>
        </div>
      </div>

      <button
        className={styles.trigger}
        type="button"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span>
          {isOpen ? "Свернуть" : "Добавить +"}
        </span>
      </button>

      {isOpen && (
        <div className={styles.content}>
          {children}
        </div>
      )}
    </div>
  );
}
