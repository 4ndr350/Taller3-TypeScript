import { Serie } from './serie.js';
import { series } from './data.js';

function renderSeriesInTable(seriesList: Serie[]): void {
    const tbody = document.getElementById('series-tbody') as HTMLTableSectionElement;
    tbody.innerHTML = '';

    for (const serie of seriesList) {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${serie.id}</td>
            <td>${serie.name}</td>
            <td>${serie.channel}</td>
            <td>${serie.seasons}</td>
            <td>${serie.description}</td>
            <td><a href="${serie.webpage}" target="_blank">Ver</a></td>
            <td><img src="${serie.poster}" alt="${serie.name}" width="100"></td>
        `;
        tbody.appendChild(tr);
    }
}

function calculateAverageSeasons(seriesList: Serie[]): number {
    const totalSeasons = seriesList.reduce((sum, serie) => sum + serie.seasons, 0);
    return totalSeasons / seriesList.length;
}

document.getElementById('seasons-average')!.textContent = calculateAverageSeasons(series).toFixed(2);

renderSeriesInTable(series);
