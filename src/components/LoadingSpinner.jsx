const LoadingSpinner = ({ message = 'Carregando Pokémons...', size = 'md' }) => {
  const sizeClasses = {
    sm: 'w-8 h-8',
    md: 'w-16 h-16',
    lg: 'w-24 h-24',
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 animate-fade-in">
      <div className={`${sizeClasses[size]} animate-spin-slow relative`}>
        <svg viewBox="0 0 100 100" className="w-full h-full drop-shadow-lg">
          <path
            d="M 5 50 A 45 45 0 0 1 95 50"
            fill="#ef4444"
            stroke="#1e1b2e"
            strokeWidth="4"
          />
          <path
            d="M 5 50 A 45 45 0 0 0 95 50"
            fill="#f1f5f9"
            stroke="#1e1b2e"
            strokeWidth="4"
          />
          <line x1="5" y1="50" x2="95" y2="50" stroke="#1e1b2e" strokeWidth="4" />
          <circle cx="50" cy="50" r="14" fill="#f1f5f9" stroke="#1e1b2e" strokeWidth="4" />
          <circle cx="50" cy="50" r="7" fill="#1e1b2e" />
          <ellipse cx="35" cy="30" rx="8" ry="5" fill="rgba(255,255,255,0.4)" transform="rotate(-30 35 30)" />
        </svg>
      </div>

      {message && (
        <p className="mt-6 text-slate-400 text-sm md:text-base font-medium tracking-wide animate-pulse">
          {message}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;
