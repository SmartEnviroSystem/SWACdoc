window['worldmap2d_example57_options'] = {
    startPointLat: 47.95,
    startPointLon: 11.98,
    zoom: 10,
    datadescription: '#worldmap2d_datadescription_example57',
    // Each value is the value of a satellite raster cell (see example 41)
    areaShape: 'rect',
    areaSizeDeg: [0.039964, 0.026815],
    areaOnly: true,
    areaStyle: {
        weight: 0,
        fillOpacity: 0.6
    },
    plugins: new Map([
        ['ColorSelect', {
                id: 'ColorSelect',
                active: true,
                colorAttr: 'VIS006',
                startOpened: true
            }
        ],
        ['DataShowModal', {
                id: 'DataShowModal',
                active: true
            }
        ],
        ['Timeline', {
                id: 'Timeline',
                active: true
            }
        ]
    ])
};
// Plugins options
window['Timeline_worldmap2d_example57_options'] = {
    tsAttr: 'ts', // Name of the attribute that contains time data
    animationStepSize: 60 * 30, // Every animation step is 30 minutes further
    animationTimeRange: 60 * 15 // Show data from 15 minutes before and after the chosen time
};
