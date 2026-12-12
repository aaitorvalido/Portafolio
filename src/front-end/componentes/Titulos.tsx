import '../estilos/titulos.css';

interface Formacion {
    titulo: string;
    titulacion1: string;
    titulacion2: string;
    titulacion3: string;
    titulacion4: string;
    titulacion5:string;
}

export const Titulos = ({ titulo, titulacion1, titulacion2, titulacion3, titulacion4, titulacion5 }: Formacion) => {
  return (
    <div className="formacion" id='formacion'>
        <h1>{titulo}</h1>
        <div>
            <p>Cursando</p>
            <h2>Grado Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)</h2>
            <p>Especialización en creación de software, diseño de interfaces y lógica de datos multiplataforma.</p>
        </div>

        <a href={titulacion1}>
            <div>
                <p>Agosto 2026</p>
                <h2>AWS Cloud Quest: Cloud Practitioner</h2>
                <img src="/multimedia/aws-logo.png" alt="logo de amazon web services" />
                <p>Formación oficial y práctica de Amazon Web Services orientada a la resolución de problemas reales en la nube.</p>           
            </div>
        </a>
            
        <a href={titulacion2}>
            <div>
                <p>Agosto 2026</p>
                <h2>Preparación oficial: AWS Certified Cloud Practitioner</h2>
                <img src="/multimedia/aws-logo.png" alt="logo de amazon web services" />
                <p>Superación del set oficial de preguntas prácticas (CLF-C02) de AWS Training & Certification.</p>
            </div>
        </a>

        <a href={titulacion3}>
            <div>
                <p>Mayo 2026</p>
                <h2>Introducción a Docker para principiantes</h2>
                <img src="/multimedia/docker.png" alt="logo de docker" />
                <p>Formación orientada a la creación, despliegue y orquestación de contenedores en entornos de desarrollo local.</p>
            </div>
        </a>

        <a href={titulacion4}>
            <div>
                <p>Noviembre 2026</p>
                <h2>Python</h2>
                <img src="/multimedia/python.jpg" alt="python logo" />
                <p>Curso de fundamentos en Python desde cero.</p>
            </div>
        </a>

         <a href={titulacion5}>
            <div>
                <p>Noviembre 2026</p>
                <h2>React</h2>
                <img src="/svg/react.svg" alt="React logo" />
                <p>Curso de fundamentos de React.</p>
            </div>
        </a>
    </div>
  );
};