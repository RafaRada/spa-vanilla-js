import { loadHTML } from '../utils/helpers.js';
import { getCharacters } from '../services/api.js';
import { characterCard } from '../components/characterCard.js';


const API_URL = 'https://rickandmortyapi.com';
const container = document.getElementById('localidades-container');

async function cargarLocalidades() {
    try {
        const respuesta = await fetch(API_URL);
        const datos = await respuesta.json();
        renderizarLocalidades(datos.results);
    } catch (error) {
        container.innerHTML = '<p>Error al cargar los datos.</p>';
    }
}

function renderizarLocalidades(localidades) {
    container.innerHTML = '';
    localidades.forEach(loc => {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'card';
        tarjeta.innerHTML = `
            <h3>${loc.name}</h3>
            <p><strong>Tipo:</strong> ${loc.type}</p>
            <p><strong>Dimensión:</strong> ${loc.dimension}</p>
        `;
        container.appendChild(tarjeta);
    });
}

cargarLocalidades();
