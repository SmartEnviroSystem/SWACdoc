window.multilanguage_translator_options = {
    showInNav: false
};

window.multilanguage_empty_options = {
    showWhenNoData: true,
    showWhenNoDataMsg: 'multilanguage_empty_nodata'
};

const examples = document.getElementById('multilanguage_examples');
const message = document.getElementById('multilanguage_message');
const count = document.getElementById('multilanguage_count');

const examplesReady = fetch('../../files/coder/concepts/multilanguage/placeholders.html.txt')
    .then(response => {
        if (!response.ok) {
            throw new Error('Could not load the placeholder examples');
        }
        return response.text();
    })
    .then(html => {
        examples.innerHTML = html;
    })
    .catch(error => {
        examples.textContent = error.message;
    });

function showMessage() {
    const language = window.swac?.lang;
    const phrase = language?.getTranslationForId('multilanguage_errors');
    if (phrase && count.reportValidity()) {
        message.textContent = language.replacePlaceholders(phrase, 'number', count.value);
    }
}

document.getElementById('multilanguage_show').addEventListener('click', showMessage);

document.addEventListener('swac_lang_loaded', async event => {
    const { lang } = event.detail;
    const { config, lang: language } = window.swac;
    await examplesReady;

    try {
        await language.loadTranslationFile(
            config.app_root + '/data/languages/MediaDemo', 'MediaDemo', lang
        );
    } catch (error) {
        document.getElementById('multilanguage_custom_label').textContent = String(error);
    }

    if (language.activeLang === lang) {
        language.translateAll(document);
        showMessage();
    }
});
