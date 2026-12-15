/* Home-only copy & instrument audio deck; shared navigation, language and theme controls stay in main.js. */
Object.assign(T.en, {
    ed_nav_lab: 'Laboratory',
    ed_kicker: 'SOUND ARCHIVE & RESEARCH · VIGO',
    ed_intro: 'Music, society and practices of listening.',
    ed_note: 'Silvino Díaz Carreras. Sociology of music, SuperCollider laboratory, audiovisual pieces and field recordings.',
    ed_cta_lab: 'SC Laboratory →',
    ed_cta_articles: 'Explore articles',
    ed_emblem_tags: 'LISTENING · CODE · FIELD',
    ed_writing: 'Latest entries',
    ed_archive: 'VIEW ALL →',
    ed_date_curso_sc: 'DEC 2026 · SC',
    ed_entry_curso_sc: 'Open SuperCollider course (UNED): 6 sessions & 4 cheatsheets',
    ed_date_sc8: 'DEC 2026 · SC',
    ed_entry_sc8: 'Session 08: Six layers on a shared grid (SuperCollider)',
    ed_date_ia: 'DEC 2026 · AI',
    ed_entry_ia: 'Soundscape classifier: biophony, anthrophony and geophony',
    ed_date0: 'OCT 2026 · AV',
    ed_entry0: 'Órbita sonora — TouchDesigner and SuperCollider (Vimeo)',
    ed_date_sc: 'OCT 2026 · SC',
    ed_entry_sc: 'Session 07: Partial bank and spatial return',
    ed_date1: 'APR 2026 · DOC',
    ed_article1: 'Venezuelans in Galicia: the Virgin of La Chinita in Ourense',
    ed_date2: 'MAR 2026 · SOC',
    ed_article2: 'Local music scenes today: still a useful concept?',
    ed_listen_title: 'Quick listen · O Castro',
    ed_recording_note: 'A siren, birds, footsteps. Field recording in Vigo (03 Nov 2024).',
    ed_deck_track: 'O Castro · Point 01',
    ed_listen_archive: 'OPEN ALL SOUNDSCAPES →'
});

Object.assign(T.gl, {
    ed_nav_lab: 'Laboratorio',
    ed_kicker: 'ARQUIVO SONORO & INVESTIGACIÓN · VIGO',
    ed_intro: 'Música, sociedade e prácticas de escoita.',
    ed_note: 'Silvino Díaz Carreras. Socioloxía da música, laboratorio en SuperCollider, pezas audiovisuais e gravacións de campo.',
    ed_cta_lab: 'Laboratorio SC →',
    ed_cta_articles: 'Explorar artigos',
    ed_emblem_tags: 'ESCOITA · CÓDIGO · CAMPO',
    ed_writing: 'Últimas entradas',
    ed_archive: 'VER TODO →',
    ed_date_curso_sc: 'DEC 2026 · SC',
    ed_entry_curso_sc: 'Curso aberto de SuperCollider (UNED): 6 sesións e 4 cheatsheets',
    ed_date_sc8: 'DEC 2026 · SC',
    ed_entry_sc8: 'Sesión 08: Seis capas sobre unha reixa común (SuperCollider)',
    ed_date_ia: 'DEC 2026 · IA',
    ed_entry_ia: 'Clasificador de paisaxe sonora: biofonía, antropofonía e xeofonía',
    ed_date0: 'OUT 2026 · AV',
    ed_entry0: 'Órbita sonora — TouchDesigner e SuperCollider (Vimeo)',
    ed_date_sc: 'OUT 2026 · SC',
    ed_entry_sc: 'Sesión 07: Banco de parciais e retorno espacial',
    ed_date1: 'ABR 2026 · DOC',
    ed_article1: 'Venezolanos en Galicia: a Virxe da Chinita en Ourense',
    ed_date2: 'MAR 2026 · SOC',
    ed_article2: 'Escenas musicais locais hoxe en día: unha ferramenta válida?',
    ed_listen_title: 'Escoita rápida · O Castro',
    ed_recording_note: 'Unha sirena, paxaros, pasos. Rexistro de campo en Vigo (03 nov 2024).',
    ed_deck_track: 'O Castro · Punto 01',
    ed_listen_archive: 'ABRIR TODOS OS SOUNDSCAPES →'
});

document.querySelectorAll('[data-i18n^="ed_"]').forEach(el => {
    T.es[el.dataset.i18n] = el.innerHTML;
});

function syncHomeAccessibility() {
    const lang = document.documentElement.lang || 'es';
    document.querySelectorAll('[data-alt-es]').forEach(img => {
        img.alt = img.dataset['alt' + lang[0].toUpperCase() + lang.slice(1)] || img.dataset.altEs;
    });
    const playBtn = document.getElementById('deck-play');
    if (playBtn) {
        playBtn.setAttribute('aria-label', {
            es: 'Reproducir grabación de O Castro',
            gl: 'Reproducir gravación do Castro',
            en: 'Play O Castro field recording'
        }[lang] || 'Play');
    }
    const themeMeta = document.querySelector('meta[name="theme-color"]');
    if (themeMeta) {
        themeMeta.content = document.documentElement.dataset.theme === 'dark' ? '#0E1217' : '#F3F3EF';
    }
}

document.addEventListener('languageChanged', syncHomeAccessibility);
new MutationObserver(syncHomeAccessibility).observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

document.addEventListener('DOMContentLoaded', () => {
    syncHomeAccessibility();
    const audio = document.getElementById('deck-audio');
    const playBtn = document.getElementById('deck-play');
    const fill = document.getElementById('deck-fill');
    const timeEl = document.getElementById('deck-time');
    const bar = document.getElementById('deck-bar');
    if (!audio || !playBtn || !fill || !timeEl || !bar) return;

    const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

    playBtn.addEventListener('click', () => {
        if (audio.paused) {
            audio.play().catch(() => {});
            playBtn.textContent = '❚❚';
            playBtn.classList.add('is-playing');
        } else {
            audio.pause();
            playBtn.textContent = '▶';
            playBtn.classList.remove('is-playing');
        }
    });

    audio.addEventListener('timeupdate', () => {
        if (!audio.duration) return;
        const pct = (audio.currentTime / audio.duration) * 100;
        fill.style.width = `${pct}%`;
        bar.setAttribute('aria-valuenow', String(Math.round(pct)));
        timeEl.textContent = `${fmt(audio.currentTime)} / ${fmt(audio.duration)}`;
    });

    audio.addEventListener('ended', () => {
        playBtn.textContent = '▶';
        playBtn.classList.remove('is-playing');
    });

    bar.addEventListener('click', (e) => {
        if (!audio.duration) return;
        const rect = bar.getBoundingClientRect();
        audio.currentTime = ((e.clientX - rect.left) / rect.width) * audio.duration;
    });

    bar.addEventListener('keydown', (e) => {
        if (!audio.duration) return;
        const step = Math.max(5, audio.duration * 0.05);
        if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
            e.preventDefault();
            audio.currentTime = Math.min(audio.duration, audio.currentTime + step);
        } else if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
            e.preventDefault();
            audio.currentTime = Math.max(0, audio.currentTime - step);
        } else if (e.key === 'Home') {
            e.preventDefault();
            audio.currentTime = 0;
        } else if (e.key === 'End') {
            e.preventDefault();
            audio.currentTime = audio.duration;
        }
    });
});
