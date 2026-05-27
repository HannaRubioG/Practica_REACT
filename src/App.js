import React, { useState } from 'react';
import { usePokemonList } from './hooks/usePokemonList';
import { useInfiniteScroll } from './hooks/useInfiniteScroll';
import PokemonGrid from './components/PokemonGrid';
import SearchBar from './components/SearchBar';
import DetailModal from './components/DetailModal';
import ThemeToggle from './components/ThemeToggle';
import SkeletonCard from './components/SkeletonCard';
import './App.css';

function App() {
  const [offset, setOffset] = useState(0);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [isLightMode, setIsLightMode] = useState(false);
  
  const { pokemons, loading, hasMore } = usePokemonList(offset);

  const loadMorePokemons = () => {
    setOffset(prevOffset => prevOffset + 20);
  };

  const labelRef = useInfiniteScroll(loadMorePokemons, hasMore, loading);

  const filteredPokemons = pokemons.filter(pokemon => {
    const coincideNombre = pokemon.name.toLowerCase().startsWith(searchTerm.toLowerCase());
    const coincideTipo = selectedType === '' || pokemon.types.some(t => t.type.name === selectedType);
    return coincideNombre && coincideTipo;
  });

  return (
    <div className="App">
      <header>
        <div className="header-inner">
          <h1>Pokedex</h1>
          
          <div className="header-actions">
            
            <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm} />
          
          <select 
            id="filtroTipo" 
            value={selectedType} 
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="">Todos los tipos</option>
            <option value="fire">Fire</option>
            <option value="water">Water</option>
            <option value="grass">Grass</option>
            <option value="electric">Electric</option>
            <option value="normal">Normal</option>
            <option value="fairy">Fairy</option>
            <option value="poison">Poison</option>
            <option value="fighting">Fighting</option>
            <option value="psychic">Psychic</option>
            <option value="ice">Ice</option>
            <option value="flying">Flying</option>
            <option value="ground">Ground</option>
            <option value="bug">Bug</option>
            <option value="rock">Rock</option>
            <option value="ghost">Ghost</option>
            <option value="dragon">Dragon</option>
            <option value="dark">Dark</option>
            <option value="steel">Steel</option>
          </select>
            <ThemeToggle isLightMode={isLightMode} setIsLightMode={setIsLightMode} />
          </div>
        </div>
      </header>

      {loading && pokemons.length === 0 ? (
        <div id="contenedorPokemones" className="pokemon-grid">
          <SkeletonCard />
        </div>
      ) : (
        <>
          <div id="contenedorPokemones" className="pokemon-grid">
            <PokemonGrid 
              pokemons={filteredPokemons} 
              onPokemonClick={(pokemon) => setSelectedPokemon(pokemon)} 
            />
          </div>
          
          {searchTerm === '' && selectedType === '' && (
            <div ref={labelRef}>
              {loading && <h3 id="loader">Cargando más Pokémones...</h3>}
            </div>
          )}
        </>
      )}

      <DetailModal 
        pokemon={selectedPokemon} 
        onClose={() => setSelectedPokemon(null)} 
      />
    </div>
  );
}

export default App;