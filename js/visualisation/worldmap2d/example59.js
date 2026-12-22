window['worldmap2d_example59_options'] = {
    startPointLat: 47.95,
    startPointLon: 11.98,
    zoom: 10,
    datadescription: '#worldmap2d_datadescription_example59',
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
window['Timeline_worldmap2d_example59_options'] = {
    tsAttr: 'ts', // Name of the attribute that contains time data
    loadTimepoints: true, // Load only the data of the chosen timepoint
    rangeSelect: true // The user can limit the timeline to a time range
};
