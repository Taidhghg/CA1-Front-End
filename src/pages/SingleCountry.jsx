import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';

export default function SingleCountry() {
  const { name } = useParams();
  const [country, setCountry] = useState(null);
  const [loadingCountry, setLoadingCountry] = useState(true);

  useEffect(() => {
    if (!name) return;
    setLoadingCountry(true);
    let cancelled = false;

    axios
      .get(`https://restcountries.com/v3.1/name/${encodeURIComponent(name)}?fullText=true`)
      .then((response) => {
        if (cancelled) return;
        const c = Array.isArray(response.data) ? response.data[0] : response.data;
        setCountry(c || null);
      })
      .catch((error) => {
        if (!cancelled) console.error(error);
        if (!cancelled) setCountry(null);
      })
      .finally(() => {
        if (!cancelled) setLoadingCountry(false);
      });

    return () => {
      cancelled = true;
    };
  }, [name]);

  if (loadingCountry) return <p>Loading country...</p>;
  if (!country) return <p>Country not found.</p>;

  const currencyKeys = country.currencies ? Object.keys(country.currencies) : [];

  return (
    <>
    {/* back button */}
    <div style={{ marginTop: '20px',marginLeft: '20px' }}>
    <Link to="/" className="btn btn-outline btn-primary mb-4">← Back</Link>
    </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 32, backgroundColor: '#162455', padding: '20px', marginLeft: '50px',marginRight: '50px', borderRadius: '8px', color: 'white' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
          {/* flags and coat of arms */}
          {country.flags?.png && (
            <img src={country.flags.png} alt={`${country.name?.common} flag`} style={{ width: 380, objectFit: 'cover'}} />
          )}<br></br>
          {country.coatOfArms?.png && (
            <img src={country.coatOfArms.png} alt={`${country.name?.common} coat of arms`} style={{ width: 380 }} />
          )}
        </div>
        {/* country info */}
        <div>
          <div style={{backgroundColor: '#101d4d', padding: '20px',borderRadius: '8px'}}>
            <p>
              <b>Name:</b> {country.name?.official || country.name?.common}
            </p>
            <p>
              <b>Capital:</b> {Array.isArray(country.capital) ? country.capital.join(', ') : country.capital || '—'}
            </p>
            <p>
              <b>Region:</b> {country.region || '—'}
            </p>
            <p>
              <b>Population:</b> {country.population ? country.population.toLocaleString() : '—'}
            </p>
            </div>
          <div>
          <section>
            <br></br>
            {/* currency section */}
            <h1>Currency</h1>
              <div style={{backgroundColor: '#101d4d', padding: '20px',borderRadius: '8px' }}>
              {currencyKeys.length ? (
                currencyKeys.map((code) => {
                  const info = country.currencies[code] || {};
                  return (
                    <p key={code}>
                      <b>Code:</b> {code} <br />
                      <b>Name:</b> {info.name || '—'} <br />
                      <b>Symbol:</b> {info.symbol || '—'}
                    </p>
                  );
                })
              ) : (
              <p>No currency data</p>
            )}</div>
          </section>
          
        </div>
        </div>
      </div>
    </>
  );
}