window['mediapreview_example5_options'] = {
    filteractive: false,
    pagePlayInterval: 1000
};

document.addEventListener('DOMContentLoaded', function () {
    let getComp = function () {
        return document.getElementById('mediapreview_example5').swac_comp;
    };
    // Call the functions of the component
    document.getElementById('mediapreview_example5_form').addEventListener('submit', function (evt) {
        evt.preventDefault();
        getComp().showTimepoint(document.getElementById('mediapreview_example5_timepoint').value);
    });
    document.getElementById('mediapreview_example5_back').addEventListener('click', function () {
        getComp().jump(-1);
    });
    document.getElementById('mediapreview_example5_fwd').addEventListener('click', function () {
        getComp().jump(1);
    });
    document.getElementById('mediapreview_example5_play').addEventListener('click', function () {
        getComp().play();
    });
    document.getElementById('mediapreview_example5_pause').addEventListener('click', function () {
        getComp().pause();
    });

    // React on the events of the component
    let log = function (text) {
        let logElem = document.getElementById('mediapreview_example5_log');
        logElem.textContent = new Date().toLocaleTimeString() + '  ' + text + '\n' + logElem.textContent;
    };
    document.addEventListener('swac_mediapreview_example5_mediapreview_page', function (evt) {
        let detail = evt.detail;
        log('page: ' + detail.sets.length + ' media from ' + detail.start.toLocaleTimeString()
                + ' to ' + detail.end.toLocaleTimeString());
    });
    document.addEventListener('swac_mediapreview_example5_mediapreview_select', function (evt) {
        log('select: medium ' + evt.detail.set.id + ' from ' + new Date(evt.detail.set.ts).toLocaleTimeString());
    });
    document.addEventListener('swac_mediapreview_example5_mediapreview_play', function (evt) {
        log('play: ' + (evt.detail.playing ? 'started' : 'stopped'));
    });
});
