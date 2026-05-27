// src/components/DetailModal.jsx
import React, { useState, useEffect } from 'react';

function DetailModal({ pokemon, onClose }) {
  const [activeTab, setActiveTab] = useState('info');
  const [evoluciones, setEvoluciones] = useState([]);
  const [loadingEvo, setLoadingEvo] = useState(false);

  useEffect(() => {
    setActiveTab('info');
    setEvoluciones([]);
  }, [pokemon]);

  useEffect(() => {
    if (activeTab === 'evoluciones' && pokemon && evoluciones.length === 0) {
      const cargarEvoluciones = async () => {
        setLoadingEvo(true);
        try {
          const respuesta = await fetch(`https://pokeapi.co/api/v2/pokemon-species/${pokemon.id}`);
          const data = await respuesta.json();
          
          const resEvol = await fetch(data.evolution_chain.url);
          const evolData = await resEvol.json();

          let listaEvo = [];
          let cadena = evolData.chain;
          
          while (cadena) {
            const nombreEspecies = cadena.species.name;
            const resPoke = await fetch(`https://pokeapi.co/api/v2/pokemon/${nombreEspecies}`);
            const pokemonData = await resPoke.json();
            
            listaEvo.push({
              nombre: nombreEspecies,
              imagen: pokemonData.sprites.front_default
            });
            
            cadena = cadena.evolves_to[0] || null;
          }
          setEvoluciones(listaEvo);
        } catch (error) {
          console.error("Error al cargar evoluciones:", error);
        } finally {
          setLoadingEvo(false);
        }
      };
      cargarEvoluciones();
    }
  }, [activeTab, pokemon, evoluciones]);

  if (!pokemon) return null;

  const tipos = pokemon.types.map(t => t.type.name).join(', ');

  const getBarColorClass = (value) => {
    if (value >= 110) return 'stat-max';
    if (value >= 80) return 'stat-high';
    if (value >= 60) return 'stat-good';
    if (value >= 40) return 'stat-medium';
    return 'stat-low';
  };

  const getModalTitle = () => {
    if (activeTab === 'stats') return `Stats de ${pokemon.name.toUpperCase()}`;
    if (activeTab === 'movimientos') return `Movimientos de ${pokemon.name.toUpperCase()}`;
    if (activeTab === 'evoluciones') return `Evoluciones de ${pokemon.name.toUpperCase()}`;
    return pokemon.name.toUpperCase();
  };

  return (
    <div id="CartaPoke" className="CardPrincipal" style={{ display: 'block' }} onClick={onClose}>
      <div className="InfoPoke" onClick={(e) => e.stopPropagation()} style={{ overflow: 'hidden', paddingBottom: '30px' }}>
        
        <button className="cerrar" onClick={onClose}>&times;</button>
        
        <h2>{getModalTitle()}</h2>

        <div style={{ marginBottom: '20px' }}>
          
          {/* ---------- INFO ---------- */}
          {activeTab === 'info' && (
            <>
              <img id="imgDefault" src={pokemon.sprites.front_default} alt={pokemon.name} />
              <p><strong>ID:</strong> {pokemon.id}</p>
              <p><strong>Tipo(s):</strong> {tipos}</p>
              <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
              <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
              <p><strong>Habilidades:</strong> {pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
            </>
          )}

          {/* ---------- SHINY ---------- */}
          {activeTab === 'shiny' && (
            <>
              <img id="imgDefault" src={pokemon.sprites.front_shiny} alt={pokemon.name} />
              <p><strong>ID:</strong> {pokemon.id}</p>
              <p><strong>Tipo(s):</strong> {tipos}</p>
              <p><strong>Altura:</strong> {pokemon.height / 10} m</p>
              <p><strong>Peso:</strong> {pokemon.weight / 10} kg</p>
              <p><strong>Habilidades:</strong> {pokemon.abilities.map(a => a.ability.name).join(', ')}</p>
            </>
          )}

          {/* ---------- STATS ---------- */}
          {activeTab === 'stats' && (
            <div className="stats-container" style={{ marginTop: '15px' }}>
              {pokemon.stats.map(s => {
                const pct = Math.min((s.base_stat / 255) * 100, 100);
                const barClass = getBarColorClass(s.base_stat);
                return (
                  <div key={s.stat.name} className="stat-row">
                    <div className="stat-name">{s.stat.name.replace(/-/g, ' ')}</div>
                    <div className="stat-val">{s.base_stat}</div>
                    <div className="stat-bar-wrap">
                      <div className={`stat-bar ${barClass}`} style={{ width: `${pct}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* ---------- MOVIMIENTOS ---------- */}
          {activeTab === 'movimientos' && (
            <div style={{ maxHeight: '180px', overflowY: 'auto', textAlign: 'left', marginTop: '15px' }}>
              <ul style={{ listStyle: 'none', padding: 0 }}>
                {pokemon.moves.slice(0, 30).map(mov => (
                  <li key={mov.move.name} style={{ padding: '5px 0', borderBottom: '1px solid rgba(0,0,0,0.05)', textTransform: 'capitalize', fontSize: '14px' }}>
                    {mov.move.name.replace(/-/g, ' ')}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* ---------- EVOLUCIONES ---------- */}
          {activeTab === 'evoluciones' && (
            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap', marginTop: '20px' }}>
              {loadingEvo ? (
                <p>Cargando evoluciones...</p>
              ) : (
                evoluciones.map(evo => (
                  <div key={evo.nombre} style={{ textAlign: 'center' }}>
                    <img src={evo.imagen} alt={evo.nombre} style={{ width: '70px', height: '70px' }} />
                    <p style={{ textTransform: 'capitalize', fontSize: '12px' }}>{evo.nombre}</p>
                  </div>
                ))
              )}
            </div>
          )}

        </div>

        <div className="opciones" style={{ display: 'flex', justifyContent: 'space-around', gap: '5px', float: 'none', width: '100%', clear: 'both', marginTop: '20px' }}>
          <button className="op" style={{ width: 'auto', height: 'auto', padding: '6px 12px' }} onClick={() => setActiveTab('evoluciones')}>Evoluciones</button>
          
          {activeTab === 'shiny' ? (
            <button className="op" style={{ width: 'auto', height: 'auto', padding: '6px 12px' }} onClick={() => setActiveTab('info')}>Normal</button>
          ) : (
            <button className="op" style={{ width: 'auto', height: 'auto', padding: '6px 12px' }} onClick={() => setActiveTab('shiny')}>Shiny</button>
          )}
          
          <button className="op" style={{ width: 'auto', height: 'auto', padding: '6px 12px' }} onClick={() => setActiveTab('movimientos')}>Movimientos</button>
          <button className="op" style={{ width: 'auto', height: 'auto', padding: '6px 12px' }} onClick={() => setActiveTab('stats')}>Stats</button>
        </div>

      </div>
    </div>
  );
}

export default DetailModal;