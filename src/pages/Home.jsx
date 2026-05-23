import { useState, useEffect, useCallback } from 'react';
import SearchForm from '../components/SearchForm';
import ItemList from '../components/ItemList';
import ItemDetails from '../components/ItemDetails';
import LoadingSpinner from '../components/LoadingSpinner';
import useFetch from '../hooks/useFetch';
import { fetchPokemonList, fetchPokemonDetails, formatPokemonData } from '../services/api';

const ITEMS_PER_PAGE = 20;

const Home = () => {
  const [pokemons, setPokemons] = useState([]);
  const [selectedPokemon, setSelectedPokemon] = useState(null);
  const [isSearching, setIsSearching] = useState(false);
  const [searchResult, setSearchResult] = useState(null);
  const [searchError, setSearchError] = useState(null);
  const [searchLoading, setSearchLoading] = useState(false);
  const [offset, setOffset] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loadingMore, setLoadingMore] = useState(false);

  const { data: listData, loading: listLoading, error: listError } = useFetch(
    () => fetchPokemonList(ITEMS_PER_PAGE, 0),
    []
  );

  useEffect(() => {
    if (listData) {
      setTotalCount(listData.count);
      loadPokemonDetails(listData.results);
    }
  }, [listData]);

  const loadPokemonDetails = async (pokemonList) => {
    const detailPromises = pokemonList.map((p) =>
      fetchPokemonDetails(p.name).then(formatPokemonData)
    );
    const details = await Promise.all(detailPromises);
    setPokemons((prev) => [...prev, ...details]);
    setOffset((prev) => prev + ITEMS_PER_PAGE);
  };

  const handleLoadMore = async () => {
    setLoadingMore(true);
    try {
      const data = await fetchPokemonList(ITEMS_PER_PAGE, offset);
      await loadPokemonDetails(data.results);
    } catch (err) {
      console.error('Erro ao carregar mais pokémons:', err);
    } finally {
      setLoadingMore(false);
    }
  };

  const handleSearch = useCallback(async (term) => {
    setIsSearching(true);
    setSearchLoading(true);
    setSearchError(null);
    setSearchResult(null);

    try {
      const data = await fetchPokemonDetails(term);
      const formatted = formatPokemonData(data);
      setSearchResult(formatted);
    } catch {
      setSearchError(`Pokémon "${term}" não encontrado. Tente outro nome ou número!`);
    } finally {
      setSearchLoading(false);
    }
  }, []);

  const handleClearSearch = useCallback(() => {
    setIsSearching(false);
    setSearchResult(null);
    setSearchError(null);
  }, []);

  const handleSelectPokemon = useCallback((pokemon) => {
    setSelectedPokemon(pokemon);
  }, []);

  const handleCloseDetails = useCallback(() => {
    setSelectedPokemon(null);
  }, []);

  const displayPokemons = isSearching
    ? searchResult
      ? [searchResult]
      : []
    : pokemons;

  const hasMore = offset < totalCount && !isSearching;

  return (
    <div className="min-h-screen">
      <header className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-purple-900/30 via-pokedark-900 to-pokedark-900" />
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-purple-600/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 pt-10 pb-8 md:pt-16 md:pb-12">
          <div className="text-center mb-8 md:mb-12">
            <div className="inline-flex items-center gap-3 mb-3">
              <div className="w-10 h-10 md:w-12 md:h-12 relative">
                <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
                  <path d="M 5 50 A 45 45 0 0 1 95 50" fill="#ef4444" stroke="#1e1b2e" strokeWidth="4" />
                  <path d="M 5 50 A 45 45 0 0 0 95 50" fill="#f1f5f9" stroke="#1e1b2e" strokeWidth="4" />
                  <line x1="5" y1="50" x2="95" y2="50" stroke="#1e1b2e" strokeWidth="4" />
                  <circle cx="50" cy="50" r="14" fill="#f1f5f9" stroke="#1e1b2e" strokeWidth="4" />
                  <circle cx="50" cy="50" r="7" fill="#1e1b2e" />
                </svg>
              </div>
              <h1 className="font-display font-black text-4xl md:text-6xl bg-gradient-to-r from-purple-400 via-pink-400 to-indigo-400 bg-clip-text text-transparent">
                Pokédex
              </h1>
            </div>
            <p className="text-slate-400 text-sm md:text-base font-medium max-w-md mx-auto">
              Explore o mundo Pokémon — busque, descubra e conheça todos os detalhes dos seus favoritos
            </p>
          </div>

          <SearchForm
            onSearch={handleSearch}
            onClear={handleClearSearch}
            isSearching={isSearching}
          />
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8 md:py-12">
        {!isSearching && pokemons.length > 0 && (
          <div className="flex items-center justify-between mb-6">
            <h2 className="font-display font-bold text-lg md:text-xl text-white">
              <span className="text-purple-400">{pokemons.length}</span> de{' '}
              <span className="text-slate-400">{totalCount}</span> Pokémons
            </h2>
          </div>
        )}

        {isSearching && !searchLoading && (
          <div className="mb-6 flex items-center gap-2">
            <span className="text-sm text-purple-400 font-semibold">🔍 Resultado da busca</span>
            <button
              onClick={handleClearSearch}
              className="text-xs text-slate-500 hover:text-white transition-colors underline"
            >
              Voltar à lista
            </button>
          </div>
        )}

        {(listLoading || searchLoading) && <LoadingSpinner />}

        {(listError || searchError) && (
          <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
            <div className="text-5xl mb-4">❌</div>
            <p className="text-red-400 font-medium text-center">
              {listError || searchError}
            </p>
            {isSearching && (
              <button
                onClick={handleClearSearch}
                className="mt-4 px-6 py-2 bg-purple-600 hover:bg-purple-500 rounded-lg text-white text-sm font-semibold transition-colors"
              >
                Voltar à lista
              </button>
            )}
          </div>
        )}

        {!listLoading && !searchLoading && !listError && !searchError && (
          <ItemList
            pokemons={displayPokemons}
            onSelectPokemon={handleSelectPokemon}
          />
        )}

        {hasMore && !listLoading && pokemons.length > 0 && (
          <div className="flex justify-center mt-10">
            <button
              id="load-more-btn"
              onClick={handleLoadMore}
              disabled={loadingMore}
              className="group relative px-8 py-3.5 rounded-xl font-semibold text-sm transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl opacity-80 group-hover:opacity-100 transition-opacity" />
              <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl blur-lg opacity-30 group-hover:opacity-50 transition-opacity" />
              <span className="relative text-white flex items-center gap-2">
                {loadingMore ? (
                  <>
                    <LoadingSpinner size="sm" message="" />
                    Carregando...
                  </>
                ) : (
                  <>
                    Carregar mais Pokémons
                    <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                    </svg>
                  </>
                )}
              </span>
            </button>
          </div>
        )}
      </main>

      <footer className="border-t border-white/5 mt-12">
        <div className="max-w-7xl mx-auto px-4 py-6 text-center">
          <p className="text-slate-600 text-xs font-medium">
            Feito com ❤️ usando React + Tailwind CSS |{' '}
            <a
              href="https://pokeapi.co/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-purple-500 hover:text-purple-400 transition-colors"
            >
              PokéAPI
            </a>
          </p>
        </div>
      </footer>

      {selectedPokemon && (
        <ItemDetails
          pokemon={selectedPokemon}
          onClose={handleCloseDetails}
        />
      )}
    </div>
  );
};

export default Home;
