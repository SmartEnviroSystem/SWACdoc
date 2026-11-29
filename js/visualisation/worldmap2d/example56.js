window['worldmap2d_example56_options'] = {
    // Map section with all locations of the datasource
    startPointLat: 52.19,
    startPointLon: 8.77,
    zoom: 10,
    plugins: new Map([
        ['Timeline', {
                id: 'Timeline',
                active: true
            }
        ]
    ])
};
// Plugins options
window['Timeline_worldmap2d_example56_options'] = {
    tsAttr: 'measuredate' // Name of the attribute that contains time data
    // No startTS and endTS, they are taken from the datasource
};

// Get the first and the last timepoint of the datasource
async function showTimeBounds() {
    let comp = document.querySelector('#worldmap2d_example56').swac_comp;
    let bounds = await comp.loadTimeBounds('measuredate');
    // null means there are no datasets with time information
    document.querySelector('#example56_bounds').innerHTML = bounds
            ? bounds.start.toLocaleString() + ' - ' + bounds.end.toLocaleString()
            : 'no time information';
}
