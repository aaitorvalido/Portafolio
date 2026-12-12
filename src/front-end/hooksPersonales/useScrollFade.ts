import { useEffect, useState } from 'react';

export const useScrollFade = (inicio = 250, distancia = 450) => {
  const [progreso, setProgreso] = useState(0);

  useEffect(() => {
    let frameId = 0;

    const actualizar = () => {
      frameId = 0;
      const scrollEfectivo = window.scrollY - inicio;
      const valor = Math.min(1, Math.max(0, scrollEfectivo / distancia));
      setProgreso(valor);
    };

    const handleScroll = () => {
      if (!frameId) {
        frameId = window.requestAnimationFrame(actualizar);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    actualizar();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, [inicio, distancia]);

  return progreso;
};