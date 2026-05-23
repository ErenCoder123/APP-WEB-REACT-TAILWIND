import { useState, useEffect } from 'react';
import { fetchPokemonSpecies } from '../services/api';
import LoadingSpinner from './LoadingSpinner';

const ItemDetails = ({ pokemon, onClose }) => {
  const [description, setDescription] = useState('');
  const [loadingDesc, setLoadingDesc] = useState(true);

  useEffect(() => {
    let isCancelled = false;

    const getDescription = async () => {
      setLoadingDesc(true);
      try {
        const speciesData = await fetchPokemonSpecies(pokemon.id);
        if (!isCancelled) {
          const ptEntry = speciesData.flavor_text_entries.find(
            (entry) => entry.language.name === 'en'
          );
          setDescription(
            ptEntry
              ? ptEntry.flavor_text.replace(/\f|\n/g, ' ')
              : 'Descrição não disponível.'
          );
        }
      } catch {
        if (!isCancelled) setDescription('Não foi possível carregar a descrição.');
      } finally {
        if (!isCancelled) setLoadingDesc(false);
      }
    };

    getDescription();
    return () => { isCancelled = true; };
  }, [pokemon.id]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);
  const formatId = (id) => `#${String(id).padStart(3, '0')}`;
  const mainType = pokemon.types[0];

  const statLabels = {
    hp: 'HP',
    attack: 'ATK',
    defense: 'DEF',
    'special-attack': 'SP.ATK',
    'special-defense': 'SP.DEF',
    speed: 'SPD',
  };

  const getStatColor = (value) => {
    if (value >= 120) return 'bg-emerald-500';
    if (value >= 90) return 'bg-green-500';
    if (value >= 60) return 'bg-yellow-500';
    if (value >= 40) return 'bg-orange-500';
    return 'bg-red-500';
  };

  return (
    <div
      id="pokemon-details-overlay"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-fade-in"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />

      <div
        id="pokemon-details-modal"
        className={`card-bg-${mainType} relative w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-3xl border border-white/15 shadow-2xl animate-bounce-in`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          id="close-details-btn"
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors duration-200"
          aria-label="Fechar detalhes"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="relative pt-6 px-6 pb-4">
          <div className="flex items-start justify-between mb-4">
            <div>
              <span className="text-white/40 font-display font-black text-sm">
                {formatId(pokemon.id)}
              </span>
              <h2 className="font-display font-black text-3xl md:text-4xl text-white">
                {capitalize(pokemon.name)}
              </h2>
            </div>
          </div>

          <div className="flex gap-2 mb-6">
            {pokemon.types.map((type) => (
              <span
                key={type}
                className={`type-${type} px-4 py-1.5 rounded-full text-white text-xs font-bold shadow-md`}
              >
                {capitalize(type)}
              </span>
            ))}
          </div>

          <div className="flex justify-center mb-6">
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-radial from-white/10 to-transparent rounded-full scale-125" />
              <img
                src={pokemon.image}
                alt={capitalize(pokemon.name)}
                className="w-48 h-48 md:w-56 md:h-56 object-contain drop-shadow-2xl animate-float relative z-10"
              />
            </div>
          </div>
        </div>

        <div className="px-6 pb-6 space-y-5">
          <div className="glass rounded-xl p-4">
            <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-2">
              Descrição
            </h3>
            {loadingDesc ? (
              <LoadingSpinner size="sm" message="" />
            ) : (
              <p className="text-slate-300 text-sm leading-relaxed">{description}</p>
            )}
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="glass rounded-xl p-4 text-center">
              <p className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">Altura</p>
              <p className="text-white font-display font-bold text-xl">{pokemon.height}m</p>
            </div>
            <div className="glass rounded-xl p-4 text-center">
              <p className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-1">Peso</p>
              <p className="text-white font-display font-bold text-xl">{pokemon.weight}kg</p>
            </div>
          </div>

          <div className="glass rounded-xl p-4">
            <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-3">
              Habilidades
            </h3>
            <div className="flex flex-wrap gap-2">
              {pokemon.abilities.map((ability) => (
                <span
                  key={ability.name}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    ability.isHidden
                      ? 'bg-purple-500/20 text-purple-300 border border-purple-500/30'
                      : 'bg-white/10 text-slate-300 border border-white/10'
                  }`}
                >
                  {capitalize(ability.name.replace('-', ' '))}
                  {ability.isHidden && (
                    <span className="ml-1 text-[10px] opacity-70">(Oculta)</span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="glass rounded-xl p-4">
            <h3 className="text-xs uppercase tracking-widest text-purple-400 font-bold mb-4">
              Estatísticas Base
            </h3>
            <div className="space-y-3">
              {pokemon.stats.map((stat) => (
                <div key={stat.name} className="flex items-center gap-3">
                  <span className="text-xs font-bold text-slate-400 w-14 text-right">
                    {statLabels[stat.name] || stat.name}
                  </span>
                  <span className="text-xs font-bold text-white w-8 text-right">
                    {stat.value}
                  </span>
                  <div className="flex-1 h-2.5 bg-white/10 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${getStatColor(stat.value)} stat-bar-fill`}
                      style={{ width: `${Math.min((stat.value / 255) * 100, 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t border-white/10 flex justify-between">
              <span className="text-xs font-bold text-slate-400">TOTAL</span>
              <span className="text-sm font-bold text-white">
                {pokemon.stats.reduce((sum, s) => sum + s.value, 0)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ItemDetails;
