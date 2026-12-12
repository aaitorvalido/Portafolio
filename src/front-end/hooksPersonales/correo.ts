const usuario = ['aitor', 'valido', 'gonzalez'];
const dominio = ['gmail', 'com'];

export const obtenerCorreo = () =>
  usuario.join('') + String.fromCharCode(64) + dominio.join('.');