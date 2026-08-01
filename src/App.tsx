import { useState, useMemo } from "react";
import { cities } from "./data/cities";
import { countries } from "./data/countries";
import type { City } from "./types/city";
import type { Country } from "./types/country";
import { ConstructorSelection } from "./components/ConstructorSelection";
import { CitySelector } from "./components/CitySelector";
import { CountrySelector } from "./components/CountrySelector";
import { SearchInput } from "./components/SearchInput";
import MapMarkerIcon from './assets/mapMarker.svg?react';

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);
  const [selectedCountry, setSelectedCountry] = useState<Country | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Фильтруем города по поисковому запросу
  const filteredCities = useMemo(() => {
    if (!searchQuery.trim()) return cities;
    const query = searchQuery.toLowerCase().trim();
    return cities.filter(city =>
      city.name.toLowerCase().includes(query)
    );
  }, [cities, searchQuery]);

  // Фильтруем страны по поисковому запросу
  const filteredCountries = useMemo(() => {
    if (!searchQuery.trim()) return countries;
    const query = searchQuery.toLowerCase().trim();
    return countries.filter(country =>
      country.name.toLowerCase().includes(query)
    );
  }, [countries, searchQuery]);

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
      <SearchInput
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Начните вводить название, а мы подскажем"
      />

      <CitySelector
        cities={filteredCities}
        onSelect={(city) => {
          setSelectedCity(city);
          setSelectedCountry(null);
          setIsOpen(false);
          setSearchQuery("");
        }}
      />

      <CountrySelector
        countries={filteredCountries}
        onSelect={(country) => {
          setSelectedCountry(country);
          setSelectedCity(null);
          setIsOpen(false);
          setSearchQuery("");
        }}
      />
    </ConstructorSelection>
  );
}

export default App;
