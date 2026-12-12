import '../estilos/customFooter.css';

export const CustomFooter = () => {
  return (
    <footer className="custom-footer">
      <span className="footer-watermark" aria-hidden="true">AV</span>

      <div className="footer-redes">
        <h4>Redes</h4>
        <p>
          Aparte de estudiante soy divulgador, creo contenido en base a lo que voy
          aprendiendo y lo comparto con la comunidad.
        </p>

        <ul className="footer-social-list">
          <li>
            <a
              href="https://github.com/aaitorvalido"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/svg/github.svg" alt="GitHub" className="svg-negro" />
            </a>
          </li>
          <li>
            <a
              href="https://www.linkedin.com/in/aitor-valido-gonzalez-b5601b415/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/svg/linkedin.svg" alt="LinkedIn" className="svg-linkedin" />
            </a>
          </li>
          <li>
            <a
              href="https://www.instagram.com/aitor_code/"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/svg/instagram.svg" alt="Instagram" />
            </a>
          </li>
          <li>
            <a
              href="https://www.tiktok.com/@aitorcode"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/svg/tiktok.svg" alt="TikTok" className="svg-negro" />
            </a>
          </li>
          <li>
            <a
              href="https://www.youtube.com/@aitorcode"
              target="_blank"
              rel="noopener noreferrer"
            >
              <img src="/svg/youtube.svg" alt="YouTube" />
            </a>
          </li>
        </ul>
      </div>

      <div className="footer-contenido">
        <p>© {new Date().getFullYear()} Aitor Valido</p>
      </div>
    </footer>
  );
};