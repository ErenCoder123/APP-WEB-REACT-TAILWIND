const API_BASE_URL = 'https://pokeapi.co/api/v2';

export const fetchPokemonList = async (limit = 20, offset = 0) => {
  const response = await fetch(`${API_BASE_URL}/pokemon?limit=${limit}&offset=${offset}`);
  if (!response.ok) throw new Error('Erro ao buscar lista de Pokémons');
  return response.json();
};

export const fetchPokemonDetails = async (nameOrId) => {
  const response = await fetch(`${API_BASE_URL}/pokemon/${nameOrId}`);
  if (!response.ok) throw new Error(`Pokémon "${nameOrId}" não encontrado`);
  return response.json();
};

export const fetchPokemonSpecies = async (id) => {
  const response = await fetch(`${API_BASE_URL}/pokemon-species/${id}`);
  if (!response.ok) throw new Error('Erro ao buscar espécie do Pokémon');
  return response.json();
};

export const formatPokemonData = (pokemon) => {
  return {
    id: pokemon.id,
    name: pokemon.name,
    image: pokemon.sprites?.other?.['official-artwork']?.front_default
      || pokemon.sprites?.other?.dream_world?.front_default
      || pokemon.sprites?.front_default,
    types: pokemon.types.map((t) => t.type.name),
    stats: pokemon.stats.map((s) => ({
      name: s.stat.name,
      value: s.base_stat,
    })),
    height: pokemon.height / 10,
    weight: pokemon.weight / 10,
    abilities: pokemon.abilities.map((a) => ({
      name: a.ability.name,
      isHidden: a.is_hidden,
    })),
  };
};
