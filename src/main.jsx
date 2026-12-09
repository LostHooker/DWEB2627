// StrictMode ayuda a detectar problemas durante el desarrollo.
import { StrictMode } from 'react';
// createRoot conecta React con un elemento real de la página (el DOM).
import { createRoot } from 'react-dom/client';
// App es el componente que describe la interfaz de este primer paso.
import App from './App.jsx';
import * as apiFestival from './utils/apiFestival.js';
// Importar el CSS aplica estos estilos a la página.
import './index.css';

// Buscamos el contenedor declarado en index.html y creamos una raíz de React.
const root = createRoot(document.getElementById('root'));

const datosPagina = {};


if (window.location.pathname === '/') {
    const [grupos, agenda] = await Promise.all([
        apiFestival.listarGrupos(),
        apiFestival.listarAgenda(),
    ]);

    datosPagina.cifras = {
        grupos: grupos.length,
        actuaciones: agenda.actuaciones.length,
        fechas: agenda.fechas.length,
        escenarios: agenda.escenarios.length,
    };
}

if (window.location.pathname === '/cartel') {
    datosPagina.grupos = await apiFestival.listarGrupos();
}
if (window.location.pathname === '/detalle') {
    const parametros = new URLSearchParams(window.location.search);
    const id = parametros.get('id');
    datosPagina.grupo = null;
    datosPagina.actuaciones = [];

    if (id) {
        const grupo = await apiFestival.obtenerGrupo(id);
        datosPagina.grupo = grupo;

        if (grupo !== null) {
            const agenda = await apiFestival.listarAgenda();
            datosPagina.actuaciones = agenda.actuaciones;
        }
    }
}

if (window.location.pathname === '/agenda') {
    datosPagina.agenda = await apiFestival.listarAgenda();
}

root.render(
    <StrictMode>
        <App datosPagina={datosPagina} />
    </StrictMode>
);
