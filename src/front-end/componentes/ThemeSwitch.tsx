import '../estilos/themeSwitch.css';

interface ThemeSwitchProps {
  isLight: boolean;
  onToggle: () => void;
}

export const ThemeSwitch = ({ isLight, onToggle }: ThemeSwitchProps) => {
  return (
    <button
      type="button"
      className={`theme-switch ${isLight ? 'is-light' : ''}`}
      onClick={onToggle}
      role="switch"
      aria-checked={isLight}
      aria-label={isLight ? 'Activar tema oscuro' : 'Activar tema claro'}
    >
      <span className="switch-thumb">
        {/* Icono Sol */}
        <svg
          className="switch-icon sun-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
        </svg>

        {/* Icono Luna */}
        <svg
          className="switch-icon moon-icon"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
        </svg>
      </span>
    </button>
  );
};