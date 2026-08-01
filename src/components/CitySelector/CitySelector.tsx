import type { City } from "../../data/cities";

interface CitySelectorProps {
  cities: City[];
  onChange: (city: City) => void;
}

export function CitySelector({
  cities,
  onChange,
}: CitySelectorProps) {
  return (
    <ul>
      {cities.map((city) => (
        <li key={city.id}>
          <button
            type="button"
            onClick={() => onChange(city)}
          >
            {city.name}
          </button>
        </li>
      ))}
    </ul>
  );
}
