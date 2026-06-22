(function() {
    'use strict';

    const waitForMap = setInterval(() => {
        if (typeof map !== 'undefined' && map.getSize()) {
            clearInterval(waitForMap);
            enhanceUI();
        }
    }, 200);

    function enhanceUI() {
        console.log('UI Enhancer Aktif!');

        addLoadingIndicator();

        styleZoomControl();

        addInfoBar();

        addMouseCoaordinates();

        styleLegend();
    }

    function addLoadingIndicator() {
        const loader = document.createElement('div');
        loader.id = 'map-loader';
        loader.innerHTML = `<div class="spinner></div><p>Memuat Peta...</p>`;
        Object.assign(loader.style, {
            position: 'absolute', top: '50%', left: '50%',
            transform: 'translate(-50%, -50%,)', zIndex: '1000',
            background: 'rgba(0,0,0,0.7)', color: 'white',
            padding: '20px 30px', borderRadius: '8px',
            textAlign: 'center', fontFamily: 'sans-serif',
            transition: 'opacity 0.5s', PointerEvent: 'none'
        });
        document.body.appendChild(loader);

        setTimeout(() => {
            loader.style.opacity = '0';
            setTimeout(() => loader.remove(), 500);
        }, 1500);
    }

    function styleZoomControl() {
        const zoomControl = document.querySelector('.ol-zoom');
        if (zoomControl) {
            Object.assign(zoomControl.style, {
                top: '80px', right: '10px', left: 'auto',
                background: 'white', borderRadius: '4px',
                boxShadow: '0 2px 10px rgba(0,0,0,0.2)'
            });

            zoomControl.querySelectorAll('button').forEach(btn => {
                Object.assign(btn.style, {
                    background: 'white', border: 'none',
                    fontSize: '18px', fontWeight: 'bold',
                    padding: '8px 12px', cursor: 'pointer',
                    transition: 'background 0.2s'
                });
                btn.onmouseenter = () => btn.style.background = '#f0f0f0';
                btn.onmouseleave = () => btn.style.background = 'white';
            });
        }
    }

    function addInfoBar() {
        const infoBar = document.createElement('div');
        infoBar.id = 'info-bar';
        infoBar.innerHTML = `
        <span>⏱️<span id="clock"></span></span>
        <span>📍<span id="coords-status">Peta siap</span></span>
        <span>🔍<span id="zoom-level">Zoom: </span></span>
        `;
    Object.assign(infoBar.style, {
            position: 'absolute', bottom: '20px', left: '20px',
            background: 'rgba(0,0,0,0.7)', color: 'white',
            padding: '8px 16px', borderRadius: '20px',
            fontSize: '12px', fontFamily: 'sans-serif',
            display: 'flex', gap: '20px', zIndex: '100',
            backdropFilter: 'blur(4px)', border: '1px solid rgba(255,255,255,0.1)'
        });
        document.body.appendChild(infoBar);

        updateClock();
        setInterval(updateClock, 1000);

        if (typeof map !== 'undefined') {
            map.on('moveend', () => {
                const zoom = map.getView().getZoom();
                document.getElementById('zoom-level').textContent = `Zoom: ${zoom.toFixed(1)}`;
            });

            const zoom = map.getView().getZoom();
            document.getElementById('zoom-lvel').textContent = `Zoom: ${zoom.toFixed(1)}`;
        }
    }

    function updateClock() {
        const now = new Date();
        const time = now.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const clock = document.getElementById('clock');
        if (clock) clock.textContent = time;
    }

    function addMouseCoordinates() {
        const coordDisplay = document.createElement('div');
        coordDisplay.id = 'mouse-coords';
        Object.assign(coordDisplay.style, {
            position: 'absolute', bottom: '70px', left: '20px',
            background: 'rgba(0,0,0,0.5)', color: '#aaa',
            padding: '4px 12px', borderRadius: '12px',
            fontSize: '11px', fontFamily: 'monospace',
            zIndex: '100', backdropFilter: 'blur(2px)',
            border: '1px solid rgba(255,255,255,0.05)'
        });
        coordDisplay.textContent = 'Klik peta untuk koordinat';
        document.body.appendChild(coordDisplay);

        if (typeof map !== 'undefined') {
            map.on('pointermove', (evt) => {
                const coords = evt.coordinate;
                coordDisplay.textContent = `X: ${coords[0].toFixed(4)}, Y: ${coords[1].toFixed(4)}`;
            });
        }
    }

    function styleLegend() {
        // Cari elemen legenda yang umum (misal class 'legend' atau di dalam 'ol-overlaycontainer')
        const legend = document.querySelector('.legend') || document.querySelector('[class*="legend"]');
        if (legend) {
            Object.assign(legend.style, {
                background: 'rgba(255,255,255,0.9)',
                borderRadius: '8px', padding: '12px',
                boxShadow: '0 2px 15px rgba(0,0,0,0.15)',
                backdropFilter: 'blur(4px)',
                border: '1px solid rgba(255,255,255,0.2)'
            });
        }
    }

    function animatePage() {
        // Animasi fade-in untuk konten utama
        const mainContent = document.querySelector('.ol-viewport') || document.querySelector('#map') || document.body;
        Object.assign(mainContent.style, {
            animation: 'fadeIn 0.8s ease-out'
        });

        const style = document.createElement('style');
        style.textContent = `
            @keyframes fadeIn {
                0% { opacity: 0; transform: translateY(10px); }
                100% { opacity: 1; transform: translateY(0); }
            }
            /* Perbaikan tambahan untuk layar kecil */
            @media (max-width: 600px) {
                #info-bar { font-size: 10px; gap: 10px; padding: 5px 12px; flex-wrap: wrap; }
                #mouse-coords { font-size: 9px; bottom: 60px; }
                .ol-zoom { top: 70px; right: 5px; }
                .ol-zoom button { padding: 4px 8px; font-size: 14px; }
            }
        `;
        document.head.appendChild(style);
    }

})();