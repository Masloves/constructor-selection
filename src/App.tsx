import { useState } from "react";
import { cities } from "./data/cities";
import type { City } from "./types/city"
import { ConstructorSelection } from "./components/ConstructorSelection";
import { CitySelector } from "./components/CitySelector";

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  return (
    <ConstructorSelection
      title="Откуда едем?"
      description={`Например "Москва"`}
      value={selectedCity?.name}
    >
      <CitySelector
        cities={cities}
        onChange={setSelectedCity}
      />
    </ConstructorSelection>
  );
}

export default App
