import {Serie} from './serie.js';
import {series} from './data.js';

let body: HTMLElement = document.getElementById('cuerpoSeries')!;
const totalTemporadas: HTMLElement = document.getElementById("promedioTemporadas")!;
let carta: HTMLElement = document.getElementById('cartaSerie')!;

cargarSeries(series);
totalTemporadas.innerHTML = `${getPromedioTemporadas(series).toFixed(2)}`;

function cargarSeries(seriesList: Serie[]): void {
  console.log('Cargando lista de series (punto 1): ');
  seriesList.forEach((serie) => {
    let trElement = document.createElement("tr");
    trElement.innerHTML = `
      <th scope="row">${serie.id}</th>
      <td class="serie-name" >${serie.nombre}</td>
      <td>${serie.canal}</td>
      <td>${serie.temporadas}</td>
    `;
    const nameCell: HTMLTableCellElement = trElement.querySelector('.serie-name')!;
    nameCell.style.cursor = "pointer";
    nameCell.addEventListener('click', () => crearCarta(serie));
    body.appendChild(trElement);
  });
}

function getPromedioTemporadas(seriesList: Serie[]): number {
  console.log('Calculando promedio de temporadas (punto 2): ');
  if (seriesList.length == 0) return 0;
  let totalSeasons = 0;
  seriesList.forEach((serie) => 
    totalSeasons += serie.temporadas
    );
  return totalSeasons / seriesList.length;
}

function crearCarta(serie: Serie): void {
    console.log('Creando carta: ');
    const carta = document.getElementById("cartaSerie")!;

    carta.innerHTML = `
        <div class="card" style="width: 18rem;">
        <img scr="${serie.imagen}" alt="N/A">
            <div class="card-body">
                <h5 class="card-title">${serie.nombre}</h5>
                <p class="card-text">${serie.descripcion}</p>
                <a href="${serie.enlace}" class="btn btn-primary">Ver Serie</a>
            </div>
        </div>
    `;
}