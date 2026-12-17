document.addEventListener('DOMContentLoaded', () => {
    const btnTema = document.getElementById('comuta-tema');
    const btnTextMarit = document.getElementById('btn-text-marit');
    const btnContrast = document.getElementById('btn-contrast');
    const btnScaun = document.getElementById('btn-scaun-rulant');
    const btnCitire = document.getElementById('btn-citire-vocala');

    // 1. Mod Luminos / Întunecat
    const aplicaTema = (tema) => {
        document.body.classList.toggle('intunecat', tema === 'intunecat');
        if (btnTema) {
            btnTema.innerHTML = tema === 'intunecat'
                ? '<i class="bi bi-sun-fill"></i> Mod Luminos'
                : '<i class="bi bi-moon-stars-fill"></i> Mod Întunecat';
        }
    };
    aplicaTema(localStorage.getItem('tema') || 'luminos');

    if (btnTema) {
        btnTema.addEventListener('click', () => {
            const nouaTema = document.body.classList.contains('intunecat') ? 'luminos' : 'intunecat';
            localStorage.setItem('tema', nouaTema);
            aplicaTema(nouaTema);
        });
    }

    // 2. Text Mărit (Deficiențe de vedere)
    const aplicaTextMarit = (activ) => {
        document.documentElement.classList.toggle('text-marit', activ);
        if (btnTextMarit) btnTextMarit.classList.toggle('active', activ);
    };
    aplicaTextMarit(localStorage.getItem('a11y_text') === '1');

    if (btnTextMarit) {
        btnTextMarit.addEventListener('click', () => {
            const stare = !document.documentElement.classList.contains('text-marit');
            localStorage.setItem('a11y_text', stare ? '1' : '0');
            aplicaTextMarit(stare);
        });
    }

    // 3. Contrast Ridicat (WCAG AAA)
    const aplicaContrast = (activ) => {
        document.body.classList.toggle('contrast-ridicat', activ);
        if (btnContrast) btnContrast.classList.toggle('active', activ);
    };
    aplicaContrast(localStorage.getItem('a11y_contrast') === '1');

    if (btnContrast) {
        btnContrast.addEventListener('click', () => {
            const stare = !document.body.classList.contains('contrast-ridicat');
            localStorage.setItem('a11y_contrast', stare ? '1' : '0');
            aplicaContrast(stare);
        });
    }

    // 4. Mod Scaun Rulant (Coboară interfața în partea de jos a ecranului tactil)
    const aplicaScaun = (activ) => {
        document.body.classList.toggle('mod-scaun-rulant', activ);
        if (btnScaun) btnScaun.classList.toggle('active', activ);
    };
    aplicaScaun(localStorage.getItem('a11y_scaun') === '1');

    if (btnScaun) {
        btnScaun.addEventListener('click', () => {
            const stare = !document.body.classList.contains('mod-scaun-rulant');
            localStorage.setItem('a11y_scaun', stare ? '1' : '0');
            aplicaScaun(stare);
        });
    }

    // 5. Asistent Vocal (Citire ecran în limba română)
    if (btnCitire) {
        btnCitire.addEventListener('click', () => {
            if (!('speechSynthesis' in window)) {
                alert('Browserul dumneavoastră nu suportă citirea vocală.');
                return;
            }
            window.speechSynthesis.cancel();
            const continut = document.querySelector('main').innerText;
            const mesaj = new SpeechSynthesisUtterance(continut);
            mesaj.lang = 'ro-RO';
            mesaj.rate = 0.95;
            window.speechSynthesis.speak(mesaj);
        });
    }
});