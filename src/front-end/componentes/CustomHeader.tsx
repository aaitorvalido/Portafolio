import type { CSSProperties } from 'react';
import { useTheme } from '../hooksPersonales/useTheme';
import { useScrollFade } from '../hooksPersonales/useScrollFade';
import { ThemeSwitch } from './ThemeSwitch';
import '../estilos/customHeader.css';

interface CustomHeaderProps {
  url: string;
  urlLight: string;
}

export const CustomHeader = ({ url, urlLight }: CustomHeaderProps) => {
  const { isLight, toggleTheme } = useTheme();
  const scrollFade = useScrollFade(250, 450);

  const irASeccion = (id: string) => {
    const elemento = document.getElementById(id);
    if (elemento) {
      elemento.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="cabecera" id="inicio">
      <div className="navegacion">
        <p onClick={() => irASeccion('inicio')}>AV.</p>
        <p onClick={() => irASeccion('inicio')}>Inicio</p>
        <p onClick={() => irASeccion('historia')}>Mi historia</p>
        <p onClick={() => irASeccion('proyectos')}>Proyectos</p>
        <p onClick={() => irASeccion('stack')}>Stack</p>
        <p onClick={() => irASeccion('formacion')}>Formación</p>
        <ThemeSwitch isLight={isLight} onToggle={toggleTheme} />
        <button type="button" onClick={() => irASeccion('contacto')}>
          Contactar
        </button>
      </div>

      <div className="sub-cabecera">
        <div
          className="portada-wrapper"
          style={{ '--scroll-fade': scrollFade } as CSSProperties}
        >
          <img
            src={isLight ? urlLight : url}
            alt="foto de Aitor Valido"
          />
        </div>
        <p>SOFTWARE ENGINEER</p>
        <h1>AITOR</h1>
        <h1>VALIDO GONZÁLEZ</h1>
        <p>Estudiante de DAM</p>
        <div className="hero-botones">
          <button type="button" onClick={() => irASeccion('proyectos')}>
            Ver Proyectos
          </button>
          <button type="button" onClick={() => irASeccion('contacto')}>
            Contactar
          </button>
          <a
            href="/documentos/CV_Aitor_José_Valido_González.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            <button type="button">CV</button>
          </a>
        </div>
      </div>
    </header>
  );
};