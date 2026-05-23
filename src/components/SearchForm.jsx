import { useState } from 'react';

const SearchForm = ({ onSearch, onClear, isSearching }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = searchTerm.trim().toLowerCase();
    if (trimmed) {
      onSearch(trimmed);
    }
  };

  const handleClear = () => {
    setSearchTerm('');
    onClear();
  };

  const handleChange = (e) => {
    setSearchTerm(e.target.value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      id="search-form"
      className="w-full max-w-2xl mx-auto"
    >
      <div className="relative group">
        <div className="absolute -inset-0.5 bg-gradient-to-r from-purple-600 via-indigo-500 to-cyan-500 rounded-2xl opacity-30 group-hover:opacity-50 blur transition-opacity duration-500" />

        <div className="relative flex items-center bg-pokedark-800 rounded-2xl border border-white/10 overflow-hidden">
          <div className="pl-5 pr-2 text-slate-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>

          <input
            id="search-input"
            type="text"
            value={searchTerm}
            onChange={handleChange}
            placeholder="Buscar por nome ou número... (ex: pikachu, 25)"
            className="flex-1 bg-transparent py-4 px-2 text-white placeholder-slate-500 focus:outline-none text-sm md:text-base font-medium"
            autoComplete="off"
          />

          {(searchTerm || isSearching) && (
            <button
              type="button"
              id="clear-search-btn"
              onClick={handleClear}
              className="px-3 text-slate-400 hover:text-white transition-colors duration-200"
              aria-label="Limpar busca"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}

          <button
            type="submit"
            id="search-submit-btn"
            className="px-5 md:px-7 py-4 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold text-sm md:text-base transition-all duration-300 hover:shadow-lg hover:shadow-purple-500/25"
          >
            Buscar
          </button>
        </div>
      </div>

      <p className="text-center text-xs text-slate-600 mt-3 font-medium">
        💡 Dica: Pesquise pelo nome em inglês (ex: charizard, mewtwo) ou pelo número do Pokémon
      </p>
    </form>
  );
};

export default SearchForm;
