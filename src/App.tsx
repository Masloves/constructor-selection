import { useState } from "react";
import { cities, type City } from "./data/cities";
import { ConstructorSelection } from "./components/ConstructorSelection";

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  return (
    <ConstructorSelection
      title="Откуда едем?"
      description={`Например "Москва"`}
      value={selectedCity?.name}
    >
      <ul>
        {cities.map((city) => (
          <li key={city.id}>
            <button onClick={() => setSelectedCity(city)}>
              {city.name}
            </button>
          </li>
        ))}
      </ul>
    </ConstructorSelection>
  );
}

export default App
