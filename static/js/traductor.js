document.addEventListener('DOMContentLoaded', function () {
    var idiomaActual = localStorage.getItem('idiomaSJR') || 'es';
    var botonIdioma = document.getElementById('btn-idioma');

    function aplicarIdioma(idioma) {
        var elementos = document.querySelectorAll('[data-es][data-en]');
        for (var i = 0; i < elementos.length; i++) {
            var el = elementos[i];
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = el.getAttribute('data-' + idioma);
            } else {
                el.textContent = el.getAttribute('data-' + idioma);
            }
        }
        if (botonIdioma) {
            botonIdioma.textContent = (idioma === 'es') ? '🌐 English' : '🌐 Español';
        }
        document.documentElement.lang = idioma;
    }

    aplicarIdioma(idiomaActual);

    if (botonIdioma) {
        botonIdioma.addEventListener('click', function () {
            idiomaActual = (idiomaActual === 'es') ? 'en' : 'es';
            localStorage.setItem('idiomaSJR', idiomaActual);
            aplicarIdioma(idiomaActual);
        });
    }
});