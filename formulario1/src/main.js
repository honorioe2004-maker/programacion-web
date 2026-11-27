import './style.css'
import './style.css';

const formulario = document.querySelector('#formularioRegistro');
const estadoEnvio = document.querySelector('#estadoEnvio');

formulario.addEventListener('submit', (event) => {
  event.preventDefault();

  const nombre = document.querySelector('#nombre').value.trim();
  const apellido = document.querySelector('#apellido').value.trim();

  const radioMarcado = document.querySelector('input[name="modalidad"]:checked');
  const modalidad = radioMarcado ? radioMarcado.value : '';

  const checkboxesMarcados = document.querySelectorAll('input[name="tecnologias"]:checked');
  const tecnologias = Array.from(checkboxesMarcados).map((item) => item.value);

  const carrera = document.querySelector('#carrera').value;
  const comentarios = document.querySelector('#comentarios').value.trim();

  const datosUsuario = {
    nombre,
    apellido,
    modalidad,
    tecnologias,
    carrera,
    comentarios,
  };

  console.log('Objeto capturado del formulario:', datosUsuario);

  // Muestra una confirmación visual elegante en pantalla
  estadoEnvio.classList.remove('oculto');
});
