import { useState } from 'react';
import { useContacto } from '../hooksPersonales/useContacto';
import { obtenerCorreo } from '../hooksPersonales/correo';
import '../estilos/contacto.css';

export const Contacto = () => {
  const { formData, estado, copiado, handleChange, handleCopiar, handleSubmit } = useContacto();
  const [visible, setVisible] = useState(false);

  return (
    <section className="contacto" id="contacto">
      <div className="panel-izquierdo">
        <h1>¿Hablamos?</h1>
        <p>
          Estoy disponible para proyectos freelance, colaboraciones y posiciones full-time.
          Envíame un mensaje y te responderé lo antes posible.
        </p>

        <nav>
          {visible ? obtenerCorreo() : '••••••••@••••.com'}
          <button type="button" onClick={visible ? handleCopiar : () => setVisible(true)}>
            {!visible ? 'Mostrar' : copiado ? '¡Copiado!' : 'Copiar'}
          </button>
        </nav>

        <img
          src="/multimedia/saludo.gif"
          alt="Aitor saludando"
          className="contacto-gif gif-oscuro"
        />
        <img
          src="/multimedia/saludo2.gif"
          alt="Aitor saludando"
          className="contacto-gif gif-claro"
        />
      </div>

      <div className="panel-derecho">
        <form onSubmit={handleSubmit}>
          <label>
            Nombre
            <input
              type="text"
              name="name"
              placeholder="Tu nombre o empresa"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Correo electrónico
            <input
              type="email"
              name="email"
              placeholder="tucorreo@ejemplo.com"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </label>

          <label>
            Mensaje
            <textarea
              name="message"
              placeholder="¿En qué te puedo ayudar?"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </label>

          <button type="submit" disabled={estado === 'enviando'}>
            {estado === 'enviando' ? 'Enviando...' : 'Enviar mensaje ↗'}
          </button>

          {estado === 'enviado' && (
            <p className="mensaje-estado mensaje-exito">
              Mensaje enviado correctamente. ¡Gracias por escribir!
            </p>
          )}
          {estado === 'error' && (
            <p className="mensaje-estado mensaje-error">
              Hubo un error al enviar el mensaje. Inténtalo de nuevo.
            </p>
          )}
        </form>
      </div>
    </section>
  );
};