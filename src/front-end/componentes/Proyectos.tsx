import { useState } from "react";
import type { ProyectosType } from "../interface/proyectos.interface";
import "../estilos/proyectos.css";

interface ProyectosProps {
  proyectos: ProyectosType[];
}

export const Proyectos = ({ proyectos }: ProyectosProps) => {
  // Guarda por id si cada proyecto está mostrando el vídeo (true) o la foto (false)
  const [mostrarVideo, setMostrarVideo] = useState<Record<string, boolean>>({});

  const toggleMedia = (id: string) => {
    setMostrarVideo((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  return (
    <section className="seccion-proyectos" id="proyectos">
      <h1>Proyectos</h1>

      <div className="proyectos">
        {proyectos.map((proyecto) => {
          const viendoVideo = Boolean(mostrarVideo[proyecto.id]);

          return (
            <div className="proyecto-caja" key={proyecto.id}>
              <h4>{proyecto.nombre}</h4>
              <p className="proyecto-tec">{proyecto.tecnologias.join(" · ")}</p>

              <div className="proyecto-media">
                {proyecto.video && viendoVideo ? (
                  <video
                    src={proyecto.video}
                    controls
                    autoPlay
                    muted
                    loop
                    playsInline
                  />
                ) : (
                  <img src={proyecto.portada} alt={proyecto.nombre} />
                )}

                {proyecto.video && (
                  <button
                    type="button"
                    className={`btn-media ${viendoVideo ? "btn-izq" : "btn-der"}`}
                    onClick={() => toggleMedia(proyecto.id)}
                    aria-label={viendoVideo ? "Ver imagen" : "Ver vídeo"}
                    title={viendoVideo ? "Volver a la foto" : "Ver vídeo"}
                  >
                    {viendoVideo ? "←" : "→"}
                  </button>
                )}
              </div>

              <p>{proyecto.descripcion}</p>
              <a href={proyecto.enlace} target="_blank" rel="noopener noreferrer">
                <p>Ver proyecto</p>
              </a>
            </div>
          );
        })}
      </div>
    </section>
  );
};