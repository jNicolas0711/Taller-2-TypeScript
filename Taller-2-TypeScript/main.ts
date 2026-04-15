console.log(document.getElementById("series"));

import { serie, series } from './data.js';


document.addEventListener("DOMContentLoaded", () => {

  const seriesT: HTMLElement = document.getElementById('series')!;

  function renderSeriesInTable(series: serie[]): void {
      series.forEach(c => {
        let trElement = document.createElement("tr");
        trElement.innerHTML = `<td>${c.id}</td>
                               <td>${c.nombre}</td>
                               <td>${c.canal}</td>
                               <td>${c.temporadas}</td>`;
        trElement.addEventListener("click", () => showDetail(c));
        seriesT.appendChild(trElement);
      });
  }

  function calculateAverage(series: serie[]): void{
    let suma = 0;
    series.forEach(c => suma += c.temporadas);
    let average = suma / series.length;

    let tr = document.createElement("tr");
    tr.innerHTML = `<td colspan="3"><strong>Promedio temporadas</strong></td>
    <td><strong>${average.toFixed(2)}</strong></td>`;
    seriesT.appendChild(tr);
  }

  function showDetail(serie: serie): void {
    console.log("Mostrando:", serie.nombre);
    
    const img = document.getElementById("image-card") as HTMLImageElement;
    const detalle = document.getElementById("detail")!.textContent = serie.detalle;
    img.src = serie.img;
  }

  renderSeriesInTable(series);
  calculateAverage(series);

});
