import type { City } from "../../types/city";
import styles from "./CitySelector.module.css";
import clsx from "clsx";

interface CitySelectorProps {
  cities: City[];
  onSelect: (city: City) => void;
}

export function CitySelector({
  cities,
  onSelect,
}: CitySelectorProps) {
  // Сортируем города по алфавиту
  const sortedCities = [...cities].sort((a, b) =>
    a.name.localeCompare(b.name)
  );

  // Часто нажимаемые - только Москва и Санкт-Петербург
  const frequentCityNames = ["Москва", "Санкт-Петербург"];
  const frequentCities = sortedCities.filter(city =>
    frequentCityNames.includes(city.name)
  );

  // Остальные города (без Москвы и Санкт-Петербурга)
  const restCities = sortedCities.filter(city =>
    !frequentCityNames.includes(city.name)
  );

  // Разбиваем остальные города по 3 колонкам
  const columns: City[][] = [[], [], []];

  restCities.forEach((city, index) => {
    const columnIndex = index % 3;
    columns[columnIndex].push(city);
  });

  // Разбиваем частые города по колонкам (Москва - 1-я, Питер - 2-я)
  const frequentColumns: City[][] = [[], [], []];
  frequentCities.forEach((city, index) => {
    frequentColumns[index].push(city);
  });

  // Если нет результатов поиска
  if (sortedCities.length === 0) {
    return (
      <div className={styles.container}>
        <div className={styles.emptyState}>
          Ничего не найдено
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      {/* Секция 1: Заголовок */}
      <div className={styles.title}>Города России</div>

      {/* Секция 2: Часто нажимаемые в 3 колонки */}
      {frequentCities.length > 0 && (
        <div className={clsx(styles.columnsWrapper, styles.frequentColumns)}>
          {frequentColumns.map((columnCities, colIndex) => (
            <div key={colIndex} className={styles.column}>
              <ul className={styles.list}>
                {columnCities.map((city) => (
                  <li key={city.id} className={styles.listItem}>
                    <button
                      type="button"
                      onClick={() => onSelect(city)}
                      className={clsx(styles.button, styles.frequentButton)}
                    >
                      {city.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}

      {/* Разделитель между секциями */}
      {frequentCities.length > 0 && restCities.length > 0 && (
        <div className={styles.divider} />
      )}

      {/* Секция 3: Остальные города в 3 колонки */}
      {restCities.length > 0 && (
        <div className={styles.columnsWrapper}>
          {columns.map((columnCities, colIndex) => (
            <div key={colIndex} className={styles.column}>
              <ul className={styles.list}>
                {columnCities.map((city) => (
                  <li key={city.id} className={styles.listItem}>
                    <button
                      type="button"
                      onClick={() => onSelect(city)}
                      className={styles.button}
                    >
                      {city.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
