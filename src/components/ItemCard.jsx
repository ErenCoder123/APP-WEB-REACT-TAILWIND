const ItemCard = ({ pokemon, onSelect, index = 0 }) => {
  const { id, name, image, types } = pokemon;
  const mainType = types[0];

  const formatId = (id) => `#${String(id).padStart(3, '0')}`;
  const capitalize = (str) => str.charAt(0).toUpperCase() + str.slice(1);

  return (
    <button
      id={`pokemon-card-${id}`}
      onClick={() => onSelect(pokemon)}
      className={`card-bg-${mainType} group relative w-full rounded-2xl border border-white/10 hover:border-white/25 p-4 md:p-5 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-xl hover:shadow-purple-500/10 cursor-pointer text-left animate-slide-up`}
      style={{ animationDelay: `${index * 60}ms`, animationFillMode: 'both' }}
    >
      <span className="absolute top-3 right-3 text-white/15 font-display font-black text-2xl md:text-3xl select-none">
        {formatId(id)}
      </span>

      <div className="relative flex justify-center items-center h-28 md:h-36 mb-3">
        <div className="absolute inset-0 bg-gradient-radial from-white/5 to-transparent rounded-full" />
        <img
          src={image}
          alt={capitalize(name)}
          className="w-24 h-24 md:w-32 md:h-32 object-contain drop-shadow-lg group-hover:drop-shadow-2xl transition-all duration-300 group-hover:scale-110 group-hover:animate-float"
          loading="lazy"
        />
      </div>

      <h3 className="font-display font-bold text-white text-base md:text-lg mb-2 truncate">
        {capitalize(name)}
      </h3>

      <div className="flex gap-2 flex-wrap">
        {types.map((type) => (
          <span
            key={type}
            className={`type-${type} px-3 py-1 rounded-full text-white text-xs font-semibold shadow-sm`}
          >
            {capitalize(type)}
          </span>
        ))}
      </div>
    </button>
  );
};

export default ItemCard;
