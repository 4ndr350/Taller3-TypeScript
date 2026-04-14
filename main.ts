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
        tr.addEventListener('click', () => {
            renderSerieDetail(serie);
        });
        tbody.appendChild(tr);
    }
}

function renderSerieDetail(serie: Serie): void {
    const detail = document.getElementById('serie-detail') as HTMLDivElement;
    detail.innerHTML = `
        <div class="card">
            <img src="${serie.poster}" class="card-img-top" alt="${serie.name}">
            <div class="card-body">
                <h5 class="card-title">${serie.name}</h5>
                <h6 class="card-subtitle mb-2 text-muted">${serie.channel}</h6>
                <p class="card-text">${serie.description}</p>
                <ul class="list-group list-group-flush mb-3">
                    <li class="list-group-item"><strong>ID:</strong> ${serie.id}</li>
                    <li class="list-group-item"><strong>Temporadas:</strong> ${serie.seasons}</li>
                </ul>
                <a href="${serie.webpage}" target="_blank" class="btn btn-primary">Ver sitio oficial</a>
            </div>
        </div>
    `;
}

function calculateAverageSeasons(seriesList: Serie[]): number {
    const totalSeasons = seriesList.reduce((sum, serie) => sum + serie.seasons, 0);
    return totalSeasons / seriesList.length;
}

document.getElementById('seasons-average')!.textContent = calculateAverageSeasons(series).toFixed(2);

renderSeriesInTable(series);
