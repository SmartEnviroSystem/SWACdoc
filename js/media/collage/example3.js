window['collage_example3_options'] = {
    // Show all images of the example data at once
    pageSize: 201
};

// Show the images beginning at the timepoint from the form
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('collage_example3_form').addEventListener('submit', function (evt) {
        evt.preventDefault();
        let timepoint = document.getElementById('collage_example3_timepoint').value;
        document.getElementById('collage_example3').swac_comp.showTimepoint(timepoint);
    });
});
