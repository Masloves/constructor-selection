import { useState } from "react";
import { cities, type City } from "./data/cities";

function App() {
  const [selectedCity, setSelectedCity] = useState<City | null>(null);

  return (
    <>
      <h1>Выберите город</h1>

      <ul>
        {cities.map((city) => (
          <li key={city.id}>
            <button onClick={() => setSelectedCity(city)}>
              {city.name}
            </button>
          </li>
        ))}
      </ul>

      {selectedCity && <p>{selectedCity.name}</p>}
    </>
  );
}

export default App
