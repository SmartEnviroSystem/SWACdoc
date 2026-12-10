window['dataselect_example6_options'] = {
    showAttribute: false,
    showPeriod: true,
    // No from and till, only the unit with the arrows
    showPeriodInputs: false,
    periodUnits: ['day', 'month', 'year'],
    // The current month is preset
    periodUnit: 'month'
};

// Fired by the arrows and by changing the unit
document.addEventListener('submit', function (evt) {
    if (evt.target.id !== 'dataselect_example6_form')
        return;
    evt.preventDefault();
    let selection = document.querySelector('#dataselect_example6').swac_comp.getSelection();
    let shown = selection ? {name: selection.name, from: selection.from, to: selection.to, unit: selection.unit} : null;
    document.querySelector('#dataselect_example6_output').textContent = 'Submitted:\n' + JSON.stringify(shown, null, 2);
});
