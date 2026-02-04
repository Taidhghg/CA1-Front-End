import { useEffect, useState } from 'react';
import axios from 'axios';
import CountryCard from '../components/CountryCard';

export default function Home() {
  const [countriesList, setCountriesList] = useState([]);

  // 🟢 Fetch countries (once)
  useEffect(() => {
    axios
      .get('https://restcountries.com/v3.1/all?fields=name,flags,capital,cca3,region')
      .then((response) => {
        setCountriesList(response.data || []);
      })
      .catch((error) => console.error(error));
  }, []);

  // 🧱 Render country cards
  const countryCards = countriesList.map((country) => (
    <CountryCard
      key={country.cca3}
      flagImg={country.flags?.png}
      name={country.name?.common}
      capital={country.capital}
    />
  ));

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Countries</h1>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">{countryCards}</div>
    </div>
  );
}
