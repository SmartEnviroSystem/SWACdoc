document.addEventListener('swac_components_complete', function () {
    const description = document.getElementById('datadescription_example6').swac_comp;
    const table = document.getElementById('datadescription_example6_present').swac_comp;
    const row = table.getData()[table.options.fromName].getSet(1);
    const output = document.getElementById('nested_values');
    output.replaceChildren();
    for (const attribute of ['objval.pos', 'objval.neg']) {
        const value = description.getDescribedValue(row, attribute);
        const label = document.createElement('strong');
        label.textContent = description.getValueVisData(row, 'txt', null, attribute);
        label.style.color = description.getValueVisData(row, 'col', null, attribute);
        output.append(attribute + ': ' + value + ' → ', label, document.createElement('br'));
    }
});
