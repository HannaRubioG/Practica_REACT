import { useState, useEffect } from 'react';
import { fetchPokemonList, fetchPokemonDetails } from '../services/pokemonApi';

export function usePokemonList(offset, limit = 1025) {
  const [pokemons, setPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasMore, setHasMore] = useState(true);

  useEffect(() => {
    setLoading(true);
    fetchPokemonList(offset, limit)
      .then(async (data) => {
        const detailedPokemons = await Promise.all(
          data.results.map(p => fetchPokemonDetails(p.name))
        );
        setPokemons(prev => offset === 0 ? detailedPokemons : [...prev, ...detailedPokemons]);
        setHasMore(data.next !== null);
        setLoading(false);
      })
      .catch(error => {
        console.error(error);
        setLoading(false);
      });
  }, [offset, limit]);

  return { pokemons, loading, hasMore };
}