window.worldmap2d_example31_options = {
    startPointLat: 52.28,
    startPointLon: 8.85,
    zoom: 12
};

document.addEventListener('swac_worldmap2d_example31_complete', function () {
    const map = document.getElementById('worldmap2d_example31').swac_comp;
    const directory = '../../../data/visualisation/worldmap2d_3d/example24/';
    const areas = [
        {
            bounds: L.latLngBounds([52.22, 8.799999], [52.34, 8.9]),
            file: {name: 'North', url: directory + 'polygon1.geojson', zoomTo: false}
        },
        {
            bounds: L.latLngBounds([51.98, 8.74], [52.02, 8.84]),
            file: {name: 'South', url: directory + 'polygon5.geojson', zoomTo: false}
        }
    ];

    function updateModels() {
        const viewport = map.viewer.getBounds();
        const matches = areas.filter(area => viewport.intersects(area.bounds));
        for (const area of areas) {
            if (matches.includes(area)) {
                map.loadModelFile(area.file);
            } else if (area.file.loaded) {
                map.removeModelFile(area.file.name);
            }
        }
        document.getElementById('viewport_areas').textContent =
            matches.map(area => area.file.name).join(', ') || 'None';
    }

    map.viewer.on('moveend', updateModels);
    // A previous request may finish after the user has left its area.
    map.viewer.on('overlayadd', () => queueMicrotask(updateModels));
    function enableView(id, bounds) {
        const button = document.getElementById(id);
        button.addEventListener('click', () => map.viewer.fitBounds(bounds));
        button.disabled = false;
    }

    enableView('viewport_north', areas[0].bounds);
    enableView('viewport_south', areas[1].bounds);
    enableView('viewport_all', L.latLngBounds([]).extend(areas[0].bounds).extend(areas[1].bounds));
    updateModels();
}, {once: true});
