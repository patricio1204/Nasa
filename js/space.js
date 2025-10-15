document.getElementById('btnBuscar').addEventListener('click', function() {
    const query = document.getElementById('inputBuscar').value.trim();
    if (query === '') {
        alert('Por favor, ingresa un término de búsqueda.');
        return;
    }

    const url = `https://images-api.nasa.gov/search?q=${encodeURIComponent(query)}`;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            const contenedor = document.getElementById('contenedor');
            contenedor.innerHTML = ''; // Limpiar resultados anteriores

            if (data.collection && data.collection.items && data.collection.items.length > 0) {
                let rowDiv = null;
                let count = 0;
                data.collection.items.forEach(item => {
                    if (count % 3 === 0) {
                        rowDiv = document.createElement('div');
                        rowDiv.className = 'row mb-4';
                        contenedor.appendChild(rowDiv);
                    }
                    const title = item.data[0].title || 'Sin título';
                    const description = item.data[0].description || 'Sin descripción';
                    const date = item.data[0].date_created ? new Date(item.data[0].date_created).toLocaleDateString() : 'Fecha no disponible';
                    const imageUrl = item.links && item.links[0] ? item.links[0].href : '';

                    const itemDiv = document.createElement('div');
                    itemDiv.className = 'col-md-4';
                    itemDiv.innerHTML = `
                        <div class="card h-100 d-flex flex-column">
                            ${imageUrl ? `<img src="${imageUrl}" class="card-img-top" alt="${title}" style="height: 200px; object-fit: cover;">` : '<div class="card-img-top bg-secondary text-white d-flex align-items-center justify-content-center" style="height: 200px;">Imagen no disponible</div>'}
                            <div class="card-body flex-grow-1" style="overflow-y: auto; max-height: 200px;">
                                <h5 class="card-title">${title}</h5>
                                <p class="card-text">${description}</p>
                                <p class="card-text"><small class="text-muted">Fecha: ${date}</small></p>
                            </div>
                        </div>
                    `;
                    rowDiv.appendChild(itemDiv);
                    count++;
                });
            } else {
                contenedor.innerHTML = '<p>No se encontraron imágenes para la búsqueda.</p>';
            }
        })
        .catch(error => {
            console.error('Error al realizar la búsqueda:', error);
            document.getElementById('contenedor').innerHTML = '<p>Error al cargar las imágenes. Inténtalo de nuevo.</p>';
        });
});
