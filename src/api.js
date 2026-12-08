const count = 10;

async function getJson(base, path) {
  const response = await fetch(new URL(path, base), {
    signal: AbortSignal.timeout(15000),
  });
  if (!response.ok) throw new Error(`PokeAPI respondió con HTTP ${response.status}`);
  return response.json();
}

export async function loadPokemon(apiUrl) {
  if (!apiUrl) throw new Error('Falta configurar VITE_POKEAPI_BASE_URL.');
  const base = apiUrl.trim().replace(/\/+$/, '') + '/';
  const listing = await getJson(base, `pokemon?limit=${count}&offset=0`);
  if (listing.results.length !== count) {
    throw new Error('PokeAPI no devolvió los diez Pokémon solicitados.');
  }

  return Promise.all(listing.results.map(async ({name}) => {
    const encodedName = encodeURIComponent(name);
    const [pokemon, species] = await Promise.all([
      getJson(base, `pokemon/${encodedName}`),
      getJson(base, `pokemon-species/${encodedName}`),
    ]);
    const entries = species.flavor_text_entries;
    const spanish = entries.find(entry => entry.language.name === 'es');
    const english = entries.find(entry => entry.language.name === 'en');
    const description = (spanish ?? english)?.flavor_text.replace(/\s+/g, ' ').trim();
    return {
      id: pokemon.id,
      name: species.names.find(entry => entry.language.name === 'es')?.name ?? name,
      image: pokemon.sprites.other?.['official-artwork']?.front_default
        ?? pokemon.sprites.front_default,
      description: description ?? 'Descripción no disponible.',
      language: spanish ? 'es' : english ? 'en' : 'es',
    };
  }));
}
