import type { ReactNode } from "react";
import styles from './ConstructorSelection.module.css';
import clsx from "clsx";
import PlusIcon from '../../assets/icons/PlusIcon.svg?react';
import CheckmarkIcon from '../../assets/icons/CheckmarkIcon.svg?react';
import ArrowUpIcon from '../../assets/icons/ArrowUpIcon.svg?react'
interface ConstructorSelectionProps {
  icon: ReactNode;
  title: string;
  description: string;
  value?: string;
  isOpen: boolean;
  onToggle: () => void;
  children: ReactNode;
}

export function ConstructorSelection({
  icon,
  title,
  description,
  value,
  isOpen,
  onToggle,
  children,
}: ConstructorSelectionProps) {

  const status = isOpen
    ? {
        text: "Свернуть",
        icon: <ArrowUpIcon />,
        color: "#0E68D4",
      }
    : value
      ? {
          text: "Готово",
          icon: <CheckmarkIcon />,
          color: "#3CB371",
        }
      : {
          text: "Добавить",
          icon: <PlusIcon />,
          color: undefined,
        };

  const cardColor = status.color;
  const shouldColorTitle = isOpen;

  const hexToRgba = (hex: string, alpha: number) => {
    const r = parseInt(hex.slice(1, 3), 16);
    const g = parseInt(hex.slice(3, 5), 16);
    const b = parseInt(hex.slice(5, 7), 16);
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  };

  const iconBgColor = cardColor ? hexToRgba(cardColor, 0.1) : undefined;

  return (
    <div
      className={clsx(styles.card, {
        [styles.cardOpen]: isOpen,
        [styles.cardWithColor]: cardColor,
      })}
      style={cardColor ? { borderColor: cardColor } : undefined}
      onClick={onToggle}
    >
      <div className={styles.header}>
        <div className={styles.main}>
          <div
            className={styles.iconWrapper}
            style={iconBgColor ? { backgroundColor: iconBgColor } : undefined}
          >
            <div
              className={styles.icon}
              style={cardColor ? { color: cardColor } : undefined}
            >
              {icon}
            </div>
          </div>

          <div className={styles.info}>
            <h2
              className={styles.title}
              style={shouldColorTitle && cardColor ? { color: cardColor } : undefined}
            >
              {title}
            </h2>

            <p className={styles.description}>
              {value ?? description}
            </p>
          </div>
        </div>

        <div
          className={styles.status}
          style={cardColor ? { color: cardColor } : undefined}
        >
          <span>{status.text}</span>
          <span>{status.icon}</span>
        </div>
      </div>

      {isOpen && (
        <div className={styles.content} onClick={(e) => e.stopPropagation()}>
          {children}
        </div>
      )}
    </div>
  );
}
