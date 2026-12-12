import { Contacto } from "./front-end/componentes/Contacto";
import { CustomFooter } from "./front-end/componentes/CustomFooter";
import { CustomHeader } from "./front-end/componentes/CustomHeader";
import { MiHistoria } from "./front-end/componentes/MiHistoria";
import { Proyectos } from "./front-end/componentes/Proyectos";
import { Stack } from "./front-end/componentes/Stack";
import { Titulos } from "./front-end/componentes/Titulos";
import { misProyectos } from "./front-end/mock/proyectos.data";
import { miStack } from "./front-end/mock/stack.data";
import "./App.css"

export const Portafolio = () => {
  return (
    <div className="portafolio-layout">
      <CustomHeader url="/multimedia/portada.jpeg" urlLight="/multimedia/portadaBlanco.webp"/>
      <main>
        <MiHistoria url="/multimedia/miHistoria.mp4"/>
        <Proyectos proyectos={misProyectos} />
        <Stack tecnologia={miStack}/>
        <Titulos titulo="Formación y Titulos"
                      titulacion1="/documentos/AWS_Cloud_Quest_Cloud_Practitioner.pdf"
                      titulacion2="/documentos/practice question certified cloud practicioner.pdf" 
                      titulacion3="/documentos/docker.pdf"
                      titulacion4="/documentos/certificado_python_desde_cero.pdf"
                      titulacion5="/documentos/certificado_fundamentos_de_react.pdf"/>
        <Contacto />
      </main>
      <CustomFooter />
    </div>
  );
};