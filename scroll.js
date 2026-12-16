// Muestra "scroll right" cuando quedan imagenes fuera de vista hacia la derecha.
(function () {
    var hint = document.createElement('button');
    hint.type = 'button';
    hint.textContent = 'scroll right ' + String.fromCharCode(8594);
    hint.style.cssText = 'position:fixed;left:calc(50% + 131px);transform:translateX(-50%);z-index:20;' +
        'background:rgba(255,255,255,0.9);color:#000;border:1px solid #000;border-radius:20px;' +
        'padding:11px 22px;font:15px Verdana,Arial,sans-serif;cursor:pointer;' +
        'opacity:0;visibility:hidden;transition:opacity .3s,visibility .3s;';
    hint.onclick = function () {
        window.scrollBy({ left: window.innerWidth * 0.7, behavior: 'smooth' });
    };
    function update() {
        // justo debajo de las imagenes, sin salirse de la ventana
        var t = document.querySelector('table');
        var max = window.innerHeight - hint.offsetHeight - 16;
        hint.style.top = Math.min(t ? t.getBoundingClientRect().bottom + 20 : max, max) + 'px';
        var el = document.scrollingElement || document.documentElement;
        var more = el.scrollWidth - el.clientWidth - el.scrollLeft > 40;
        hint.style.opacity = more ? '1' : '0';
        hint.style.visibility = more ? 'visible' : 'hidden';
    }
    document.body.appendChild(hint);
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('load', update);
    if (window.ResizeObserver) new ResizeObserver(update).observe(document.body);
    // los videos e imagenes cambian el ancho al cargar
    document.addEventListener('load', update, true);
    document.addEventListener('loadedmetadata', update, true);
    update();
})();
