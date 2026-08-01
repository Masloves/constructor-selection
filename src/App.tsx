import { useState } from "react";
import { cities, type City } from "./data/cities";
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
        value={selectedCity}
        onChange={setSelectedCity}
      />
    </ConstructorSelection>
  );
}

export default App
