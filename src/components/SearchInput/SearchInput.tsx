import styles from "./SearchInput.module.css";
import SearchIcon from "../../assets/icons/SearchIcon.svg?react";

interface SearchInputProps {
  id?: string;
  name?: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export function SearchInput({
  id,
  name,
  value,
  onChange,
  placeholder = "Поиск...",
}: SearchInputProps) {
  return (
    <div className={styles.searchWrapper}>
      <label
        htmlFor={id}
        className={styles.visuallyHidden}
      >
        Поиск города
      </label>
      
      <input
        id={id}
        name={name}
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
