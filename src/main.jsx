import React, {useEffect, useState} from 'react';
import {createRoot} from 'react-dom/client';
import {loadPokemon} from './api.js';
import './styles.css';

function App() {
  const [attempt, setAttempt] = useState(0);
  const [status, setStatus] = useState({cards: [], error: '', loading: true});

  useEffect(() => {
    let active = true;
    loadPokemon(import.meta.env.VITE_POKEAPI_BASE_URL)
      .then(cards => { if (active) setStatus({cards, error: '', loading: false}); })
      .catch(error => { if (active) setStatus({cards: [], error: error.message, loading: false}); });
    return () => { active = false; };
  }, [attempt]);

  function retry() {
    setStatus({cards: [], error: '', loading: true});
    setAttempt(value => value + 1);
  }

  return (
    <main>
      <header>
        <h1>Pokédex local</h1>
        <p>Los primeros diez Pokémon de PokeAPI</p>
      </header>
      {status.loading && <p className="status" role="status">Cargando Pokémon…</p>}
      {status.error && <section className="status" role="alert">
        <p>{status.error}</p>
        <button onClick={retry}>Volver a intentar</button>
      </section>}
      {!status.loading && !status.error && (
        <>
          <p className="count">{status.cards.length} Pokémon</p>
          <section className="grid" aria-label="Tarjetas de Pokémon">
            {status.cards.map(pokemon => <article key={pokemon.id} className="card">
              <span className="number">N.º {String(pokemon.id).padStart(3, '0')}</span>
              {pokemon.image && <img src={pokemon.image} alt={pokemon.name} width="140" height="140" />}
              <h2>{pokemon.name}</h2>
              <p lang={pokemon.language}>{pokemon.description}</p>
            </article>)}
          </section>
        </>
      )}
    </main>
  );
}

createRoot(document.getElementById('root')).render(<App />);

