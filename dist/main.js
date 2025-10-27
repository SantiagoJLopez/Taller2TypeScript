import { Serie } from './serie.js';
import { series } from './data.js';
var body = document.getElementById('cuerpoSeries');
var totalTemporadas = document.getElementById("promedioTemporadas");
var carta = document.getElementById('cartaSerie');
cargarSeries(series);
totalTemporadas.innerHTML = "".concat(getPromedioTemporadas(series).toFixed(2));
function cargarSeries(seriesList) {
    console.log('Cargando lista de series (punto 1): ');
    seriesList.forEach(function (serie) {
        var trElement = document.createElement("tr");
        trElement.innerHTML = "\n      <th scope=\"row\">".concat(serie.id, "</th>\n      <td class=\"serie-name\" >").concat(serie.nombre, "</td>\n      <td>").concat(serie.canal, "</td>\n      <td>").concat(serie.temporadas, "</td>\n    ");
        var nameCell = trElement.querySelector('.serie-name');
        nameCell.style.cursor = "pointer";
        nameCell.addEventListener('click', function () { return crearCarta(serie); });
        body.appendChild(trElement);
    });
}
function getPromedioTemporadas(seriesList) {
    console.log('Calculando promedio de temporadas (punto 2): ');
    if (seriesList.length == 0)
        return 0;
    var totalSeasons = 0;
    seriesList.forEach(function (serie) {
        return totalSeasons += serie.temporadas;
    });
    return totalSeasons / seriesList.length;
}
function crearCarta(serie) {
    console.log('Creando carta: ');
    var carta = document.getElementById("cartaSerie");
    carta.innerHTML = "\n        <div class=\"card\" style=\"width: 18rem;\">\n        <img scr=\"".concat(serie.imagen, "\" alt=\"N/A\">\n            <div class=\"card-body\">\n                <h5 class=\"card-title\">").concat(serie.nombre, "</h5>\n                <p class=\"card-text\">").concat(serie.descripcion, "</p>\n                <a href=\"").concat(serie.enlace, "\" class=\"btn btn-primary\">Ver Serie</a>\n            </div>\n        </div>\n    ");
}
//# sourceMappingURL=main.js.map