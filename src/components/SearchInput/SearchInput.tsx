import styles from "./SearchInput.module.css";
import SearchIcon from "../../assets/searchIcon.svg?react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  value,
  onChange,
  placeholder = "Поиск...",
}: SearchInputProps) {
  return (
    <div className={styles.searchWrapper}>
      <input
        type="text"
        className={styles.searchInput}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      />
      <div className={styles.searchIcon}>
        <SearchIcon />
      </div>
    </div>
  );
}
