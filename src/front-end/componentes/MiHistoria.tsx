import "../estilos/miHistoria.css"

interface MiHistoria{
    url: string;
}

export const MiHistoria = ({url}:MiHistoria) => {
  return (
   <section className="mi-historia" id="historia">
        <div className="panel-izquierdo">
            <h1>Mi Historia</h1>
            <p>Descubrí que a través del desarrollo puedo transformar problemas cotidianos en soluciones reales y eficientes.</p>
            <p>Mi camino en la programación acaba de empezar, pero la motivación por construir herramientas que aporten un valor, es lo que alimenta mi motivación. Me apasiona analizar la lógica detrás de cada reto, optimizar procesos y diseñar aplicaciones desde cero.</p>
            <p>Actualmente me centro en dominar el desarrollo Full-Stack, creando interfaces fluidas y arquitecturas robustas. Disfruto de cada proyecto que realizo, entendiendo que cada error es solo un paso más hacia una solución más limpia y escalable.</p>
            <p>Mirando hacia el futuro, mi objetivo es ir más allá del Software. Tengo una gran curiosidad y muchas ganas de profundizar en áreas críticas del sector tecnológico, explorando a fondo la ciberseguridad, la arquitectura de hardware, la computación en la nube (Cloud Computing) y la integración de agentes de Inteligencia Artificial.</p>
        </div>

        <div className="panel-derecho">
            <video src={url}  controls/>
        </div>
    </section>
  )
}
