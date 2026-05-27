import React from 'react';

function PokemonCard({ pokemon, onClick }) {
  const tipos = pokemon.types.map(t => t.type.name).join(', ');
  const tipoPrimario = pokemon.types[0].type.name;

  return (
    <div 
      className="cuadro" 
      data-tipo={tipoPrimario}
      onClick={onClick} 
      style={{ cursor: 'pointer' }} 
    >
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <p>Nombre: {pokemon.name}</p>
      <p>ID: {pokemon.id}</p>
      <p>Tipo: {tipos}</p>
    </div>
  );
}

export default PokemonCard;