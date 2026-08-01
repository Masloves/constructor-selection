import { useState } from "react";
import { cities } from "./data/cities";
import { countries } from "./data/countries";
import type { City } from "./types/city";
import type { Country } from "./types/country";
import { ConstructorSelection } from "./components/ConstructorSelection";
import { CitySelector } from "./components/CitySelector";
import { CountrySelector } from "./components/CountrySelector";
import MapMarkerIcon from './assets/mapMarker.svg?react';

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isOpen, setIsOpen] = useState(false);

  // Определяем значение для отображения: страна > город
  const displayValue = selectedCountry?.name ?? selectedCity?.name;

  return (
    <ConstructorSelection
      icon={<MapMarkerIcon />}
      title="Откуда едем?"
      description={`Например "Москва"`}
      value={displayValue}
      isOpen={isOpen}
      onToggle={() => setIsOpen(prev => !prev)}
    >
      <CitySelector
        cities={cities}
        onSelect={(city) => {
          setSelectedCity(city);
          setSelectedCountry(null); // Сбрасываем страну при выборе города
          setIsOpen(false);
        }}
      />

      <CountrySelector
        countries={countries}
        onSelect={(country) => {
          setSelectedCountry(country);
          setSelectedCity(null); // Сбрасываем город при выборе страны
          setIsOpen(false);
        }}
      />
    </ConstructorSelection>
  );
}

export default App;
