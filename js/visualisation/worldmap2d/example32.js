window['worldmap2d_example32_options'] = {
    modelFiles: [{
        name: 'Weather snapshot (Open-Meteo)',
        url: '../../../data/visualisation/worldmap2d_3d/example26/weather.geojson',
        datacaptionProperty: 'name',
        zoomTo: true,
        iconRotateProperty: 'wind_deg',
        iconAnimationName: 'worldmap2d_moveanimation',
        iconAnimationSpeed: '30 - {wind_kmh}/2'
    }]
};
