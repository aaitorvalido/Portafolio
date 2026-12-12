import type { StackTecnologia } from "../interface/stack.interface";
import "../estilos/stack.css"

interface Stack{
    tecnologia:StackTecnologia[];
}

export const Stack = ({tecnologia}:Stack) => {
  return (
    <div className="tecnologias" id="stack">

    <h4>Stack Tecnológico</h4>

        <div className="stack-columna">
            <h6>Front-end</h6>
            {
                tecnologia.slice(0,5).map((tecnologia)=>(
                    <div key={tecnologia.id} className="stack-item">
                        <img src={tecnologia.imagen} alt={tecnologia.nombre}></img>
                        <p>{tecnologia.nombre}</p>
                    </div>
                ))
            }
            </div>
        
            <div className="stack-columna">
                 <h6>Back-end</h6>
            {
                tecnologia.slice(5,10).map((tecnologia)=>(
                    <div key={tecnologia.id} className="stack-item">
                        <img src={tecnologia.imagen} alt={tecnologia.nombre}></img>
                        <p>{tecnologia.nombre}</p>
                    </div>
                ))
            }

            </div>

            <div className="stack-columna">
                    <h6>DEVOPS</h6>
            {
                tecnologia.slice(10,15).map((tecnologia)=>(
                    <div key={tecnologia.id} className="stack-item">
                        <img  src={tecnologia.imagen}
                            alt={tecnologia.nombre}
                            className={
                                tecnologia.nombre === 'Git/Github' || tecnologia.nombre === 'Vercel' ? 'svg-negro' : ''
                            }
                        />
                        <p>{tecnologia.nombre}</p>
                    </div>
                ))
            }
            </div>

    </div>
  )
}
