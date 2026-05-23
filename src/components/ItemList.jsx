import ItemCard from './ItemCard';

const ItemList = ({ pokemons, onSelectPokemon, emptyMessage = 'Nenhum Pokémon encontrado' }) => {
  if (!pokemons || pokemons.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 animate-fade-in">
        <div className="text-6xl mb-4">😢</div>
        <p className="text-slate-400 text-lg font-medium">{emptyMessage}</p>
        <p className="text-slate-600 text-sm mt-2">Tente buscar por outro nome ou número</p>
      </div>
    );
  }

  return (
    <div
      id="pokemon-list"
      className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 md:gap-4"
    >
      {pokemons.map((pokemon, index) => (
        <ItemCard
          key={pokemon.id}
          pokemon={pokemon}
          onSelect={onSelectPokemon}
          index={index}
        />
      ))}
    </div>
  );
};

export default ItemList;
