import { useState, type ChangeEvent, type FormEvent } from 'react';
import { enviarMensajeContacto, type ContactoPayload } from '../../back-end/contacto.service';
import { obtenerCorreo } from './correo';

type EstadoEnvio = 'idle' | 'enviando' | 'enviado' | 'error';

const INITIAL_FORM: ContactoPayload = {
  name: '',
  email: '',
  message: '',
};

export const useContacto = () => {
  const [formData, setFormData] = useState<ContactoPayload>(INITIAL_FORM);
  const [estado, setEstado] = useState<EstadoEnvio>('idle');
  const [copiado, setCopiado] = useState(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCopiar = () => {
    navigator.clipboard.writeText(obtenerCorreo());
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setEstado('enviando');

    try {
      await enviarMensajeContacto(formData);
      setEstado('enviado');
      setFormData(INITIAL_FORM);
    } catch {
      setEstado('error');
    }
  };

  return {
    formData,
    estado,
    copiado,
    handleChange,
    handleCopiar,
    handleSubmit,
  };
};