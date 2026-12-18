document.addEventListener('DOMContentLoaded', () => {
    // =========================================================
    // 1. DICCIONARIO DE IDIOMAS (ES / EN)
    // =========================================================
    const TEXTOS = {
        es: {
            theme_dark: 'Modo Oscuro',
            theme_light: 'Modo Claro',
            hero_title: '¿Dónde quieres comer o tomar algo hoy en Torrent?',
            hero_subtitle: 'Explora más de 120 bares, cafeterías y restaurantes reales de Torrent.',
            label_search: 'Nombre, calle o especialidad:',
            ph_search: 'Ej: Vedat, tapas, hamburguesa, Mascletá...',
            ph_filter_search: 'Ej: Vedat, tapas, parrilla...',
            label_budget: 'Presupuesto por persona:',
            opt_any_price: 'Cualquier precio',
            opt_price_1: 'Económico (1 - 10 €)',
            opt_price_2: 'Medio (10 - 20 €)',
            opt_price_3: 'Especial (20 - 30 €)',
            opt_price_4: 'Superior (30 - 40 €)',
            btn_search: 'Buscar locales',
            filter_title: 'Filtrar locales',
            label_price_range: 'Rango de precio:',
            opt_all_prices: 'Todos los precios',
            label_min_rating: 'Valoración mínima:',
            opt_any_rating: 'Cualquier nota',
            opt_rating_40: '4,0 ★ o más',
            opt_rating_45: '4,5 ★ o más',
            opt_rating_48: '4,8 ★ o más',
            label_sort: 'Ordenar por:',
            opt_sort_rating: 'Mejor valorados',
            opt_sort_reviews: 'Más reseñas',
            btn_clear: 'Limpiar filtros',
            results_heading: 'Locales en Torrent',
            loading_recs: 'Cargando recomendaciones...',
            searching_venues: 'Buscando locales en Torrent...',
            loading_detail: 'Cargando información del local...',
            back_results: '← Volver a los resultados',
            count_one: '1 establecimiento encontrado',
            count_many: (n) => `${n} establecimientos encontrados`,
            no_results: 'No hemos encontrado establecimientos con esos filtros en Torrent.',
            no_rating: 'Sin valoración',
            no_rating_yet: 'Sin valoraciones todavía',
            reviews_in_google: (n) => `(${n} reseñas en Google)`,
            price_label: 'Precio:',
            price_range_label: 'Rango de precio:',
            phone_label: 'Teléfono:',
            phone_na: 'No disponible en ficha',
            info_label: 'Información y reseña destacada:',
            no_id: 'No se ha especificado ningún establecimiento.',
            price_not_indicated: 'No indicado',
            no_extra_info: 'Sin información adicional',
            ask_venue: 'Consultar en local',
            view_detail: 'Ver ficha completa',
            open_maps: 'Abrir en Maps',
            open_maps_detail: 'Ver ubicación y reseñas en Google Maps',
            listen_card: 'Leer en voz alta',
            speech_lang: 'es-ES',
            speech_card: (nombre, nota, precio, detalles) =>
                `${nombre}. Valoración: ${nota}. Precio: ${precio}. ${detalles}`
        },
        en: {
            theme_dark: 'Dark Mode',
            theme_light: 'Light Mode',
            hero_title: 'Where do you want to eat or grab a drink in Torrent today?',
            hero_subtitle: 'Explore over 120 real bars, cafés and restaurants in Torrent.',
            label_search: 'Name, street or specialty:',
            ph_search: 'E.g. Vedat, tapas, burger, Mascletá...',
            ph_filter_search: 'E.g. Vedat, tapas, grill...',
            label_budget: 'Budget per person:',
            opt_any_price: 'Any price',
            opt_price_1: 'Budget (1 - 10 €)',
            opt_price_2: 'Mid-range (10 - 20 €)',
            opt_price_3: 'Special (20 - 30 €)',
            opt_price_4: 'Premium (30 - 40 €)',
            btn_search: 'Search venues',
            filter_title: 'Filter venues',
            label_price_range: 'Price range:',
            opt_all_prices: 'All prices',
            label_min_rating: 'Minimum rating:',
            opt_any_rating: 'Any rating',
            opt_rating_40: '4.0 ★ or higher',
            opt_rating_45: '4.5 ★ or higher',
            opt_rating_48: '4.8 ★ or higher',
            label_sort: 'Sort by:',
            opt_sort_rating: 'Highest rated',
            opt_sort_reviews: 'Most reviews',
            btn_clear: 'Clear filters',
            results_heading: 'Venues in Torrent',
            loading_recs: 'Loading recommendations...',
            searching_venues: 'Searching venues in Torrent...',
            loading_detail: 'Loading venue details...',
            back_results: '← Back to results',
            count_one: '1 venue found',
            count_many: (n) => `${n} venues found`,
            no_results: 'No venues found with those filters in Torrent.',
            no_rating: 'No rating',
            no_rating_yet: 'No ratings yet',
            reviews_in_google: (n) => `(${n} Google reviews)`,
            price_label: 'Price:',
            price_range_label: 'Price range:',
            phone_label: 'Phone:',
            phone_na: 'Not available',
            info_label: 'Info and featured review:',
            no_id: 'No venue specified.',
            price_not_indicated: 'Not specified',
            no_extra_info: 'No additional information',
            ask_venue: 'Check at venue',
            view_detail: 'View full profile',
            open_maps: 'Open in Maps',
            open_maps_detail: 'View location & reviews on Google Maps',
            listen_card: 'Read aloud',
            speech_lang: 'en-US',
            speech_card: (nombre, nota, precio, detalles) =>
                `${nombre}. Rating: ${nota}. Price: ${precio}. ${detalles}`
        }
    };

    const btnTema = document.getElementById('btn-tema');
    const selectIdioma = document.getElementById('select-idioma');
    let idiomaActual = localStorage.getItem('idioma') === 'en' ? 'en' : 'es';

    // Lectura en voz alta con la API nativa del navegador
    function leerTexto(texto) {
        if (!('speechSynthesis' in window)) return;
        window.speechSynthesis.cancel(); // Corta lecturas anteriores
        const utter = new SpeechSynthesisUtterance(texto);
        utter.lang = TEXTOS[idiomaActual].speech_lang;
        utter.rate = 1;
        window.speechSynthesis.speak(utter);
    }

    function actualizarTextoTema() {
        if (!btnTema) return;
        const dict = TEXTOS[idiomaActual];
        const esOscuro = document.documentElement.getAttribute('data-theme') === 'dark';
        btnTema.textContent = esOscuro ? dict.theme_light : dict.theme_dark;
    }

    function aplicarIdioma(lang) {
        idiomaActual = lang === 'en' ? 'en' : 'es';
        localStorage.setItem('idioma', idiomaActual);
        document.documentElement.lang = idiomaActual;
        if (selectIdioma) selectIdioma.value = idiomaActual;

        const dict = TEXTOS[idiomaActual];
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const clave = el.getAttribute('data-i18n');
            if (dict[clave]) el.textContent = dict[clave];
        });
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const clave = el.getAttribute('data-i18n-placeholder');
            if (dict[clave]) el.placeholder = dict[clave];
        });

        actualizarTextoTema();
    }

    // =========================================================
    // 2. MODO OSCURO / CLARO (guardado en localStorage)
    // =========================================================
    if (localStorage.getItem('tema') === 'dark') {
        document.documentElement.setAttribute('data-theme', 'dark');
    }

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            const esOscuro = document.documentElement.getAttribute('data-theme') === 'dark';
            if (!esOscuro) {
                document.documentElement.setAttribute('data-theme', 'dark');
                localStorage.setItem('tema', 'dark');
            } else {
                document.documentElement.removeAttribute('data-theme');
                localStorage.setItem('tema', 'light');
            }
            actualizarTextoTema();
        });
    }

    // =========================================================
    // 3. FUNCIONES AUXILIARES
    // =========================================================
    async function pedirJSON(url) {
        const res = await fetch(url);
        const datos = await res.json();
        if (!res.ok || datos.error) {
            throw new Error(datos.error || `Error HTTP ${res.status}`);
        }
        return datos;
    }

    // Limpia caracteres raros y separa el precio del resto del texto_ficha
    function procesarTextoFicha(textoBruto, nombreLocal) {
        const dict = TEXTOS[idiomaActual];
        if (!textoBruto) {
            return { precio: dict.price_not_indicated, detalles: dict.no_extra_info };
        }

        const limpio = textoBruto.replace(/[\uE000-\uF8FF]/g, '');
        const partes = limpio
            .split('|')
            .map(p => p.trim())
            .filter(p => p && !(p.toLowerCase() === nombreLocal.toLowerCase()) && !/^\d,\d\(\d+/.test(p));

        const matchPrecio = limpio.match(/(\d+-\d+\s*€|Más de \d+\s*€)/);

        return {
            precio: matchPrecio ? matchPrecio[0] : dict.ask_venue,
            detalles: partes.join(' · ')
        };
    }

    // =========================================================
    // 4. RESULTADOS Y FILTROS (resultados.html)
    // =========================================================
    const contenedorResultados = document.getElementById('contenedor-resultados');
    let cargarLocalesRef = null;

    if (contenedorResultados) {
        const contador = document.getElementById('contador-resultados');
        const inputQ = document.getElementById('filtro-q');
        const selectPrecio = document.getElementById('filtro-precio');
        const selectValoracion = document.getElementById('filtro-valoracion');
        const selectOrden = document.getElementById('filtro-orden');
        const btnLimpiar = document.getElementById('btn-limpiar-filtros');

        // Cargar valores iniciales si vienen desde index.html por URL
        const paramsURL = new URLSearchParams(window.location.search);
        if (paramsURL.has('q')) inputQ.value = paramsURL.get('q');
        if (paramsURL.has('precio')) selectPrecio.value = paramsURL.get('precio').trim();

        async function cargarLocales() {
            const dict = TEXTOS[idiomaActual];
            contenedorResultados.innerHTML = `<p>${dict.searching_venues}</p>`;

            const query = new URLSearchParams({
                q: inputQ.value.trim(),
                precio: selectPrecio.value,
                valoracion: selectValoracion.value,
                orden: selectOrden.value
            });

            try {
                const locales = await pedirJSON(`api/obtener_locales.php?${query}`);
                pintarTarjetas(locales);
            } catch (error) {
                if (contador) contador.textContent = '';
                contenedorResultados.innerHTML = `<div class="mensaje-error"><p>${error.message}</p></div>`;
            }
        }
        cargarLocalesRef = cargarLocales;

        function pintarTarjetas(locales) {
            const dict = TEXTOS[idiomaActual];

            if (contador) {
                contador.textContent = locales.length === 1
                    ? dict.count_one
                    : dict.count_many(locales.length);
            }

            if (locales.length === 0) {
                contenedorResultados.innerHTML = `
                    <div class="sin-resultados">
                        <p>${dict.no_results}</p>
                    </div>
                `;
                return;
            }

            contenedorResultados.innerHTML = locales.map(local => {
                const info = procesarTextoFicha(local.texto_ficha, local.nombre);
                const nota = local.valoracion ? `${local.valoracion} ★ (${local.num_resenas})` : dict.no_rating;
                const guionVoz = dict.speech_card(local.nombre, nota, info.precio, info.detalles)
                    .replace(/"/g, '&quot;');

                return `
                    <article class="tarjeta-local" tabindex="0" data-voz="${guionVoz}">
                        <div class="tarjeta-cabecera">
                            <h3><a href="detalle.html?id=${local.id}">${local.nombre}</a></h3>
                            <span class="badge-valoracion">${nota}</span>
                        </div>
                        <p class="tarjeta-precio"><strong>${dict.price_label}</strong> ${info.precio}</p>
                        <p class="tarjeta-resumen">${info.detalles}</p>
                        <div class="tarjeta-acciones">
                            <button type="button" class="btn-leer-card">${dict.listen_card}</button>
                            <a href="detalle.html?id=${local.id}" class="btn-ver-detalle">${dict.view_detail}</a>
                            <a href="${local.enlace_maps}" target="_blank" rel="noopener noreferrer" class="btn-maps">${dict.open_maps}</a>
                        </div>
                    </article>
                `;
            }).join('');
        }

        // Lee la tarjeta en voz alta al hacer clic (salvo en enlaces reales)
        contenedorResultados.addEventListener('click', (e) => {
            if (e.target.closest('a')) return;
            const tarjeta = e.target.closest('.tarjeta-local');
            if (tarjeta && tarjeta.dataset.voz) {
                leerTexto(tarjeta.dataset.voz);
            }
        });

        // Permite leer la tarjeta también con teclado (Enter o Espacio)
        contenedorResultados.addEventListener('keydown', (e) => {
            if (e.key !== 'Enter' && e.key !== ' ') return;
            if (e.target.closest('a') || e.target.closest('button')) return;
            const tarjeta = e.target.closest('.tarjeta-local');
            if (tarjeta && tarjeta.dataset.voz) {
                e.preventDefault();
                leerTexto(tarjeta.dataset.voz);
            }
        });

        // Pequeño retardo al escribir para no lanzar peticiones por cada tecla
        let timer;
        inputQ.addEventListener('input', () => {
            clearTimeout(timer);
            timer = setTimeout(cargarLocales, 300);
        });

        selectPrecio.addEventListener('change', cargarLocales);
        selectValoracion.addEventListener('change', cargarLocales);
        selectOrden.addEventListener('change', cargarLocales);

        btnLimpiar?.addEventListener('click', () => {
            inputQ.value = '';
            selectPrecio.value = '';
            selectValoracion.value = '';
            selectOrden.value = 'valoracion';
            window.history.replaceState({}, '', 'resultados.html');
            cargarLocales();
        });

        cargarLocales();
    }

    // =========================================================
    // 5. FICHA DE DETALLE (detalle.html)
    // =========================================================
    const contenedorDetalle = document.getElementById('contenedor-detalle');
    let cargarDetalleRef = null;

    if (contenedorDetalle) {
        const idLocal = new URLSearchParams(window.location.search).get('id');

        async function cargarDetalle() {
            const dict = TEXTOS[idiomaActual];

            if (!idLocal) {
                contenedorDetalle.innerHTML = `<p>${dict.no_id}</p>`;
                return;
            }

            try {
                const local = await pedirJSON(`api/obtener_detalle.php?id=${encodeURIComponent(idLocal)}`);
                const info = procesarTextoFicha(local.texto_ficha, local.nombre);
                const nota = local.valoracion
                    ? `${local.valoracion} ★ ${dict.reviews_in_google(local.num_resenas)}`
                    : dict.no_rating_yet;
                const telefono = local.telefono || dict.phone_na;
                const guionVoz = dict.speech_card(local.nombre, nota, info.precio, info.detalles)
                    .replace(/"/g, '&quot;');

                document.title = `${local.nombre} - Tapator`;

                contenedorDetalle.innerHTML = `
                    <article class="ficha-local">
                        <header class="ficha-cabecera">
                            <h2>${local.nombre}</h2>
                            <span class="badge-valoracion">${nota}</span>
                        </header>
                        <div class="ficha-cuerpo">
                            <p><strong>${dict.price_range_label}</strong> ${info.precio}</p>
                            <p><strong>${dict.phone_label}</strong> ${telefono}</p>
                            <p><strong>${dict.info_label}</strong> ${info.detalles}</p>
                        </div>
                        <footer class="ficha-pie">
                            <button type="button" class="btn-leer-card" data-voz="${guionVoz}">${dict.listen_card}</button>
                            <a href="${local.enlace_maps}" target="_blank" rel="noopener noreferrer" class="btn-maps">
                                ${dict.open_maps_detail}
                            </a>
                        </footer>
                    </article>
                `;
            } catch (error) {
                contenedorDetalle.innerHTML = `<div class="mensaje-error"><p>${error.message}</p></div>`;
            }
        }
        cargarDetalleRef = cargarDetalle;

        contenedorDetalle.addEventListener('click', (e) => {
            const btnLeer = e.target.closest('.btn-leer-card');
            if (btnLeer && btnLeer.dataset.voz) {
                leerTexto(btnLeer.dataset.voz);
            }
        });

        cargarDetalle();
    }

    // Cambio de idioma en caliente
    selectIdioma?.addEventListener('change', (e) => {
        aplicarIdioma(e.target.value);
        if (cargarLocalesRef) cargarLocalesRef();
        if (cargarDetalleRef) cargarDetalleRef();
    });

    // Aplicar idioma inicial al cargar la página
    aplicarIdioma(idiomaActual);
});