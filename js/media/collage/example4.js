/*
 * Builds the collage of example 4 from the form values.
 * The options are given as URL parameters collage_example4_<option>, SWAC applies them automatically.
 * This script must be included at the end of the page, so that it runs before SWAC creates the component.
 */
const collage_example4_sources = {
    file: {
        from: '../../../data/media/collage/example1/skyimages.json',
        wheres: ['order=ts,ASC'],
        hasTimestamp: true,
        hint: '201 sky images with timestamp from a JSON file.'
    },
    nots: {
        from: '../../../data/media/collage/example2/skyimages.json',
        wheres: [],
        hasTimestamp: false,
        hint: '60 sky images without timestamp, ordered by their id.'
    }
};
const collage_example4_optnames = ['mode', 'pageSize', 'jumpSeconds', 'jumpImages', 'playInterval'];

(function () {
    let params = new URLSearchParams(window.location.search);
    let sourceName = collage_example4_sources[params.get('source')] ? params.get('source') : 'file';
    let source = collage_example4_sources[sourceName];

    // Without values from the form the page starts with all images of the file
    let startOptions = params.has('source') || params.has('collage_example4_pageSize') ? {} : {pageSize: 201};
    window['collage_example4_options'] = Object.assign({}, startOptions);
    let shownOptions = Object.assign({}, startOptions);
    for (let curName of collage_example4_optnames) {
        let value = params.get('collage_example4_' + curName);
        if (value)
            shownOptions[curName] = isNaN(value) ? value : Number(value);
    }

    let wheres = source.wheres.concat('size=' + (shownOptions.pageSize || 20));
    let swa = 'Collage FROM ' + source.from + ' WHERE ' + wheres.join(' AND ');
    document.getElementById('collage_example4').setAttribute('swa', swa);

    // Fill the form with the actual values
    let form = document.getElementById('collage_example4_form');
    form.elements['source'].value = sourceName;
    for (let curName of collage_example4_optnames) {
        if (shownOptions[curName] !== undefined)
            form.elements['collage_example4_' + curName].value = shownOptions[curName];
    }

    // Explain the datasource and switch off the jump field it does not use
    function showSource(name) {
        let curSource = collage_example4_sources[name];
        document.getElementById('collage_example4_source_hint').textContent = curSource.hint;
        form.elements['collage_example4_jumpSeconds'].disabled = !curSource.hasTimestamp;
        document.getElementById('collage_example4_jumpSeconds_off').hidden = curSource.hasTimestamp;
        form.elements['collage_example4_jumpImages'].disabled = curSource.hasTimestamp;
        document.getElementById('collage_example4_jumpImages_off').hidden = !curSource.hasTimestamp;
    }
    showSource(sourceName);
    form.elements['source'].addEventListener('change', function () {
        showSource(form.elements['source'].value);
    });

    // Leave empty fields out of the URL, so that the defaults are used
    form.addEventListener('submit', function () {
        for (let curElem of form.elements) {
            if (curElem.name && !curElem.value)
                curElem.disabled = true;
        }
    });

    // Show the code for the chosen configuration
    let optLines = Object.keys(shownOptions).map(name => '        ' + name + ': ' + JSON.stringify(shownOptions[name]).replaceAll('"', "'"));
    let codeElem = document.getElementById('collage_example4_code');
    codeElem.textContent =
            '<div id="collage_example4" swa="' + swa + '"></div>\n\n'
            + '<script>\n'
            + (optLines.length ? '' : '    // All options use their default values\n')
            + "    window['collage_example4_options'] = {" + (optLines.length ? '\n' + optLines.join(',\n') + '\n    ' : '') + '};\n'
            + '</script>';

    // Highlight the code like the Coder component, as soon as it has loaded highlight.js
    document.addEventListener('swac_collage_example4_script_loaded', function () {
        if (window.hljs)
            hljs.highlightElement(codeElem);
    });
    document.getElementById('collage_example4_copy').addEventListener('click', function () {
        navigator.clipboard.writeText(codeElem.textContent);
    });
})();
