import React from 'react';
import PokemonCard from './PokemonCard';

function PokemonGrid({ pokemons, onPokemonClick }) {
  return (
    <div className="pokemon-grid"> 
      {pokemons.map((pokemon) => (
        <PokemonCard 
          key={pokemon.id} 
          pokemon={pokemon} 
          onClick={() => onPokemonClick(pokemon)} 
        />
      ))}
    </div>
  );
}

export default PokemonGrid;