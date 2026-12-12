import axios from 'axios';

export interface ContactoPayload {
  name: string;
  email: string;
  message: string;
}

const formspreeApi = axios.create({
  baseURL: import.meta.env.VITE_FORMSPREE_URL,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

export const enviarMensajeContacto = async (datos: ContactoPayload) => {
  const response = await formspreeApi.post('', datos);
  return response.data;
};