window['charts_example12_options'] = {
    // Every value of device is a row, every set is a bar
    xAxisAttrName: 'device',
    // period holds [from, to]
    yAxisAttrNames: ['period'],
    sourceColors: {
        '../../../data/visualisation/charts/example12.json_period': '#2ca02c'
    },
    plugins: new Map([
        ['Barchart', {id: 'Barchart', active: true}]
    ])
};

window['Barchart_charts_example12_options'] = {
    // Horizontal bars, the time runs along the scale x_period
    indexAxis: 'y',
    // Flat chart for few rows
    aspectRatio: 5,
    legend: {display: false},
    scales: {
        // min and max are needed, otherwise the bars start the axis at 1970
        x_period: {type: 'time', position: 'top', min: '2026-01-01T00:00', max: '2027-01-01T00:00'}
    }
};
