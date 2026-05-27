const BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (offset, limit = 1025) => {
  const response = await fetch(`${BASE_URL}/pokemon?offset=${offset}&limit=${limit}`);
  const data = await response.json();
  // data.results contiene { name, url }
  return data;
};

export const fetchPokemonDetails = async (urlOrId) => {
  const response = await fetch(`${BASE_URL}/pokemon/${urlOrId}`);
  return response.json();
};