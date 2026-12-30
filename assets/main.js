/**
 * TWISTORES — Shared JS
 * Handles: theme toggle (dark/light) + i18n (gl / es / en)
 */

// ── Translations ──────────────────────────────────────────────────────────────
const T = {
    gl: {
        nav_lab: "Laboratorio",
        nav_ia:  "IA / Aprendizaxe automática",
        // NAV
        nav_home:        "Inicio",
        nav_articles:    "Artigos",
        nav_livecoding:  "Live Coding",
        nav_soundscapes: "Soundscapes",
        nav_about:       "Sobre min",

        // HERO
        hero_eyebrow:    "// Música · Migración · Tecnoloxía",
        hero_title:      "Música, investigación, live coding e soundscapes desde Vigo",
        hero_sub:        "Silvino Díaz Carreras. Investigador, docente e performer centrado na música, migración, tecnoloxía e escoita de campo.",
        hero_support:    "TWISTORES organiza escritura longa, laboratorio técnico, arquivo en vivo e paisaxes sonoras en seccións distintas, cada unha co seu contexto, imaxe, audio ou código.",
        hero_cta1:       "Explorar artigos",
        hero_cta_lab:    "Abrir laboratorio",
        hero_cta2:       "Ver arquivo en vivo",
        hero_acid_kicker:"Arquivo activo · música, código e escoita",
        hero_route_articles_label: "// investigación",
        hero_route_articles_title: "Ler artigos e ensaios",
        hero_route_articles_desc: "Textos publicados sobre música, cultura sonora, socioloxía e tecnoloxía.",
        hero_route_lab_label: "// supercollider",
        hero_route_lab_title: "Entrar no laboratorio",
        hero_route_lab_desc: "Patches, síntese, composición algorítmica e cadernos técnicos con SC.",
        hero_route_live_label: "// arquivo en vivo",
        hero_route_live_title: "Ver sesións documentadas",
        hero_route_live_desc: "Directos con vídeo, fotografías, contexto e pezas interpretadas.",
        hero_route_sound_label: "// escoita de campo",
        hero_route_sound_title: "Escoitar soundscapes",
        hero_route_sound_desc: "Gravacións de campo con notas de escoita, coordenadas e imaxes.",
        home_acid_side1_label: "Novo · 4 outubro 2026",
        home_acid_side1_title: "Nova sesión de live coding",
        home_acid_side1_desc: "Do banco de parciais a unha textura en movemento: fondo aditivo, eventos agudos e memoria espacial. Sete sesións publicadas.",
        home_acid_side1_cta: "Abrir sesión 07 →",
        home_acid_side2_label: "Investigación",
        home_acid_side2_title: "Música, migración e identidade",
        home_acid_side2_desc: "A escritura e a tese doutoral seguen sendo o outro eixo do proxecto, con artigos pechados e notas de campo publicadas.",
        home_acid_side2_cta: "Ver contexto →",
        home_acid_side3_label: "Lectura integrada",
        home_acid_side3_title: "Espectros e formas de onda en SC",
        home_acid_side3_desc: "Unha guía visual para ler seno, cadrada, triangular e dente de serra en FreqScope e conectar oído, timbre e harmónicos.",
        home_acid_side3_cta: "Abrir recurso →",
        home_acid_aside1_label: "Diagnóstico",
        home_acid_aside1_title: "Unha portada con máis presenza escénica",
        home_acid_aside1_desc: "A home deixa de ser só sobria e técnica. Agora separa mellor escritura, laboratorio e directo sen depender dun único acento cromático.",
        home_acid_aside2_label: "Audiovisual destacado",
        home_acid_aside2_title: "Explorations in Paradise",
        home_acid_aside2_desc: "Primeiro estudo audiovisual dunha serie xerativa: ambient, drone e paisaxe imaxinada entre SuperCollider, imaxe sintética e edición cinematográfica.",
        home_acid_aside2_cta: "Ver peza →",
        home_acid_aside3_label: "Escoita de campo",
        home_acid_aside3_title: "Chan de Brito",
        home_acid_aside3_desc: "Os soundscapes seguen funcionando, pero agora cun bordo máis performativo e menos neutral.",
        home_acid_aside3_cta: "Abrir saída →",

        // SECTION LABELS
        label_articles:     "// escritura académica & reflexión",
        label_events:       "// sets de live coding",
        label_soundscapes:  "// gravacións de campo",
        label_field:        "// gravacións de campo · fotografía · audio",
        label_researcher:   "// investigador/a · performer · escoitante",
        label_research:     "// liñas de investigación",
        label_projects:     "// proxectos e sistemas seleccionados",
        label_who:          "// quen son",
        label_tools:        "// ferramentas creativas",
        skip_to_main:       "Saltar ao contido principal",

        // SECTION TITLES
        title_recent_articles: "Artigos recentes",
        title_events:          "Eventos",
        title_soundscapes:     "Soundscapes recentes",
        title_articles_page:   "Artigos",
        title_events_page:     "Sets de Live Coding",
        title_soundscapes_page:"Soundscapes",
        title_about_page:      "Silvino Díaz Carreras",
        title_research_areas:  "Áreas de investigación",
        home_articles_intro:   "Textos editoriais publicados e pechados. As sesións de SuperCollider viven aparte, no Laboratorio.",
        home_articles_note:    "Arquivo ampliado: textos revisados e publicacións de 2017-2022 na páxina de artigos.",
        home_events_intro:     "A axenda pública amosa só actuacións confirmadas. Se non hai datas pechadas, esta sección indícao sen promesas baleiras.",
        home_soundscapes_intro:"Rexistro de escoita en contorna urbana, publicado con fotografía e audio de campo reais.",
        home_live_intro:       "Arquivo de directos e pezas audiovisuais con contexto, vídeo e materiais verificados. A home destaca a publicación máis recente.",
        home_live_feature_text:"Primeiro estudo audiovisual dunha serie en curso sobre son xerativo e imaxinería cinematográfica, publicado en Vimeo o 30 de xullo de 2026.",
        home_live_feature_piece1:"<strong>Ferramentas.</strong> SuperCollider para o son, DaVinci Resolve para a montaxe e visuais xerados con IA como materia de imaxe.",
        home_live_feature_piece2:"<strong>Clima.</strong> Ambient, electroacústica, drone e deriva contemplativa a través de estruturas orgánicas e paisaxes imaxinadas.",
        articles_page_intro:   "Arquivo de textos publicados sobre música, socioloxía, escenas locais e tecnoloxía sonora.",

        // FILTER TABS
        filter_all:       "Todos",
        filter_research:  "Investigación",
        filter_thesis:    "Tese doutoral",
        filter_music_tech:"Música & Tech",
        filter_music_edu: "Música & Educación",
        filter_tech_edu:  "Tecnoloxía & Educación",
        filter_others:    "Outros",

        // ARTICLE CATEGORIES
        cat_research:   "Investigación",
        cat_thesis:     "Tese doutoral",
        cat_music_tech: "Música & Tecnoloxía",
        cat_music_edu:  "Música & Educación",
        cat_tech_edu:   "Tecnoloxía & Educación",
        cat_others:     "Outros",
        badge_featured: "★ Destacado",

        // ARTICLE TITLES & DESCRIPTIONS
        art_locales_title: "Escenas musicais locais hoxe en día: unha ferramenta válida?",
        art_locales_desc:  "Unha revisión crítica da utilidade do concepto de \"escena musical local\", desde a súa emerxencia co punk ata a súa expansión na era das plataformas dixitais, analizando o caso de Vigo.",
        art1_title: "Cantando en Terra Allea: identidade e pertenza na diáspora latinoamericana",
        art1_desc:  "Unha análise sociolóxica de como a música actúa como ancla identitaria en contextos migratorios.",
        art2_title: "Música de raíz e negociación identitaria: o caso de músicos latinos en Barcelona",
        art2_desc:  "Entrevistas en profundidade con músicos migrantes sobre a función da música nos seus procesos de adaptación.",
        art3_title: "O son do nós: comunidades sonoras transnacionais",
        art3_desc:  "Como as plataformas dixitais permiten manter vínculos culturais a través da música na distancia.",
        art4_title: "Live coding como práctica performativa: do erro ao xesto sonoro",
        art4_desc:  "Reflexións sobre a improvisación algorítmica e a estética do código en tempo real.",
        art5_title: "SuperCollider e TidalCycles: gramáticas sonoras do presente",
        art5_desc:  "Comparativa entre dúas linguaxes de live coding e as súas comunidades de práctica a nivel global.",
        art6_title: "Écranoscapes: paisaxes sonoras e visuais na era dixital",
        art6_desc:  "A converxencia entre imaxe, código e son nas novas formas de performance audiovisual.",
        art7_title: "Pedagoxías sonoras en contextos interculturais",
        art7_desc:  "Como o traballo con músicas do mundo pode transformar a aula nun espazo de encontro.",
        art8_title: "Música migrante na aula: voz, emoción e aprendizaxe",
        art8_desc:  "Experiencias docentes que incorporan as músicas familiares do alumnado migrante como recurso pedagóxico.",
        art9_title: "Código como linguaxe creativa: introdución ao live coding en educación secundaria",
        art9_desc:  "Unha proposta didáctica para integrar o live coding como ferramenta de expresión artística na aula.",
        art10_title:"Plataformas dixitais e novas formas de aprender música",
        art10_desc: "YouTube, SoundCloud, Twitch: como as plataformas están redefinindo a educación musical informal.",
        art11_title:"Notas de campo: Barcelona como laboratorio sonoro",
        art11_desc: "Reflexións persoais sobre as paisaxes sonoras de Barcelona como espazo de investigación e vida.",
        art12_title:"Recensión: «Música e inmigración» — Coord. Silvia Martínez",
        art12_desc: "Lectura crítica dun dos libros de referencia sobre música e migración no contexto español.",
        art13_title:"O Estado da Arte Dixital: historia, escenas, pedagoxía e futuros da intelixencia artificial",
        art13_desc: "Un percorrido polos pioneiros da arte computacional, a demoscene, o net.art e a IA xerativa, con foco nas súas escenas, artistas e modelos pedagóxicos.",
        art14_title:"Clasismo e machismo na recepción do trap e do reguetón: revisión crítica da lexitimidade cultural, a identidade e o sexismo",
        art14_desc: "Unha revisión crítica sobre como a condena do sexismo nestes xéneros se entrelaza coa distinción social, a identidade e a deslexitimación cultural.",

        // EVENTS PAGE
        events_intro:    "Arquivo de directos e pezas audiovisuais feitos con <strong>SuperCollider</strong>, <strong>DaVinci Resolve</strong> e <strong>TidalCycles</strong>. Aquí conviven actuacións irrepetibles e obras xerativas rematadas en vídeo.",
        events_status_label: "Axenda",
        events_status_current: "Agora",
        events_status_title: "Sen datas públicas neste momento",
        events_status_desc: "A axenda de directos actualizarase aquí cando haxa unha actuación confirmada e publicada.",
        events_status_badge: "En actualización",
        events_contact_cta: "Escribir por correo →",
        events_archive_note: "O arquivo de actuacións volverá cando estea revisado con datas e documentación verificadas.",
        event_upcoming:  "Próximo",
        event_past:      "Pasado",
        events_upcoming: "Próximos",
        see_all_events:  "Ver todos os eventos →",

        // EVENT NAMES
        ev1_name:  "TWISTORES Live — Algorave Barcelona",
        ev1_venue: "Sala Apolo · Barcelona",
        ev2_name:  "Resonancias Migrantes — CCCB",
        ev2_venue: "CCCB · Barcelona",
        ev3_name:  "Código Aberto — Festival SuperCollider",
        ev3_venue: "Espai Erre · Girona",
        ev4_name:  "Noites Electrónicas — set improvisado",
        ev4_venue: "Hangar · Barcelona",
        ev5_name:  "Terra Sonora — Xornadas de Etnomusicoloxía",
        ev5_venue: "UAB · Bellaterra",
        ev6_name:  "Algorave — Sónar+D Late Night",
        ev6_venue: "Sónar · Barcelona",
        ev7_name:  "Música Viva — 1º aniversario de TWISTORES",
        ev7_venue: "Sala Beckett · Barcelona",

        // SOUNDSCAPE TITLES
        ss1_title: "Choiva sobre pedra",
        ss1_desc:  "Tarde de inverno nas ruínas de Can Masdeu. Auga, vento e silencio urbano.",
        ss2_title: "Amencer no bosque",
        ss2_desc:  "Paxaros, brisa e o zunido lonxano da cidade espertando ao amencer.",
        ss3_title: "Mercado e voces",
        ss3_desc:  "O caos organizado do mercado: idiomas, metais e o ritmo da venda.",

        // SOUNDSCAPES PAGE
        ss_page_desc:    "Saídas de campo para escoitar, rexistrar e explorar as paisaxes sonoras da cidade e do campo. Cada sesión inclúe fotografías do entorno e gravacións de audio.",
        ss1_loc:   "Can Masdeu, BCN",
        ss1_date:  "14 Feb, 2025",
        ss1_cond:  "Choiva, 8°C",
        ss2_loc:   "Collserola, BCN",
        ss2_date:  "8 Xan, 2025",
        ss2_cond:  "Despexado, 5°C",
        ss3_loc:   "A Boqueria, BCN",
        ss3_date:  "20 Nov, 2024",
        ss3_cond:  "Interior, abafante",
        ss_see_all:"Ver todas as sesións →",
        see_recent_soundscapes: "Ver sesión completa →",

        // SOUNDSCAPE FIELD META LABELS
        field_place:    "Lugar",
        field_date:     "Data",
        field_cond:     "Condicións",
        field_duration: "Duración",

        // ABOUT
        about_thesis_tag: "Tese Doutoral — Socioloxía · UNED (2024–presente)",
        about_thesis_title:   "«Cantando en Terra Allea»\nMúsica, Migración e Identidade",
        about_thesis_desc:    "Investigación doutoral na Facultade de Ciencias Políticas e Socioloxía (UNED, dirección: Fernán Del Val · defensa prevista: 2028) sobre a música como espazo de identidade, memoria e pertenza nas comunidades migrantes, incluíndo procesos educativos e mediacións tecnolóxicas.",
        about_intro: "Doutorando en Socioloxía (UNED), guitarrista clásico, profesor de conservatorio e live coder en SuperCollider. Constrúo sistemas musicais interactivos en tempo real e estendo esa práctica á aprendizaxe profunda en audio con PyTorch.",
        about_orientation: "<strong>Nesta web:</strong> artigos publicados, laboratorio técnico, arquivo de live coding e soundscapes documentados. Se vés ler textos pechados, entra por Artigos; se buscas proceso, código e estudo, entra no Laboratorio.",
        about_bio1:  "Doutorando en Socioloxía (3.º ano, UNED), con Diploma de Estudos Avanzados (DEA) en Musicoloxía pola Universitat de Barcelona, Licenciatura en Historia e Ciencias da Música (Universidad de La Rioja) e Título Superior en Guitarra Clásica (Santiago de Compostela). Son profesor no CMUS Profesional Reveriano Soutullo (guitarra clásica, Historia da Música e Novas Tecnoloxías Aplicadas á Música, con programación musical en Python/Jupyter, LilyPond e composición algorítmica) e docente do curso de SuperCollider na UNED de Vigo (2026).",
        about_bio2:  "En paralelo constrúo sistemas musicais e audiovisuais en tempo real (SuperCollider, TouchDesigner, Hydra, OSC e Rust/Nannou), gravo paisaxes sonoras de campo e aplico aprendizaxe profunda en audio con PyTorch e fastai.",
        about_bio3:  "Natural de Vigo, fun membro fundador (baixo e guitarra) de <a href=\"https://en.wikipedia.org/wiki/Aerol%C3%ADneas_Federales\" target=\"_blank\" rel=\"noopener\">Aerolíneas Federales</a>, con cinco discos de estudo en DRO/RCA (1986–1991), gravacións para o <em>Xabarín Club</em> (TVG) e tres lanzamentos tras a súa reunión en 2011. TWISTORES reúne hoxe esa traxectoria entre investigación, docencia, código e escoita.",
        // RESEARCH AREAS
        ra1_title: "Significado musical e interacción social",
        ra1_desc:  "Como emerxen o significado e os símbolos musicais compartidos a partir da percepción, a práctica e a interacción social.",
        ra2_title: "Interacción humano–IA en tempo real",
        ra2_desc:  "Live coding, co-performance e linguaxe natural como interface musical interactiva en tempo real.",
        ra3_title: "Machine listening e audio ML",
        ra3_desc:  "Aprendizaxe de representacións de audio, espectrogramas e análise computacional de paisaxes sonoras.",
        ra4_title: "Música, migración e identidade",
        ra4_desc:  "Construción social do significado musical, memoria, pertenza e procesos educativos en comunidades migrantes.",
        proj1_title: "Clasificador de paisaxe sonora (2026) →",
        proj1_desc:  "Axuste fino de ResNet sobre 1.080 espectrogramas Mel (ESC-50) en biofonía, antropofonía e xeofonía, con validación por 5 folds (88,4 % no fold 5).",
        proj2_desc:  "Prototipo de escritorio (Electron, React) onde un LLM traduce descricións en linguaxe natural a código SuperCollider enviado e avaliado por OSC.",
        proj3_desc:  "Pipeline audiovisual en tempo real: análise de audio en SuperCollider (ritmo, graves, agudos) enviado por OSC e WebSocket para modular visuais Hydra.",
        proj4_desc:  "Visualización en tempo real de eventos musicais de SuperCollider escrita en Rust con Nannou, controlada mediante OSC e MIDI opcional.",
        proj5_desc:  "App web para documentar sesións de paisaxes sonoras: puntos GPS, clima, fotografías e notas vinculadas a tomas Zoom H6 con mapa e exportación.",
        proj6_title: "Curso SuperCollider · UNED Vigo (2026) ↗",
        proj6_desc:  "Materiais abertos do curso de música algorítmica e live coding con SuperCollider impartido no centro asociado UNED de Vigo.",

        // SOUNDSCAPES PAGE
        ss_page_desc: "Saídas de campo para escoitar, rexistrar e explorar as paisaxes sonoras da cidade e do campo.\nCada sesión inclúe fotografías da contorna e gravacións de audio.",
        ss_castro_title: "Sesión: O Castro de Vigo",
        ss_castro_loc: "O Castro de Vigo",
        ss_masdeu_title: "Sesión: Can Masdeu, Collserola",
        ss_masdeu_loc: "Can Masdeu, BCN",
        ss_home_castro_title: "O Castro de Vigo",
        ss_home_castro_desc: "Nove puntos de escoita, fotografías e gravacións de campo rexistradas en novembro de 2024.",
        ss_archive_note: "Arquivo en crecemento · Sesións publicadas: O Castro de Vigo (nov. 2024) · Chan de Brito (mar. 2026).",
        ss_castro_helper: "Selecciona un dos nove puntos para actualizar a fotografía, a nota de campo e o audio.",
        ss_meta_loc: "Lugar / Hora",

        ss_meta_date: "Data",
        ss_meta_coords: "Coordenadas",
        ss_meta_gear: "Gravación",
        sidebar_tools:   "Ferramentas e stack",
        sidebar_research:"Investigación e idiomas",
        sidebar_contact: "Contacto & Perfís",
        res1: "Socioloxía da música",
        res2: "Interacción humano–IA",
        res3: "Machine listening e audio ML",
        res4: "Estudos migratorios e identidade",
        res5: "Galego e castelán (nativos) · EN B1 · IT A1",

        // FOOTER
        footer_desc:    "Artigos sobre música, investigación, live coding e escoita de campo.",
        footer_sections:"Seccións",
        footer_project: "Proxecto",
        footer_tools:   "Ferramentas",
        footer_copy:    "// feito con código e café ☕",

        // READ MORE
        read_more: "Ler máis →",
        reading_min: "Lectura",

        // SHARE ARTICLE
        share_article_prompt: "¿Interesouche o artigo?",
        share_article_btn: "⇡ compartir artigo",
        share_copy_link: "Copiar ligazón",
        share_copied: "✓ Copiado",
        meta_author: "Autor",
        meta_original_lang: "Idioma orixinal",
        meta_published: "Publicado",
        meta_category: "Área",
        meta_topics: "Temas",
        related_articles_heading: "Lecturas relacionadas",
        lang_original_version: "Versión orixinal do artigo",
        lang_translation_soon: "Tradución aínda non dispoñible",
        lang_gl_name: "Galego",
        lang_es_name: "Castelán",
        lang_en_name: "Inglés",

        // MISC
        all_events_btn: "Ver estado dos directos →",
        all_ss_btn:     "Ver todas as sesións →",
        all_art_btn:    "Ver todos os artigos →",

        // SCHMIDT EVENT
        ev_schmidt_month:   "ABR · 2025",
        ev_schmidt_desc:    "Ambient · House · Código en tempo real.\nO kairós e o I Ching como guías da improvisación algorítmica.",
        ev_schmidt_venue:   "Sala Supersonic · Vigo",
        ev_schmidt_tickets: "Entradas dispoñibles",
        ev_schmidt_cta:     "Mercar entradas →",

        // ORCID & SCHOLARLY
        label_orcid:            "// produción científica · rexistro orcid",
        title_orcid_section:    "Publicacións & Produción Académica",
        orcid_desc:             "Rexistro público de artigos, preprints, capítulos de libro e teses indexados oficialmente en ORCID.",
        orcid_view_profile:     "Ver perfil en ORCID →",
        orcid_view_external:    "Consultar en ResearchGate →",
        orcid_view_publisher:   "Ver na editorial →",
        orcid_type_preprint:    "Preprint / Artigo",
        orcid_type_chapter:     "Capítulo de libro",
        orcid_type_thesis:      "Tese / Investigación",

        // IA / ML
        label_ia:               "// fast.ai · pytorch · experimentos",
        title_ia_page:          "IA / Aprendizaxe automática",
        ia_page_intro:          "Proxectos prácticos de aprendizaxe profunda, audio e visión artificial seguindo os cursos de fast.ai e PyTorch.",
        ia_filter_all:          "Todos",
        ia_open_project:        "Abrir ficha →",
        ia_back_index:          "← Volver a IA / ML",
        ia_sec_problem:         "Problema",
        ia_sec_data:            "Datos",
        ia_sec_approach:        "Enfoque",
        ia_sec_results:         "Resultados",
        ia_sec_learned:         "Que aprendín",
        ia_sec_links:           "Ligazóns",
        ia_tab_fastai:          "Versión fastai",
        ia_tab_pytorch:         "Versión PyTorch",
        ia_link_github:         "Código en GitHub ↗",
        ia_link_notebook:       "Notebook ↗",
        ia_link_space:          "Demo en Hugging Face Spaces",
        ia_esc50_title:         "Clasificador de paisaxe sonora: biofonía, antropofonía e xeofonía",
        ia_esc50_summary:       "Clasificación de espectrogramas Mel en tres categorías de ecoloxía acústica (ESC-50) con fastai e validación por folds.",
        ia_esc50_date:          "Dec 2026",
        ia_esc50_problem:       "Pode unha rede neuronal escoitar unha paisaxe sonora e distinguir quen a produce? Pode ser a vida animal (biofonía), a actividade humana (antropofonía) ou os fenómenos físicos, como a choiva, o vento ou o mar (xeofonía). Son as tres categorías da ecoloxía acústica de Bernie Krause. Useinas para clasificar fragmentos de 5 segundos e tamén para analizar gravacións de campo longas, xanela a xanela.",
        ia_esc50_data:          "Usei <strong>ESC-50</strong>, un conxunto de 2.000 clips ambientais de 5 segundos repartidos en 50 clases. Elixín 27 clases que encaixan sen ambigüidade nunha das tres categorías, en total 1.080 clips: 400 de biofonía, 400 de antropofonía e 280 de xeofonía. Cada clip convértese nun espectrograma Mel de 224 × 224 píxeles. Así o son pasa a ser unha imaxe, coa frecuencia no eixe vertical e o tempo no horizontal.",
        ia_esc50_fastai_note:   "Un <code>DataBlock</code> de imaxes e axuste fino (<em>fine-tuning</em>) dunha ResNet preadestrada en ImageNet (<code>resnet18</code> e <code>resnet34</code>). Non usei aumentación de datos xeométrica, porque voltear un espectrograma intercambiaría graves e agudos, algo que non ten sentido físico. Validación cruzada cos 5 <em>folds</em> oficiais de ESC-50.",
        ia_esc50_pytorch_note:  "Versión en PyTorch puro: proximamente.",
        ia_esc50_results_p1:    "A miña primeira cifra foi un <strong>86,6 %</strong> de precisión. Pero separara adestramento e validación ao chou, e en ESC-50 moitos clips son tomas distintas da mesma gravación orixinal (506 dos meus 1.080). Cun corte aleatorio, o modelo pode «recoñecer» en validación unha gravación que xa oíu no adestramento. É unha <strong>fuga de datos</strong>. A solución foi usar os 5 <em>folds</em> oficiais do dataset, que manteñen xuntas as tomas de cada gravación:",
        ia_esc50_results_p2:    "Co modelo pequeno e poucas épocas, a fuga apenas cambiaba a cifra (uns 2 puntos), aínda que si a confianza do modelo: a perda de validación subía de 0,38 a 0,46. Cun modelo maior e máis épocas, a fuga inflaba a precisión uns <strong>5 puntos</strong>. Canto máis capacidade ten a rede, mellor memoriza as gravacións, e máis engana unha validación mal feita. A cifra honesta do meu mellor modelo está <strong>arredor do 88 %</strong> (media dos 5 <em>folds</em> con resnet34: pendente).",
        ia_esc50_learned_1:     "Que un número alto non significa nada se a validación non se parece ao uso real. A pregunta correcta non é «canto acerta?», senón «canto acerta con gravacións que nunca oíu?».",
        ia_esc50_learned_2:     "Que a forma de dividir os datos depende de como se crearon. En audio, os fragmentos dunha mesma gravación comparten sala, micrófono e fonte, e o modelo aprende a recoñecelos.",
        ia_esc50_learned_3:     "Que a fuga non sempre se ve na precisión. Ás veces aparece primeiro na perda de validación, e medra coa capacidade do modelo e o número de épocas.",
        ia_esc50_learned_4:     "Que elixir a «mellor época» mirando a validación tamén é unha forma sutil de facer trampa.",
        ia_esc50_learned_5:     "Que con 216 clips de validación, unha diferenza de 1 ou 2 puntos entra dentro do ruído. Para dar unha cifra cómpre validación cruzada.",
        ia_esc50_audio_label:   "// mostra de campo · O Castro de Vigo (referencia acústica)",
        ia_esc50_th_model:      "Modelo",
        ia_esc50_th_split:      "División",
        ia_esc50_th_acc:        "Precisión",
        ia_esc50_r1_model:      "<code>resnet18</code>, 4 épocas",
        ia_esc50_r1_split:      "aleatoria (con fuga)",
        ia_esc50_r2_split:      "5 <em>folds</em> oficiais",
        ia_esc50_r2_acc:        "entre 85 % e 86,6 %",
        ia_esc50_r3_model:      "<code>resnet34</code>, 8 épocas",
        ia_esc50_r4_split:      "<em>fold</em> 5 oficial",
        theme_toggle_label:     "Cambiar tema claro/escuro",
        search_open_label:      "Buscar no arquivo (⌘K)",
        search_placeholder:     "Buscar artigos, sesións SC, soundscapes, IA…",
        search_empty:           "Non se atoparon resultados.",
        search_hint:            "Escribe para buscar en todas as páxinas de TWISTORES."
    },

    es: {
        nav_lab: "Laboratorio",
        nav_ia:  "IA / Machine Learning",
        nav_home:        "Inicio",
        nav_articles:    "Artículos",
        nav_livecoding:  "Live Coding",
        nav_soundscapes: "Soundscapes",
        nav_about:       "Acerca de",
        hero_eyebrow:    "// Música · Migración · Tecnología",
        hero_title:      "Música, investigación, live coding y soundscapes desde Vigo",
        hero_sub:        "Silvino Díaz Carreras. Investigador, docente y performer centrado en música, migración, tecnología y escucha de campo.",
        hero_support:    "TWISTORES ordena escritura larga, laboratorio técnico, archivo en vivo y soundscapes en secciones distintas, cada una con su contexto, imagen, audio o código.",
        hero_cta1:       "Explorar artículos",
        hero_cta_lab:    "Abrir laboratorio",
        hero_cta2:       "Ver archivo en vivo",
        hero_acid_kicker:"Archivo activo · música, código y escucha",
        hero_route_articles_label: "// investigación",
        hero_route_articles_title: "Leer artículos y ensayos",
        hero_route_articles_desc: "Textos publicados sobre música, cultura sonora, sociología y tecnología.",
        hero_route_lab_label: "// supercollider",
        hero_route_lab_title: "Entrar en el laboratorio",
        hero_route_lab_desc: "Patches, síntesis, composición algorítmica y cuadernos técnicos con SC.",
        hero_route_live_label: "// archivo en vivo",
        hero_route_live_title: "Ver sesiones documentadas",
        hero_route_live_desc: "Directos con vídeo, fotografías, contexto y piezas interpretadas.",
        hero_route_sound_label: "// escucha de campo",
        hero_route_sound_title: "Escuchar soundscapes",
        hero_route_sound_desc: "Grabaciones de campo con notas de escucha, coordenadas e imágenes.",
        home_acid_side1_label: "Nuevo · 4 octubre 2026",
        home_acid_side1_title: "Nueva sesión de live coding",
        home_acid_side1_desc: "Del banco de parciales a una textura en movimiento: fondo aditivo, eventos agudos y memoria espacial. Siete sesiones publicadas.",
        home_acid_side1_cta: "Abrir sesión 07 →",
        home_acid_side2_label: "Investigación",
        home_acid_side2_title: "Música, migración e identidad",
        home_acid_side2_desc: "La escritura y la tesis doctoral siguen siendo el otro eje del proyecto, con artículos cerrados y notas de campo publicadas.",
        home_acid_side2_cta: "Ver contexto →",
        home_acid_side3_label: "Lectura integrada",
        home_acid_side3_title: "Espectros y formas de onda en SC",
        home_acid_side3_desc: "Una guía visual para leer seno, cuadrada, triangular y sierra en FreqScope y conectar oído, timbre y armónicos.",
        home_acid_side3_cta: "Abrir recurso →",
        home_acid_aside1_label: "Diagnóstico",
        home_acid_aside1_title: "Una portada con más presencia escénica",
        home_acid_aside1_desc: "La home deja de ser sólo sobria y técnica. Ahora separa mejor escritura, laboratorio y directo sin depender de un solo acento cromático.",
        home_acid_aside2_label: "Audiovisual destacado",
        home_acid_aside2_title: "Explorations in Paradise",
        home_acid_aside2_desc: "Primer estudio audiovisual de una serie generativa: ambient, drone y paisaje imaginado entre SuperCollider, imagen sintética y edición cinematográfica.",
        home_acid_aside2_cta: "Ver pieza →",
        home_acid_aside3_label: "Escucha de campo",
        home_acid_aside3_title: "Chan de Brito",
        home_acid_aside3_desc: "Los soundscapes siguen funcionando, pero ahora con un borde más performativo y menos neutral.",
        home_acid_aside3_cta: "Abrir salida →",
        label_articles:     "// escritura académica & reflexión",
        label_events:       "// sets de live coding",
        label_soundscapes:  "// grabaciones de campo",
        label_field:        "// grabaciones de campo · fotografía · audio",
        label_researcher:   "// investigador/a · performer · escuchante",
        label_research:     "// líneas de investigación",
        label_projects:     "// proyectos y sistemas seleccionados",
        label_who:          "// quién soy",
        label_tools:        "// herramientas creativas",
        skip_to_main:       "Saltar al contenido principal",
        title_recent_articles: "Artículos recientes",
        title_events:          "Eventos",
        title_soundscapes:     "Soundscapes recientes",
        title_articles_page:   "Artículos",
        title_events_page:     "Sets de Live Coding",
        title_soundscapes_page:"Soundscapes",
        title_about_page:      "Silvino Díaz Carreras",
        title_research_areas:  "Áreas de investigación",
        home_articles_intro:   "Textos editoriales publicados y cerrados. Las sesiones de SuperCollider viven aparte, en el Laboratorio.",
        home_articles_note:    "Archivo ampliado: textos revisados y publicaciones de 2017-2022 en la página de artículos.",
        home_events_intro:     "La agenda pública enseña solo actuaciones confirmadas. Si no hay fechas cerradas, esta sección lo muestra sin promesas vacías.",
        home_soundscapes_intro:"Registro de escucha en entorno urbano, publicado con fotografía y audio de campo reales.",
        home_live_intro:       "Archivo de directos y piezas audiovisuales con contexto, vídeo y materiales verificados. La home destaca la publicación más reciente.",
        home_live_feature_text:"Primer estudio audiovisual de una serie en curso sobre sonido generativo e imaginería cinematográfica, publicado en Vimeo el 30 de julio de 2026.",
        home_live_feature_piece1:"<strong>Herramientas.</strong> SuperCollider para el sonido, DaVinci Resolve para el montaje y visuales generadas con IA como materia de imagen.",
        home_live_feature_piece2:"<strong>Clima.</strong> Ambient, electroacústica, drone y deriva contemplativa a través de estructuras orgánicas y paisajes imaginados.",
        articles_page_intro:   "Archivo de textos publicados sobre música, sociología, escenas locales y tecnología sonora.",
        filter_all:       "Todos",
        filter_research:  "Investigación",
        filter_thesis:    "Tesis doctoral",
        filter_music_tech:"Música & Tech",
        filter_music_edu: "Música & Educación",
        filter_tech_edu:  "Tecnología & Educación",
        filter_others:    "Otros",
        cat_research:   "Investigación",
        cat_thesis:     "Tesis doctoral",
        cat_music_tech: "Música & Tecnología",
        cat_music_edu:  "Música & Educación",
        cat_tech_edu:   "Tecnología & Educación",
        cat_others:     "Otros",
        badge_featured: "★ Destacado",
        art_locales_title: "Escenas musicales locales hoy en día: ¿una herramienta válida?",
        art_locales_desc:  "Una revisión crítica de la utilidad del concepto de \"escena musical local\", desde su emergencia con el punk hasta su expansión en la era de las plataformas digitales, analizando el caso de Vigo.",
        art1_title: "Cantando en Tierra Ajena: identidad y pertenencia en la diáspora latinoamericana",
        art1_desc:  "Un análisis sociológico de cómo la música actúa como anclaje identitario en contextos migratorios.",
        art2_title: "Música de raíz y negociación identitaria: el caso de músicos latinos en Barcelona",
        art2_desc:  "Entrevistas en profundidad con músicos migrantes sobre la función de la música en sus procesos de adaptación.",
        art3_title: "El sonido del nosotros: comunidades sonoras transnacionales",
        art3_desc:  "Cómo las plataformas digitales permiten mantener vínculos culturales a través de la música en la distancia.",
        art4_title: "Live coding como práctica performativa: del error al gesto sonoro",
        art4_desc:  "Reflexiones sobre la improvisación algorítmica y la estética del código en tiempo real.",
        art5_title: "SuperCollider y TidalCycles: gramáticas sonoras del presente",
        art5_desc:  "Comparativa entre dos lenguajes de live coding y sus comunidades de práctica a nivel global.",
        art6_title: "Écranoscapes: paisajes sonoros y visuales en la era digital",
        art6_desc:  "La convergencia entre imagen, código y sonido en las nuevas formas de performance audiovisual.",
        art7_title: "Pedagogías sonoras en contextos interculturales",
        art7_desc:  "Cómo el trabajo con músicas del mundo puede transformar el aula en un espacio de encuentro.",
        art8_title: "Música migrante en el aula: voz, emoción y aprendizaje",
        art8_desc:  "Experiencias docentes que incorporan las músicas familiares de los estudiantes migrantes como recurso pedagógico.",
        art9_title: "Código como lenguaje creativo: introducción al live coding en educación secundaria",
        art9_desc:  "Una propuesta didáctica para integrar el live coding como herramienta de expresión artística en el aula.",
        art10_title:"Plataformas digitales y nuevas formas de aprender música",
        art10_desc: "YouTube, SoundCloud, Twitch: cómo las plataformas están redefiniendo la educación musical informal.",
        art11_title:"Notas de campo: Barcelona como laboratorio sonoro",
        art11_desc: "Reflexiones personales sobre los paisajes sonoros de Barcelona como espacio de investigación y vida.",
        art12_title:"Reseña: «Música e inmigración» — Coord. Silvia Martínez",
        art12_desc: "Lectura crítica de uno de los libros de referencia sobre música y migración en el contexto español.",
        art13_title:"El Estado del Arte Digital: historia, escenas, pedagogía y futuros de la inteligencia artificial",
        art13_desc: "Un recorrido por los pioneros del arte computacional, la demoscene, el net.art y la IA generativa, con foco en sus escenas, artistas y modelos pedagógicos.",
        art14_title:"Clasismo y machismo en la recepción del trap y el reguetón: revisión crítica de la legitimidad cultural, la identidad y el sexismo",
        art14_desc: "Una revisión crítica sobre cómo la condena del sexismo en estos géneros se entrelaza con la distinción social, la identidad y la deslegitimación cultural.",
        events_intro:    "Archivo de directos y piezas audiovisuales hechos con <strong>SuperCollider</strong>, <strong>DaVinci Resolve</strong> y <strong>TidalCycles</strong>. Aquí conviven actuaciones irrepetibles y obras generativas terminadas en vídeo.",
        events_status_label: "Agenda",
        events_status_current: "Ahora",
        events_status_title: "Sin fechas públicas en este momento",
        events_status_desc: "La agenda de directos se actualizará aquí cuando haya una actuación confirmada y publicada.",
        events_status_badge: "En actualización",
        events_contact_cta: "Escribir por correo →",
        events_archive_note: "El archivo de actuaciones volverá cuando esté revisado con fechas y documentación verificadas.",
        event_upcoming:  "Próximo",
        event_past:      "Pasado",
        events_upcoming: "Próximos",
        see_all_events:  "Ver todos los eventos →",
        ev1_name:  "TWISTORES Live — Algorave Barcelona",
        ev1_venue: "Sala Apolo · Barcelona",
        ev2_name:  "Resonancias Migrantes — CCCB",
        ev2_venue: "CCCB · Barcelona",
        ev3_name:  "Código Abierto — Festival SuperCollider",
        ev3_venue: "Espai Erre · Girona",
        ev4_name:  "Noches Electrónicas — set improvisado",
        ev4_venue: "Hangar · Barcelona",
        ev5_name:  "Tierra Sonora — Jornadas de Etnomusicología",
        ev5_venue: "UAB · Bellaterra",
        ev6_name:  "Algorave — Sónar+D Late Night",
        ev6_venue: "Sónar · Barcelona",
        ev7_name:  "Música Viva — 1er aniversario de TWISTORES",
        ev7_venue: "Sala Beckett · Barcelona",
        ss1_title: "Lluvia sobre piedra",
        ss1_desc:  "Tarde de invierno en las ruinas de Can Masdeu. Agua, viento y silencio urbano.",
        ss2_title: "Amanecer en el bosque",
        ss2_desc:  "Pájaros, brisa y el zumbido lejano de la ciudad despertando al amanecer.",
        ss3_title: "Mercado y voces",
        ss3_desc:  "El caos organizado del mercado: idiomas, metales y el ritmo de la venta.",
        ss_page_desc:    "Salidas de campo para escuchar, registrar y explorar los paisajes sonoros de la ciudad y del campo.\nCada sesión incluye fotografías del entorno y grabaciones de audio.",
        ss1_loc:   "Can Masdeu, BCN",
        ss1_date:  "Feb 14, 2025",
        ss1_cond:  "Lluvia, 8°C",
        ss2_loc:   "Collserola, BCN",
        ss2_date:  "Ene 8, 2025",
        ss2_cond:  "Despejado, 5°C",
        ss3_loc:   "La Boqueria, BCN",
        ss3_date:  "Nov 20, 2024",
        ss3_cond:  "Interior, bullicioso",
        ss_see_all:"Ver todas las sesiones →",
        see_recent_soundscapes: "Ver sesión completa →",
        field_place:    "Lugar",
        field_date:     "Fecha",
        field_cond:     "Condiciones",
        field_duration: "Duración",
        about_thesis_tag:   "Tesis Doctoral — Sociología · UNED (2024–presente)",
        about_thesis_title: "«Cantando en Tierra Ajena»\nMúsica, Migración e Identidad",
        about_thesis_desc:  "Investigación doctoral en la Facultad de Ciencias Políticas y Sociología (UNED, dirección: Fernán Del Val · defensa prevista: 2028) sobre la música como espacio de identidad, memoria y pertenencia en comunidades migrantes, incluyendo procesos educativos y mediaciones tecnológicas.",
        about_intro: "Doctorando en Sociología (UNED), guitarrista clásico, profesor de conservatorio y live coder en SuperCollider. Construyo sistemas musicales interactivos en tiempo real y extiendo esa práctica al aprendizaje profundo en audio con PyTorch.",
        about_orientation: "<strong>En esta web:</strong> artículos publicados, laboratorio técnico, archivo de live coding y soundscapes documentados. Si vienes a leer textos cerrados, entra por Artículos; si buscas proceso, código y estudio, entra por el Laboratorio.",
        about_bio1:  "Doctorando en Sociología (3.er año, UNED), con Diploma de Estudios Avanzados (DEA) en Musicología por la Universitat de Barcelona, Licenciatura en Historia y Ciencias de la Música (Universidad de La Rioja) y Título Superior en Guitarra Clásica (Santiago de Compostela). Soy profesor en el CMUS Profesional Reveriano Soutullo (guitarra clásica, Historia de la Música y Novas Tecnoloxías Aplicadas á Música, con programación musical en Python/Jupyter, LilyPond y composición algorítmica) y docente del curso de SuperCollider en la UNED de Vigo (2026).",
        about_bio2:  "En paralelo construyo sistemas musicales y audiovisuales en tiempo real (SuperCollider, TouchDesigner, Hydra, OSC y Rust/Nannou), grabo paisajes sonoros de campo y aplico aprendizaje profundo en audio con PyTorch y fastai.",
        about_bio3:  "Natural de Vigo, fui miembro fundador (bajo y guitarra) de <a href=\"https://en.wikipedia.org/wiki/Aerol%C3%ADneas_Federales\" target=\"_blank\" rel=\"noopener\">Aerolíneas Federales</a>, con cinco discos de estudio en DRO/RCA (1986–1991), grabaciones para el <em>Xabarín Club</em> (TVG) y tres lanzamientos tras su reunión en 2011. TWISTORES reúne hoy esa trayectoria entre investigación, docencia, código y escucha.",
        // RESEARCH AREAS
        ra1_title: "Significado musical e interacción social",
        ra1_desc:  "Cómo emergen el significado y los símbolos musicales compartidos a partir de la percepción, la práctica y la interacción social.",
        ra2_title: "Interacción humano–IA en tiempo real",
        ra2_desc:  "Live coding, co-performance y lenguaje natural como interfaz musical interactiva en tiempo real.",
        ra3_title: "Machine listening y audio ML",
        ra3_desc:  "Aprendizaje de representaciones de audio, espectrogramas y análisis computacional de paisajes sonoros.",
        ra4_title: "Música, migración e identidad",
        ra4_desc:  "Construcción social del significado musical, memoria, pertenencia y procesos educativos en comunidades migrantes.",
        proj1_title: "Clasificador de paisaje sonoro (2026) →",
        proj1_desc:  "Ajuste fino de ResNet sobre 1.080 espectrogramas Mel (ESC-50) en biofonía, antropofonía y geofonía, con validación por 5 folds (88,4 % en fold 5).",
        proj2_desc:  "Prototipo de escritorio (Electron, React) donde un LLM traduce descripciones en lenguaje natural a código SuperCollider enviado y evaluado por OSC.",
        proj3_desc:  "Pipeline audiovisual en tiempo real: análisis de audio en SuperCollider (ritmo, graves, agudos) enviado por OSC y WebSocket para modular visuales Hydra.",
        proj4_desc:  "Visualización en tiempo real de eventos musicales de SuperCollider escrita en Rust con Nannou, controlada mediante OSC y MIDI opcional.",
        proj5_desc:  "App web para documentar sesiones de paisajes sonoros: puntos GPS, clima, fotografías y notas vinculadas a tomas Zoom H6 con mapa y exportación.",
        proj6_title: "Curso SuperCollider · UNED Vigo (2026) ↗",
        proj6_desc:  "Materiales abiertos del curso de música algorítmica y live coding con SuperCollider impartido en el centro asociado UNED de Vigo.",

        // SOUNDSCAPES PAGE
        ss_page_desc: "Salidas de campo para escuchar, registrar y explorar los paisajes sonoros de la ciudad y del campo.\nCada sesión incluye fotografías del entorno y grabaciones de audio.",
        ss_castro_title: "Sesión: El Castro de Vigo",
        ss_castro_loc: "Castro de Vigo",
        ss_masdeu_title: "Sesión: Can Masdeu, BCN",
        ss_masdeu_loc: "Can Masdeu, BCN",
        ss_home_castro_title: "O Castro de Vigo",
        ss_home_castro_desc: "Nueve puntos de escucha, fotografías y grabaciones de campo registradas en noviembre de 2024.",
        ss_archive_note: "Archivo en crecimiento · Sesiones publicadas: O Castro de Vigo (nov. 2024) · Chan de Brito (mar. 2026).",
        ss_castro_helper: "Selecciona uno de los nueve puntos para actualizar la fotografía, la nota de campo y el audio.",
        ss_meta_loc: "Lugar / Hora",

        ss_meta_date: "Fecha",
        ss_meta_coords: "Coordenadas",
        ss_meta_gear: "Grabación",
        sidebar_tools:   "Herramientas y stack",
        sidebar_research:"Investigación e idiomas",
        sidebar_contact: "Contacto & Perfiles",
        res1: "Sociología de la música",
        res2: "Interacción humano–IA",
        res3: "Machine listening y audio ML",
        res4: "Estudios migratorios e identidad",
        res5: "Castellano y gallego (nativos) · EN B1 · IT A1",
        footer_desc:    "Artículos sobre música, investigación, live coding y escucha de campo.",
        footer_sections:"Secciones",
        footer_project: "Proyecto",
        footer_tools:   "Herramientas",
        footer_copy:    "// hecho con código y café ☕",
        read_more:  "Leer más →",
        reading_min:"Lectura",

        share_article_prompt: "¿Te pareció interesante?",
        share_article_btn: "⇡ compartir artículo",
        share_copy_link: "Copiar enlace",
        share_copied: "✓ Copiado",
        meta_author: "Autor",
        meta_original_lang: "Idioma original",
        meta_published: "Publicado",
        meta_category: "Área",
        meta_topics: "Temas",
        related_articles_heading: "Lecturas relacionadas",
        lang_original_version: "Versión original del artículo",
        lang_translation_soon: "Traducción todavía no disponible",
        lang_gl_name: "Gallego",
        lang_es_name: "Español",
        lang_en_name: "Inglés",

        all_events_btn: "Ver estado de directos →",
        all_ss_btn:     "Ver todas las sesiones →",
        all_art_btn:    "Ver todos los artículos →",

        // SCHMIDT EVENT
        ev_schmidt_month:   "ABR · 2025",
        ev_schmidt_desc:    "Ambient · House · Código en tiempo real.\nEl kairós y el I Ching como guías de la improvisación algorítmica.",
        ev_schmidt_venue:   "Sala Supersonic · Vigo",
        ev_schmidt_tickets: "Entradas disponibles",
        ev_schmidt_cta:     "Comprar entradas →",

        // ORCID & SCHOLARLY
        label_orcid:            "// producción científica · registro orcid",
        title_orcid_section:    "Publicaciones & Producción Académica",
        orcid_desc:             "Registro público de artículos, preprints, capítulos de libro y tesis indexados oficialmente en ORCID.",
        orcid_view_profile:     "Ver perfil en ORCID →",
        orcid_view_external:    "Consultar en ResearchGate →",
        orcid_view_publisher:   "Ver en la editorial →",
        orcid_type_preprint:    "Preprint / Artículo",
        orcid_type_chapter:     "Capítulo de libro",
        orcid_type_thesis:      "Tesis / Investigación",

        // IA / ML
        label_ia:               "// fast.ai · pytorch · experimentos",
        title_ia_page:          "IA / Machine Learning",
        ia_page_intro:          "Proyectos prácticos de aprendizaje profundo, audio y visión artificial siguiendo los cursos de fast.ai y PyTorch.",
        ia_filter_all:          "Todos",
        ia_open_project:        "Abrir ficha →",
        ia_back_index:          "← Volver a IA / ML",
        ia_sec_problem:         "Problema",
        ia_sec_data:            "Datos",
        ia_sec_approach:        "Enfoque",
        ia_sec_results:         "Resultados",
        ia_sec_learned:         "Qué aprendí",
        ia_sec_links:           "Enlaces",
        ia_tab_fastai:          "Versión fastai",
        ia_tab_pytorch:         "Versión PyTorch",
        ia_link_github:         "Código en GitHub ↗",
        ia_link_notebook:       "Notebook ↗",
        ia_link_space:          "Demo en Hugging Face Spaces",
        ia_esc50_title:         "Clasificador de paisaje sonoro: biofonía, antropofonía y geofonía",
        ia_esc50_summary:       "Clasificación de espectrogramas Mel en tres categorías de ecología acústica (ESC-50) con fastai y validación por folds.",
        ia_esc50_date:          "Dic 2026",
        ia_esc50_problem:       "¿Puede una red neuronal escuchar un paisaje sonoro y distinguir quién lo produce? Puede ser la vida animal (biofonía), la actividad humana (antropofonía) o los fenómenos físicos, como la lluvia, el viento o el mar (geofonía). Son las tres categorías de la ecología acústica de Bernie Krause. Las he usado para clasificar fragmentos de 5 segundos y también para analizar grabaciones de campo largas, ventana a ventana.",
        ia_esc50_data:          "He usado <strong>ESC-50</strong>, un conjunto de 2.000 clips ambientales de 5 segundos repartidos en 50 clases. He elegido 27 clases que encajan sin ambigüedad en una de las tres categorías, en total 1.080 clips: 400 de biofonía, 400 de antropofonía y 280 de geofonía. Cada clip se convierte en un espectrograma Mel de 224 × 224 píxeles. Así el sonido pasa a ser una imagen, con la frecuencia en el eje vertical y el tiempo en el horizontal.",
        ia_esc50_fastai_note:   "Un <code>DataBlock</code> de imágenes y ajuste fino (<em>fine-tuning</em>) de una ResNet preentrenada en ImageNet (<code>resnet18</code> y <code>resnet34</code>). No he usado aumentación de datos geométrica, porque voltear un espectrograma intercambiaría graves y agudos, algo que no tiene sentido físico. Validación cruzada con los 5 <em>folds</em> oficiales de ESC-50.",
        ia_esc50_pytorch_note:  "Versión en PyTorch puro: próximamente.",
        ia_esc50_results_p1:    "Mi primera cifra fue un <strong>86,6 %</strong> de precisión. Pero había separado entrenamiento y validación al azar, y en ESC-50 muchos clips son tomas distintas de la misma grabación original (506 de mis 1.080). Con una división aleatoria, el modelo puede «reconocer» en validación una grabación que ya ha oído en el entrenamiento. Es una <strong>fuga de datos</strong>. La solución fue usar los 5 <em>folds</em> oficiales del dataset, que mantienen juntas las tomas de cada grabación:",
        ia_esc50_results_p2:    "Con el modelo pequeño y pocas épocas, la fuga apenas cambiaba la cifra (unos 2 puntos), aunque sí la confianza del modelo: la pérdida de validación subía de 0,38 a 0,46. Con un modelo mayor y más épocas, la fuga inflaba la precisión unos <strong>5 puntos</strong>. Cuanto más capacidad tiene la red, mejor memoriza las grabaciones, y más engaña una validación mal hecha. La cifra honesta de mi mejor modelo está <strong>en torno al 88 %</strong> (media de los 5 <em>folds</em> con resnet34: pendiente).",
        ia_esc50_learned_1:     "Que un número alto no significa nada si la validación no se parece al uso real. La pregunta correcta no es «¿cuánto acierta?», sino «¿cuánto acierta con grabaciones que nunca ha oído?».",
        ia_esc50_learned_2:     "Que la forma de dividir los datos depende de cómo se crearon. En audio, los fragmentos de una misma grabación comparten sala, micrófono y fuente, y el modelo aprende a reconocerlos.",
        ia_esc50_learned_3:     "Que la fuga no siempre se ve en la precisión. A veces aparece primero en la pérdida de validación, y crece con la capacidad del modelo y el número de épocas.",
        ia_esc50_learned_4:     "Que elegir la «mejor época» mirando la validación también es una forma sutil de hacer trampa.",
        ia_esc50_learned_5:     "Que con 216 clips de validación, una diferencia de 1 o 2 puntos entra dentro del ruido. Para dar una cifra hace falta validación cruzada.",
        ia_esc50_audio_label:   "// muestra de campo · O Castro de Vigo (referencia acústica)",
        ia_esc50_th_model:      "Modelo",
        ia_esc50_th_split:      "División",
        ia_esc50_th_acc:        "Precisión",
        ia_esc50_r1_model:      "<code>resnet18</code>, 4 épocas",
        ia_esc50_r1_split:      "aleatoria (con fuga)",
        ia_esc50_r2_split:      "5 <em>folds</em> oficiales",
        ia_esc50_r2_acc:        "entre 85 % y 86,6 %",
        ia_esc50_r3_model:      "<code>resnet34</code>, 8 épocas",
        ia_esc50_r4_split:      "<em>fold</em> 5 oficial",
        theme_toggle_label:     "Cambiar tema claro/oscuro",
        search_open_label:      "Buscar en el archivo (⌘K)",
        search_placeholder:     "Buscar artículos, sesiones SC, soundscapes, IA…",
        search_empty:           "No se encontraron resultados.",
        search_hint:            "Escribe para buscar en todas las páginas de TWISTORES."
    },

    en: {
        nav_lab: "Laboratory",
        nav_ia:  "AI / Machine Learning",
        nav_home:        "Home",
        nav_articles:    "Articles",
        nav_livecoding:  "Live Coding",
        nav_soundscapes: "Soundscapes",
        nav_about:       "About",
        hero_eyebrow:    "// Music · Migration · Technology",
        hero_title:      "Music, research, live coding and soundscapes from Vigo",
        hero_sub:        "Silvino Díaz Carreras. Researcher, teacher and performer working across music, migration, technology and field listening.",
        hero_support:    "TWISTORES separates long-form writing, the technical lab, the live archive and soundscapes into distinct sections, each with the context, image, audio or code it needs.",
        hero_cta1:       "Explore articles",
        hero_cta_lab:    "Open laboratory",
        hero_cta2:       "Browse live archive",
        hero_acid_kicker:"Active archive · music, code and listening",
        hero_route_articles_label: "// research",
        hero_route_articles_title: "Read articles and essays",
        hero_route_articles_desc: "Published writing on music, sonic culture, sociology and technology.",
        hero_route_lab_label: "// supercollider",
        hero_route_lab_title: "Enter the laboratory",
        hero_route_lab_desc: "Patches, synthesis, algorithmic composition and technical notebooks with SC.",
        hero_route_live_label: "// live archive",
        hero_route_live_title: "Browse documented sessions",
        hero_route_live_desc: "Live sets with video, photography, context and performed pieces.",
        hero_route_sound_label: "// field listening",
        hero_route_sound_title: "Listen to soundscapes",
        hero_route_sound_desc: "Field recordings with listening notes, coordinates and images.",
        home_acid_side1_label: "New · 4 October 2026",
        home_acid_side1_title: "New live coding session",
        home_acid_side1_desc: "From a bank of partials to a moving texture: additive background, high-register events and spatial memory. Seven published sessions.",
        home_acid_side1_cta: "Open session 07 →",
        home_acid_side2_label: "Research",
        home_acid_side2_title: "Music, migration and identity",
        home_acid_side2_desc: "Writing and the doctoral thesis remain the other axis of the project, with finished articles and published field notes.",
        home_acid_side2_cta: "See context →",
        home_acid_side3_label: "Integrated reading",
        home_acid_side3_title: "Spectra and waveforms in SC",
        home_acid_side3_desc: "A visual guide to reading sine, square, triangle and saw in FreqScope and linking ear, timbre and harmonics.",
        home_acid_side3_cta: "Open resource →",
        home_acid_aside1_label: "Assessment",
        home_acid_aside1_title: "A homepage with more stage presence",
        home_acid_aside1_desc: "The homepage stops being only sober and technical. It now separates writing, lab and live work more clearly without relying on a single color accent.",
        home_acid_aside2_label: "Featured audiovisual",
        home_acid_aside2_title: "Explorations in Paradise",
        home_acid_aside2_desc: "First audiovisual study in a generative series: ambient, drone and imagined landscape between SuperCollider, synthetic imagery and cinematic editing.",
        home_acid_aside2_cta: "View piece →",
        home_acid_aside3_label: "Field listening",
        home_acid_aside3_title: "Chan de Brito",
        home_acid_aside3_desc: "The soundscapes still work, but now with a more performative and less neutral edge.",
        home_acid_aside3_cta: "Open outing →",
        label_articles:     "// academic writing & reflection",
        label_events:       "// live coding sets",
        label_soundscapes:  "// field recordings",
        label_field:        "// field recordings · photography · audio",
        label_researcher:   "// researcher · performer · listener",
        label_research:     "// research lines",
        label_projects:     "// selected projects & systems",
        label_who:          "// who I am",
        label_tools:        "// creative tools",
        skip_to_main:       "Skip to main content",
        title_recent_articles: "Recent articles",
        title_events:          "Events",
        title_soundscapes:     "Recent soundscapes",
        title_articles_page:   "Articles",
        title_events_page:     "Live Coding Sets",
        title_soundscapes_page:"Soundscapes",
        title_about_page:      "Silvino Díaz Carreras",
        title_research_areas:  "Research areas",
        home_articles_intro:   "Published, finished editorial texts. SuperCollider study sessions live separately in the Laboratory.",
        home_articles_note:    "Expanded archive: revised texts and publications from 2017-2022 live on the articles page.",
        home_events_intro:     "The public schedule shows only confirmed performances. If there are no fixed dates, this section says so plainly.",
        home_soundscapes_intro:"Listening work in urban space, published with real field photography and audio.",
        home_live_intro:       "Archive of live sets and audiovisual pieces with context, video and verified materials. The homepage highlights the most recent publication.",
        home_live_feature_text:"First audiovisual study in an ongoing series on generative sound and cinematic imagery, published on Vimeo on July 30, 2026.",
        home_live_feature_piece1:"<strong>Tools.</strong> SuperCollider for sound, DaVinci Resolve for editing, and AI-generated visuals as image matter.",
        home_live_feature_piece2:"<strong>Atmosphere.</strong> Ambient, electroacoustic, drone and contemplative drift through organic structures and imagined landscapes.",
        articles_page_intro:   "Archive of published texts on music, sociology, local scenes and sonic technology.",
        filter_all:       "All",
        filter_research:  "Research",
        filter_thesis:    "Doctoral thesis",
        filter_music_tech:"Music & Tech",
        filter_music_edu: "Music & Education",
        filter_tech_edu:  "Technology & Education",
        filter_others:    "Others",
        cat_research:   "Research",
        cat_thesis:     "Doctoral thesis",
        cat_music_tech: "Music & Technology",
        cat_music_edu:  "Music & Education",
        cat_tech_edu:   "Technology & Education",
        cat_others:     "Others",
        badge_featured: "★ Featured",
        art_locales_title: "Local music scenes today: are they still a valid tool?",
        art_locales_desc:  "A critical review of the usefulness of the \"local music scene\" concept, from its emergence with punk to its expansion in the platform era, with Vigo as a case study.",
        art1_title: "Singing in a Foreign Land: identity and belonging in the Latin American diaspora",
        art1_desc:  "A sociological analysis of how music acts as an identity anchor in migratory contexts.",
        art2_title: "Roots music and identity negotiation: the case of Latin musicians in Barcelona",
        art2_desc:  "In-depth interviews with migrant musicians on the role of music in their adaptation processes.",
        art3_title: "The sound of us: transnational sonic communities",
        art3_desc:  "How digital platforms enable the maintenance of cultural ties through music across distance.",
        art4_title: "Live coding as performative practice: from error to sonic gesture",
        art4_desc:  "Reflections on algorithmic improvisation and the aesthetics of code in real time.",
        art5_title: "SuperCollider and TidalCycles: sonic grammars of the present",
        art5_desc:  "A comparison of two live coding languages and their global communities of practice.",
        art6_title: "Écranoscapes: sonic and visual landscapes in the digital age",
        art6_desc:  "The convergence of image, code and sound in new forms of audiovisual performance.",
        art7_title: "Sonic pedagogies in intercultural contexts",
        art7_desc:  "How working with world music can transform the classroom into a space of encounter.",
        art8_title: "Migrant music in the classroom: voice, emotion and learning",
        art8_desc:  "Teaching experiences that incorporate students' home music as a pedagogical resource.",
        art9_title: "Code as creative language: introducing live coding in secondary education",
        art9_desc:  "A didactic proposal to integrate live coding as an artistic expression tool in the classroom.",
        art10_title:"Digital platforms and new ways of learning music",
        art10_desc: "YouTube, SoundCloud, Twitch: how platforms are redefining informal music education.",
        art11_title:"Field notes: Barcelona as a sonic laboratory",
        art11_desc: "Personal reflections on Barcelona's soundscapes as a research and living space.",
        art12_title:"Review: «Music and Immigration» — Ed. Silvia Martínez",
        art12_desc: "A critical reading of one of the key references on music and migration in the Spanish context.",
        art13_title:"The State of Digital Art: history, scenes, pedagogy and futures of artificial intelligence",
        art13_desc: "A journey through computer art pioneers, the demoscene, net.art and generative AI, focusing on scenes, artists and pedagogical models.",
        art14_title:"Classism and sexism in the reception of trap and reggaeton: a critical review of cultural legitimacy, identity and sexism",
        art14_desc: "A critical review of how the condemnation of sexism in these genres intersects with social distinction, identity and cultural delegitimation.",
        events_intro:    "Archive of live sets and audiovisual pieces made with <strong>SuperCollider</strong>, <strong>DaVinci Resolve</strong> and <strong>TidalCycles</strong>. Irreproducible performances and finished generative video works live here together.",
        events_status_label: "Schedule",
        events_status_current: "Now",
        events_status_title: "No public dates right now",
        events_status_desc: "The live schedule will be updated here once a performance is confirmed and publicly announced.",
        events_status_badge: "Updating",
        events_contact_cta: "Write by email →",
        events_archive_note: "The performance archive will return once dates and supporting documentation have been reviewed.",
        event_upcoming:  "Upcoming",
        event_past:      "Past",
        events_upcoming: "Upcoming",
        see_all_events:  "See all events →",
        ev1_name:  "TWISTORES Live — Algorave Barcelona",
        ev1_venue: "Sala Apolo · Barcelona",
        ev2_name:  "Resonancias Migrantes — CCCB",
        ev2_venue: "CCCB · Barcelona",
        ev3_name:  "Open Code — SuperCollider Festival",
        ev3_venue: "Espai Erre · Girona",
        ev4_name:  "Electronic Nights — improvised set",
        ev4_venue: "Hangar · Barcelona",
        ev5_name:  "Sonic Land — Ethnomusicology Conference",
        ev5_venue: "UAB · Bellaterra",
        ev6_name:  "Algorave — Sónar+D Late Night",
        ev6_venue: "Sónar · Barcelona",
        ev7_name:  "Living Music — TWISTORES 1st anniversary",
        ev7_venue: "Sala Beckett · Barcelona",
        ss1_title: "Rain on stone",
        ss1_desc:  "A winter afternoon in the ruins of Can Masdeu. Water, wind and urban silence.",
        ss2_title: "Dawn in the forest",
        ss2_desc:  "Birds, breeze and the distant hum of the city waking at dawn.",
        ss3_title: "Market and voices",
        ss3_desc:  "The organised chaos of the market: languages, metals and the rhythm of selling.",
        ss_page_desc:    "Field trips to listen, record, and explore the soundscapes of the city and the countryside.\nEach session includes environmental photographs and audio recordings.",
        ss_castro_title: "Session: El Castro de Vigo",
        ss_castro_loc: "Castro de Vigo",
        ss_masdeu_title: "Session: Can Masdeu, BCN",
        ss_masdeu_loc: "Can Masdeu, BCN",
        ss_home_castro_title: "O Castro de Vigo",
        ss_home_castro_desc: "Nine listening points, photographs and field recordings documented in November 2024.",
        ss_archive_note: "Growing archive · Published sessions: O Castro de Vigo (Nov 2024) · Chan de Brito (Mar 2026).",
        ss_castro_helper: "Select one of the nine points to update the photograph, field note and audio.",
        ss_meta_loc: "Location / Time",

        ss_meta_date: "Date",
        ss_meta_coords: "Coordinates",
        ss_meta_gear: "Gear",
        ss1_loc:   "Can Masdeu, BCN",
        ss1_date:  "Feb 14, 2025",
        ss1_cond:  "Rain, 8°C",

        ss2_loc:   "Collserola, BCN",
        ss2_date:  "Jan 8, 2025",
        ss2_cond:  "Clear, 5°C",
        ss3_loc:   "La Boqueria, BCN",
        ss3_date:  "Nov 20, 2024",
        ss3_cond:  "Indoor, busy",
        ss_see_all:"See all sessions →",
        see_recent_soundscapes: "View full session →",
        field_place:    "Location",
        field_date:     "Date",
        field_cond:     "Conditions",
        field_duration: "Duration",
        about_thesis_tag:   "Doctoral Thesis — Sociology · UNED (2024–present)",
        about_thesis_title: "«Cantando en Tierra Ajena»\nMusic, Migration and Identity",
        about_thesis_desc:  "Doctoral research at the Faculty of Political Science and Sociology (UNED, supervisor: Fernán Del Val · expected defence: 2028) on music as a space of identity, memory and belonging in migrant communities, including educational processes and technological mediation.",
        about_intro: "PhD candidate in Sociology (UNED), classical guitarist, conservatory teacher and SuperCollider live coder. Building real-time interactive music systems and extending that practice into deep learning for audio with PyTorch.",
        about_orientation: "<strong>On this site:</strong> published articles, a technical lab, a live coding archive and documented soundscapes. If you want finished texts, start with Articles; if you want process, code and study, start with the Laboratory.",
        about_bio1:  "PhD candidate in Sociology (3rd year, UNED), holding a DEA in Musicology (Universitat de Barcelona), a degree in History and Sciences of Music (Universidad de La Rioja) and a Higher Degree in Classical Guitar (Santiago de Compostela). I teach at Conservatorio Profesional de Música Reveriano Soutullo (classical guitar, Music History and music technology with Python/Jupyter, LilyPond and algorithmic composition) and lead the SuperCollider course at UNED Vigo (2026).",
        about_bio2:  "Alongside this, I build real-time interactive music and audiovisual systems (SuperCollider, TouchDesigner, Hydra, OSC and Rust/Nannou), record field soundscapes, and apply deep learning to audio with PyTorch and fastai.",
        about_bio3:  "Born and based in Vigo, I was a founding member (bass and guitar) of <a href=\"https://en.wikipedia.org/wiki/Aerol%C3%ADneas_Federales\" target=\"_blank\" rel=\"noopener\">Aerolíneas Federales</a>, recording five studio albums on DRO/RCA (1986–1991), soundtracks for TVG's <em>Xabarín Club</em>, and three releases after reuniting in 2011. TWISTORES brings together my research, teaching, code and listening practice.",
        // RESEARCH AREAS
        ra1_title: "Musical meaning & social interaction",
        ra1_desc:  "How shared musical meaning and symbols emerge from perception, practice and social interaction.",
        ra2_title: "Real-time human–AI interaction",
        ra2_desc:  "Live coding, co-performance and natural language as a real-time musical interface.",
        ra3_title: "Machine listening & audio ML",
        ra3_desc:  "Representation learning for audio, spectrograms and computational soundscape analysis.",
        ra4_title: "Music, migration & identity",
        ra4_desc:  "The social construction of musical meaning, memory, belonging and education in migrant communities.",
        proj1_title: "Soundscape classifier (2026) →",
        proj1_desc:  "Fine-tuned ResNet models on 1,080 ESC-50 Mel spectrograms across biophony, anthrophony and geophony, evaluated with the official 5 folds (88.4% on fold 5).",
        proj2_desc:  "Desktop prototype (Electron, React) where an LLM turns natural-language descriptions into SuperCollider code sent and evaluated live over OSC.",
        proj3_desc:  "Real-time audiovisual pipeline: SuperCollider audio analysis (rhythm, bass, highs) sent over OSC and WebSocket to modulate Hydra visuals.",
        proj4_desc:  "Real-time visualisation of musical events from SuperCollider written in Rust with Nannou, driven by OSC and optional MIDI.",
        proj5_desc:  "Web app for documenting soundscape sessions: GPS points, weather, photos and notes linked to Zoom H6 takes with map view and export.",
        proj6_title: "SuperCollider course · UNED Vigo (2026) ↗",
        proj6_desc:  "Open course materials on algorithmic music and live coding with SuperCollider taught at UNED Vigo.",
        sidebar_tools:   "Tools & stack",
        sidebar_research:"Research & languages",
        sidebar_contact: "Contact & Profiles",
        res1: "Sociology of music",
        res2: "Human–AI interaction",
        res3: "Machine listening & audio ML",
        res4: "Migration studies & identity",
        res5: "Spanish & Galician (native) · EN B1 · IT A1",
        footer_desc:    "Writing on music, research, live coding and field listening.",
        footer_sections:"Sections",
        footer_project: "Project",
        footer_tools:   "Tools",
        footer_copy:    "// made with code and coffee ☕",
        read_more:  "Read more →",
        reading_min:"Read",

        share_article_prompt: "Did you find it interesting?",
        share_article_btn: "⇡ share article",
        share_copy_link: "Copy link",
        share_copied: "✓ Copied",
        meta_author: "Author",
        meta_original_lang: "Original language",
        meta_published: "Published",
        meta_category: "Area",
        meta_topics: "Topics",
        related_articles_heading: "Related reading",
        lang_original_version: "Original article version",
        lang_translation_soon: "Translation not available yet",
        lang_gl_name: "Galician",
        lang_es_name: "Spanish",
        lang_en_name: "English",

        all_events_btn: "See live status →",
        all_ss_btn:     "See all sessions →",
        all_art_btn:    "See all articles →",

        // SCHMIDT EVENT
        ev_schmidt_month:   "APR · 2025",
        ev_schmidt_desc:    "Ambient · House · Code in real time.\nKairós and the I Ching as guides for algorithmic improvisation.",
        ev_schmidt_venue:   "Sala Supersonic · Vigo",
        ev_schmidt_tickets: "Tickets available",
        ev_schmidt_cta:     "Get tickets →",

        // ORCID & SCHOLARLY
        label_orcid:            "// scholarly production · orcid record",
        title_orcid_section:    "Publications & Academic Research",
        orcid_desc:             "Public record of articles, preprints, book chapters and dissertations officially indexed in ORCID.",
        orcid_view_profile:     "View ORCID profile →",
        orcid_view_external:    "Consult on ResearchGate →",
        orcid_view_publisher:   "View at publisher →",
        orcid_type_preprint:    "Preprint / Article",
        orcid_type_chapter:     "Book Chapter",
        orcid_type_thesis:      "Thesis / Research",

        // IA / ML
        label_ia:               "// fast.ai · pytorch · experiments",
        title_ia_page:          "AI / Machine Learning",
        ia_page_intro:          "Hands-on deep learning projects across audio and computer vision while following the fast.ai and PyTorch courses.",
        ia_filter_all:          "All",
        ia_open_project:        "Open project →",
        ia_back_index:          "← Back to AI / ML",
        ia_sec_problem:         "Problem",
        ia_sec_data:            "Data",
        ia_sec_approach:        "Approach",
        ia_sec_results:         "Results",
        ia_sec_learned:         "What I learned",
        ia_sec_links:           "Links",
        ia_tab_fastai:          "fastai version",
        ia_tab_pytorch:         "PyTorch version",
        ia_link_github:         "GitHub code ↗",
        ia_link_notebook:       "Notebook ↗",
        ia_link_space:          "Hugging Face Spaces demo",
        ia_esc50_title:         "Soundscape classifier: biophony, anthrophony and geophony",
        ia_esc50_summary:       "Mel spectrogram classification across three acoustic ecology categories (ESC-50) using fastai and fold-based validation.",
        ia_esc50_date:          "Dec 2026",
        ia_esc50_problem:       "Can a neural network listen to a soundscape and tell what produces it? It can be animal life (biophony), human activity (anthrophony), or physical phenomena such as rain, wind or the sea (geophony) — Bernie Krause's three acoustic ecology categories. I used them to classify 5-second clips and to analyze long field recordings window by window.",
        ia_esc50_data:          "I used <strong>ESC-50</strong>, a dataset of 2,000 5-second environmental clips across 50 classes. I selected 27 classes that fit unambiguously into one of the three categories, totaling 1,080 clips: 400 biophony, 400 anthrophony and 280 geophony. Each clip is converted into a 224 × 224 Mel spectrogram, turning sound into an image with frequency on the vertical axis and time on the horizontal axis.",
        ia_esc50_fastai_note:   "An image <code>DataBlock</code> and <em>fine-tuning</em> of an ImageNet-pretrained ResNet (<code>resnet18</code> and <code>resnet34</code>). I avoided geometric data augmentation because flipping a spectrogram would swap bass and treble, which makes no physical sense. Cross-validated with ESC-50's 5 official <em>folds</em>.",
        ia_esc50_pytorch_note:  "Pure PyTorch version: coming soon.",
        ia_esc50_results_p1:    "My first figure was <strong>86.6%</strong> accuracy. However, I had split train and validation randomly, and in ESC-50 many clips are different takes from the same original recording (506 out of my 1,080). With a random split, the model can «recognize» a recording in validation that it already heard during training — <strong>data leakage</strong>. The fix was using the dataset's 5 official <em>folds</em>, which keep takes from the same recording together:",
        ia_esc50_results_p2:    "With the smaller model and fewer epochs, leakage barely moved accuracy (around 2 points), though validation loss rose from 0.38 to 0.46. With a larger model and more epochs, leakage inflated accuracy by about <strong>5 points</strong>. The higher the network capacity, the better it memorizes recordings and the more a flawed split misleads. The honest figure for my best model is <strong>around 88%</strong> (5-fold resnet34 average: pending).",
        ia_esc50_learned_1:     "A high number means nothing if validation does not mirror real-world use. The right question is not «how often is it right?», but «how often is it right on recordings it has never heard?».",
        ia_esc50_learned_2:     "How you split data depends on how it was created. In audio, clips from the same recording share room, microphone and source, and the model learns to recognize them.",
        ia_esc50_learned_3:     "Leakage does not always show up in accuracy first. Sometimes it appears in validation loss and grows with model capacity and epochs.",
        ia_esc50_learned_4:     "Picking the «best epoch» by looking at validation is also a subtle form of cheating.",
        ia_esc50_learned_5:     "With 216 validation clips, a 1- or 2-point difference is within noise. Reporting a solid number requires cross-validation.",
        ia_esc50_audio_label:   "// field sample · O Castro, Vigo (acoustic reference)",
        ia_esc50_th_model:      "Model",
        ia_esc50_th_split:      "Split",
        ia_esc50_th_acc:        "Accuracy",
        ia_esc50_r1_model:      "<code>resnet18</code>, 4 epochs",
        ia_esc50_r1_split:      "random (with leakage)",
        ia_esc50_r2_split:      "5 official <em>folds</em>",
        ia_esc50_r2_acc:        "85% to 86.6%",
        ia_esc50_r3_model:      "<code>resnet34</code>, 8 epochs",
        ia_esc50_r4_split:      "official <em>fold</em> 5",
        theme_toggle_label:     "Toggle light/dark theme",
        search_open_label:      "Search archive (⌘K)",
        search_placeholder:     "Search articles, SC sessions, soundscapes, AI…",
        search_empty:           "No matching pages found.",
        search_hint:            "Type to search across all TWISTORES pages."
    }
};

window.T = T;

const SITE_CONFIG = {
    origin: 'https://twistores.vercel.app',
    // Set this to the public origin of Soundscape Recorder, without trailing slash.
    soundscapesFeedOrigin: 'https://field-recorder-beta.vercel.app',
    name: 'TWISTORES',
    author: 'Silvino Díaz Carreras',
    email: 'sarerac@gmail.com',
    description: 'Música, investigación, live coding y soundscapes desde Vigo.',
    defaultImage: '/assets/img/sc-banner.png',
    profileImage: '/assets/img/schmidt/s1.jpeg',
    sameAs: [
        'https://github.com/twistin',
        'https://www.researchgate.net/profile/Silvino-Diaz-Carreras?ev=hdr_xprf',
        'https://uab.academia.edu/SilvinoD%C3%ADazCarreras',
        'https://soundcloud.com/twistin_25/qian',
        'https://www.youtube.com/@twistin-p9'
    ]
};

window.SITE_CONFIG = SITE_CONFIG;

const PAGE_META = {
    'index.html': {
        kind: 'website',
        sourceLang: 'es',
        title: 'TWISTORES | Música, investigación, live coding y soundscapes desde Vigo',
        description: 'Música, investigación, live coding y soundscapes desde Vigo. TWISTORES reúne artículos y ensayos sobre música, tecnología y cultura sonora, sesiones documentadas y grabaciones de campo publicadas.',
        image: '/assets/img/sc-banner.png'
    },
    'pages/articulos.html': {
        kind: 'collection',
        sourceLang: 'es',
        title: 'Artículos sobre música, sociología y tecnología | TWISTORES',
        description: 'Archivo de artículos y ensayos sobre música, sociología, escenas locales y tecnología sonora.',
        image: '/assets/img/escenas-locales-banner.png'
    },
    'pages/ia-ml.html': {
        kind: 'collection',
        sourceLang: 'es',
        title: 'IA / Machine Learning — Proyectos fast.ai y PyTorch | TWISTORES',
        description: 'Proyectos prácticos de aprendizaje profundo en audio y visión artificial siguiendo los cursos de fast.ai y PyTorch.',
        image: '/assets/img/logo-twistores-v2.jpg'
    },
    'pages/ia-esc50-paisajes-sonoros.html': {
        kind: 'project',
        sourceLang: 'es',
        published: '2026-12-08',
        author: 'Silvino Díaz Carreras',
        category: 'IA / Machine Learning',
        topics: ['audio', 'PyTorch', 'fastai', 'ESC-50'],
        title: 'Clasificador de paisajes sonoros (ESC-50) | TWISTORES',
        description: 'Proyecto de clasificación de sonidos ambientales con espectrogramas usando fastai y PyTorch.',
        image: '/assets/img/logo-twistores-v2.jpg'
    },
    'pages/about.html': {
        kind: 'profile',
        sourceLang: 'es',
        title: 'Silvino Díaz Carreras | Investigación, docencia y práctica sonora',
        description: 'Perfil de Silvino Díaz Carreras: investigación musical, docencia, live coding y grabación de paisajes sonoros desde Vigo.',
        image: '/assets/img/schmidt/s1.jpeg'
    },
    'pages/eventos.html': {
        kind: 'collection',
        sourceLang: 'es',
        title: 'Archivo audiovisual y live coding con SuperCollider | TWISTORES',
        description: 'Archivo audiovisual y de live coding de TWISTORES con vídeos publicados, piezas generativas y sesiones documentadas con SuperCollider, DaVinci Resolve y TidalCycles.',
        image: '/assets/img/explorations-paradise/cover.jpg'
    },
    'pages/soundscapes.html': {
        kind: 'collection',
        sourceLang: 'es',
        title: 'Soundscapes y grabaciones de campo | TWISTORES',
        description: 'Archivo publicado de soundscapes y grabaciones de campo de TWISTORES, con fotografías, audio y notas de escucha desde Vigo y su entorno.',
        image: '/assets/img/castro/1.jpg'
    },
    'pages/laboratorio-sintesis-sc.html': {
        kind: 'collection',
        sourceLang: 'es',
        title: 'Laboratorio de síntesis y live coding en SuperCollider | TWISTORES',
        description: 'Cuadernos de sesión, síntesis sustractiva, granular y composición algorítmica documentados en SuperCollider.',
        image: '/assets/img/sc-banner.png'
    }
};

const ARTICLE_META = {
    'pages/venezolanos-galicia-chinita-ourense.html': {
        kind: 'article',
        sourceLang: 'es',
        title: 'Venezolanos en Galicia: la Virgen de la Chinita en Ourense',
        description: 'Etnografía musical y documentación sobre la celebración de la Virgen de la Chinita en Ourense y la diáspora venezolana en Galicia.',
        image: '/assets/img/chinita-ourense/1.jpg',
        section: 'Investigación',
        publishedLabel: 'Abril 2026',
        publishedISO: '2026-04-01',
        readTime: '10 min',
        topics: ['migración', 'etnografía musical', 'Ourense', 'Galicia', 'Virgen de la Chinita'],
        related: [
            'pages/escenas-locales.html',
            'pages/clasismo-y-machismo.html',
            'pages/estado-del-arte-digital.html'
        ]
    },
    'pages/escenas-locales.html': {
        kind: 'article',
        sourceLang: 'es',
        title: 'Escenas musicales locales hoy en día: ¿una herramienta válida?',
        description: 'Una revisión crítica sobre el concepto de escena musical local, su productividad histórica y su reformulación necesaria en la era de las plataformas digitales.',
        image: '/assets/img/escenas-locales-banner.png',
        section: 'Investigación',
        publishedLabel: 'Marzo 2026',
        readTime: '10 min',
        topics: ['escena musical', 'música popular', 'plataformas digitales', 'Vigo'],
        related: [
            'pages/estado-del-arte-digital.html',
            'pages/clasismo-y-machismo.html',
            'pages/music21-musicoloxia-computacional.html'
        ]
    },
    'pages/estado-del-arte-digital.html': {
        kind: 'article',
        sourceLang: 'es',
        title: 'El Estado del Arte Digital',
        description: 'Historia, escenas, pedagogía y futuros de la inteligencia artificial en el arte digital.',
        image: '/assets/img/eniac-computer.jpg',
        section: 'Música & Tecnología',
        publishedLabel: 'Marzo 2026',
        readTime: '24 min',
        topics: ['arte digital', 'inteligencia artificial', 'pedagogía', 'creative coding'],
        related: [
            'pages/musica-son-intelixencia-artificial.html',
            'pages/musicbert-musica-simbolica.html',
            'pages/music21-musicoloxia-computacional.html'
        ]
    },
    'pages/clasismo-y-machismo.html': {
        kind: 'article',
        sourceLang: 'es',
        title: 'Clasismo y machismo en la recepción del trap y el reguetón',
        description: 'Una revisión crítica de la legitimidad cultural, la identidad y el sexismo en la recepción social del trap y el reguetón.',
        image: '/assets/img/sc-banner.png',
        section: 'Otros',
        publishedLabel: 'Texto revisado',
        readTime: '12 min',
        topics: ['trap', 'reguetón', 'clasismo', 'sexismo', 'legitimidad cultural'],
        related: [
            'pages/escenas-locales.html',
            'pages/estado-del-arte-digital.html',
            'pages/son-do-sars-cov-2.html'
        ]
    },
    'pages/music21-musicoloxia-computacional.html': {
        kind: 'article',
        sourceLang: 'gl',
        title: 'Music21: método computacional aplicado á musicoloxía',
        description: 'Music21 é un conxunto de ferramentas de Python para a musicoloxía computacional, desenvolvido no MIT. Permite analizar, xerar e editar música de xeito programático.',
        image: '/assets/img/music21-banner.png',
        section: 'Investigación',
        publishedLabel: '17 febreiro 2022',
        publishedISO: '2022-02-17',
        readTime: '8 min',
        topics: ['musicoloxía computacional', 'Python', 'Music21', 'análise musical'],
        related: [
            'pages/musicbert-musica-simbolica.html',
            'pages/musica-son-intelixencia-artificial.html',
            'pages/estado-del-arte-digital.html'
        ]
    },
    'pages/musica-son-intelixencia-artificial.html': {
        kind: 'article',
        sourceLang: 'gl',
        title: 'A música, o son e a Intelixencia Artificial',
        description: 'Da música algorítmica de Mozart ás redes neuronais de hoxe: un percorrido polo estado da Intelixencia Artificial no campo da música, desde a composición até a industria e a educación.',
        image: '/assets/img/dice-mozart.png',
        section: 'Música & Tecnoloxía',
        publishedLabel: '14 marzo 2022',
        publishedISO: '2022-03-14',
        readTime: '18 min',
        topics: ['intelixencia artificial', 'música', 'educación musical', 'tecnoloxía sonora'],
        related: [
            'pages/musicbert-musica-simbolica.html',
            'pages/son-do-sars-cov-2.html',
            'pages/cacofonia-buraco-negro.html'
        ]
    },
    'pages/musicbert-musica-simbolica.html': {
        kind: 'article',
        sourceLang: 'gl',
        title: 'MusicBERT: PLN e comprensión da música simbólica',
        description: 'MusicBERT é un modelo preentrenado a gran escala para a comprensión da música simbólica, desenvolvido por Microsoft Asia. Inspirado nos avances do procesamento da linguaxe natural, alcanza resultados de vangarda en catro tarefas musicais fundamentais.',
        image: '/assets/img/musicbert-bert-diagram.png',
        section: 'Música & Tecnoloxía',
        publishedLabel: '6 abril 2022',
        publishedISO: '2022-04-06',
        readTime: '8 min',
        topics: ['MusicBERT', 'PLN', 'música simbólica', 'IA musical'],
        related: [
            'pages/music21-musicoloxia-computacional.html',
            'pages/musica-son-intelixencia-artificial.html',
            'pages/estado-del-arte-digital.html'
        ]
    },
    'pages/cacofonia-buraco-negro.html': {
        kind: 'article',
        sourceLang: 'gl',
        title: 'Cacofonía dun buraco negro supermasivo',
        description: 'Un xigantesco estampido sónico e unha profunda cacofonía periódica emanaron do buraco negro supermasivo Powehi, no centro da galaxia M87. Que é o son máis grave da natureza?',
        image: '/assets/img/m87-black-hole.jpeg',
        section: 'Música & Tecnoloxía',
        publishedLabel: '4 marzo 2022',
        publishedISO: '2022-03-04',
        readTime: '10 min',
        topics: ['NASA', 'M87', 'astroacústica', 'sonificación'],
        related: [
            'pages/son-do-sars-cov-2.html',
            'pages/musica-son-intelixencia-artificial.html',
            'pages/estado-del-arte-digital.html'
        ]
    },
    'pages/son-do-sars-cov-2.html': {
        kind: 'article',
        sourceLang: 'gl',
        title: 'O son do SARS-CoV-2',
        description: 'O rumor da pandemia: a sonificación das proteínas do coronavirus polo MIT e a relación entre ciencia, tecnoloxía e creación artística.',
        image: '/assets/img/sons/sons.jpg',
        section: 'Música & Tecnoloxía',
        publishedLabel: '2022',
        readTime: '8 min',
        topics: ['SARS-CoV-2', 'sonificación', 'MIT', 'arte sonoro'],
        related: [
            'pages/cacofonia-buraco-negro.html',
            'pages/musica-son-intelixencia-artificial.html',
            'pages/musicbert-musica-simbolica.html'
        ]
    }
};

const WEBSITE_ID = `${SITE_CONFIG.origin}/#website`;
const PERSON_ID = `${SITE_CONFIG.origin}/pages/about.html#person`;

function normalizeSitePath(pathname) {
    const cleanPath = pathname.split('?')[0].split('#')[0];
    const localMarker = '/html5/';

    if (cleanPath.includes(localMarker)) {
        const localPath = cleanPath.split(localMarker)[1];
        return localPath || 'index.html';
    }

    const trimmed = cleanPath.replace(/^\/+/, '');
    if (!trimmed || trimmed === 'twistores' || trimmed === 'twistores/') return 'index.html';
    if (trimmed === 'index.html') return 'index.html';
    if (trimmed.startsWith('pages/')) return trimmed;
    if (trimmed.startsWith('twistores/')) return trimmed.replace(/^twistores\//, '') || 'index.html';
    return trimmed;
}

function buildAbsoluteUrl(path) {
    if (!path) return SITE_CONFIG.origin;
    if (/^https?:\/\//.test(path)) return path;
    return `${SITE_CONFIG.origin}/${path.replace(/^\/+/, '')}`;
}

function getCurrentPageKey() {
    const normalized = normalizeSitePath(window.location.pathname);
    if (normalized.endsWith('/')) return `${normalized}index.html`;
    return normalized || 'index.html';
}

function getCurrentPageMeta() {
    const pageKey = getCurrentPageKey();
    return ARTICLE_META[pageKey] || PAGE_META[pageKey] || null;
}

function escapeAttr(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
}

function t(key, lang = currentLang) {
    return T[lang]?.[key] || T.es?.[key] || key;
}

function getLanguageLabel(lang) {
    return t(`lang_${lang}_name`);
}

function getCanonicalUrl() {
    return document.querySelector('link[rel="canonical"]')?.href || window.location.href;
}

function getBaseTitle(rawTitle = document.title) {
    return rawTitle.split(/\s+[|—]\s+/)[0].trim();
}

function toAbsolutePageUrl(href) {
    try {
        return new URL(href, getCanonicalUrl()).href;
    } catch {
        return href;
    }
}

function getPersonSchema() {
    return {
        '@type': 'Person',
        '@id': PERSON_ID,
        name: SITE_CONFIG.author,
        url: buildAbsoluteUrl('/pages/about.html'),
        image: buildAbsoluteUrl(SITE_CONFIG.profileImage),
        email: `mailto:${SITE_CONFIG.email}`,
        sameAs: SITE_CONFIG.sameAs,
        knowsAbout: [
            'Sociología de la música',
            'Migration studies',
            'Live coding',
            'Soundscape recording',
            'Creative coding'
        ]
    };
}

function buildStructuredData(pageMeta) {
    if (!pageMeta) return null;

    const pageUrl = getCanonicalUrl();
    const imageUrl = buildAbsoluteUrl(pageMeta.image || SITE_CONFIG.defaultImage);
    const graph = [
        getPersonSchema(),
        {
            '@type': 'WebSite',
            '@id': WEBSITE_ID,
            url: `${SITE_CONFIG.origin}/`,
            name: SITE_CONFIG.name,
            description: SITE_CONFIG.description,
            inLanguage: 'es',
            publisher: { '@id': PERSON_ID }
        }
    ];

    if (pageMeta.kind === 'website') {
        graph[1].description = pageMeta.description;
    } else if (pageMeta.kind === 'profile') {
        graph.push({
            '@type': 'ProfilePage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: pageMeta.title,
            description: pageMeta.description,
            inLanguage: pageMeta.sourceLang,
            mainEntity: { '@id': PERSON_ID },
            isPartOf: { '@id': WEBSITE_ID }
        });
    } else if (pageMeta.kind === 'collection') {
        graph.push({
            '@type': 'CollectionPage',
            '@id': `${pageUrl}#webpage`,
            url: pageUrl,
            name: pageMeta.title,
            description: pageMeta.description,
            inLanguage: pageMeta.sourceLang,
            image: imageUrl,
            isPartOf: { '@id': WEBSITE_ID },
            author: { '@id': PERSON_ID }
        });
    } else if (pageMeta.kind === 'article') {
        const articleSchema = {
            '@type': 'Article',
            '@id': `${pageUrl}#article`,
            headline: pageMeta.title,
            description: pageMeta.description,
            image: imageUrl,
            inLanguage: pageMeta.sourceLang,
            author: { '@id': PERSON_ID },
            publisher: { '@id': PERSON_ID },
            mainEntityOfPage: pageUrl,
            isPartOf: { '@id': WEBSITE_ID }
        };

        if (pageMeta.section) {
            articleSchema.articleSection = pageMeta.section;
        }

        if (pageMeta.topics?.length) {
            articleSchema.keywords = pageMeta.topics.join(', ');
        }

        if (pageMeta.publishedISO) {
            articleSchema.datePublished = pageMeta.publishedISO;
        }

        graph.push(articleSchema);
    } else if (pageMeta.kind === 'project') {
        const projectSchema = {
            '@type': 'TechArticle',
            '@id': `${pageUrl}#project`,
            headline: pageMeta.title,
            description: pageMeta.description,
            image: imageUrl,
            inLanguage: pageMeta.sourceLang,
            author: { '@id': PERSON_ID },
            publisher: { '@id': PERSON_ID },
            mainEntityOfPage: pageUrl,
            isPartOf: { '@id': WEBSITE_ID }
        };

        if (pageMeta.category) {
            projectSchema.articleSection = pageMeta.category;
        }

        if (pageMeta.topics?.length) {
            projectSchema.keywords = pageMeta.topics.join(', ');
        }

        if (pageMeta.published) {
            projectSchema.datePublished = pageMeta.published;
        }

        graph.push(projectSchema);
    }

    return {
        '@context': 'https://schema.org',
        '@graph': graph
    };
}

function injectStructuredData(pageMeta) {
    const schema = buildStructuredData(pageMeta);
    if (!schema) return;

    let script = document.getElementById('twistores-structured-data');
    if (!script) {
        script = document.createElement('script');
        script.id = 'twistores-structured-data';
        script.type = 'application/ld+json';
        document.head.appendChild(script);
    }

    script.textContent = JSON.stringify(schema);
}

function configureLanguageSwitcher(pageMeta) {
    const isArticle = pageMeta?.kind === 'article';

    document.querySelectorAll('.lang-btn').forEach(btn => {
        const lang = btn.dataset.lang;
        const isSourceLang = pageMeta?.sourceLang === lang;

        if (isArticle) {
            btn.disabled = !isSourceLang;
            btn.setAttribute('aria-disabled', String(!isSourceLang));
            btn.title = isSourceLang ? t('lang_original_version') : t('lang_translation_soon');
            btn.setAttribute(
                'aria-label',
                isSourceLang
                    ? `${getLanguageLabel(lang)} · ${t('lang_original_version')}`
                    : `${getLanguageLabel(lang)} · ${t('lang_translation_soon')}`
            );
        } else {
            btn.disabled = false;
            btn.removeAttribute('aria-disabled');
            btn.removeAttribute('title');
            btn.setAttribute('aria-label', getLanguageLabel(lang));
        }
    });
}

function injectArticleEditorialMeta(pageMeta) {
    if (pageMeta?.kind !== 'article') return;

    const article = document.querySelector('.article-content');
    const anchor = article?.querySelector('.article-jumpnav');
    if (!article || !anchor || article.querySelector('.article-editorial-meta[data-generated="1"]')) return;

    const topicsText = pageMeta.topics?.join(' · ');
    const pieces = [
        `<p><strong>${t('meta_author')}:</strong> ${SITE_CONFIG.author}</p>`,
        `<p><strong>${t('meta_original_lang')}:</strong> ${getLanguageLabel(pageMeta.sourceLang)}</p>`
    ];

    if (pageMeta.publishedLabel) {
        pieces.push(`<p><strong>${t('meta_published')}:</strong> ${pageMeta.publishedLabel}</p>`);
    }

    if (pageMeta.section) {
        pieces.push(`<p><strong>${t('meta_category')}:</strong> ${pageMeta.section}</p>`);
    }

    if (topicsText) {
        pieces.push(`<p><strong>${t('meta_topics')}:</strong> ${topicsText}</p>`);
    }

    anchor.insertAdjacentHTML(
        'afterend',
        `<div class="article-editorial-meta fade-in" data-generated="1">${pieces.join('')}</div>`
    );
}

function injectRelatedArticles(pageMeta) {
    if (pageMeta?.kind !== 'article' || !pageMeta.related?.length) return;

    const article = document.querySelector('.article-content');
    if (!article || article.querySelector('.article-related[data-generated="1"]')) return;

    const items = pageMeta.related
        .map(path => {
            const meta = ARTICLE_META[path];
            if (!meta) return '';

            return `
                <a class="article-related-link" href="${path.replace(/^pages\//, '')}">
                    <span class="article-related-title">${meta.title}</span>
                    <span class="article-related-desc">${meta.description}</span>
                </a>
            `;
        })
        .filter(Boolean)
        .join('');

    if (!items) return;

    const shareFooter = article.querySelector('.article-share-footer');
    const section = document.createElement('section');
    section.className = 'article-related fade-in';
    section.dataset.generated = '1';
    section.innerHTML = `
        <h2 class="article-related-heading">${t('related_articles_heading')}</h2>
        <div class="article-related-list">${items}</div>
    `;

    if (shareFooter) {
        article.insertBefore(section, shareFooter);
    } else {
        article.appendChild(section);
    }
}

// ── i18n Engine ───────────────────────────────────────────────────────────────
let currentLang = localStorage.getItem('twistores-lang') || 'es';

function applyLang(lang, options = {}) {
    const { persist = true } = options;
    currentLang = lang;
    if (persist) {
        localStorage.setItem('twistores-lang', lang);
    }

    const dict = T[lang];
    if (!dict) return;

    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.dataset.i18n;
        const value = dict[key] ?? T.es?.[key];
        if (!value) return;
        // Preserve newlines as <br>
        el.innerHTML = value.replace(/\n/g, '<br>');
    });

    // Update lang button active state
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.lang === lang);
    });

    // Update html lang attribute
    document.documentElement.lang =
        lang === 'gl' ? 'gl' : lang === 'en' ? 'en' : 'es';

    ensureSkipLink();
    document.dispatchEvent(new CustomEvent('languageChanged', { detail: { lang } }));
}

function ensureSkipLink() {
    const main = document.querySelector('main');
    if (!main) return;

    if (!main.id) {
        main.id = 'main-content';
    }

    main.setAttribute('tabindex', '-1');

    let skipLink = document.querySelector('.skip-link');
    if (!skipLink) {
        skipLink = document.createElement('a');
        skipLink.className = 'skip-link';
        document.body.insertAdjacentElement('afterbegin', skipLink);
    }

    skipLink.href = `#${main.id}`;
    skipLink.textContent = t('skip_to_main');
}

// ── Theme Engine ──────────────────────────────────────────────────────────────
let currentTheme = document.documentElement.getAttribute('data-theme')
    || localStorage.getItem('twistores-theme')
    || (window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : (document.body.classList.contains('editorial-site') ? 'light' : 'dark'));

function applyTheme(theme, options = {}) {
    const { persist = true } = options;
    currentTheme = theme;
    if (persist) {
        localStorage.setItem('twistores-theme', theme);
    }
    document.documentElement.setAttribute('data-theme', theme);
    const btn = document.getElementById('theme-toggle');
    if (btn) {
        btn.textContent = theme === 'dark' ? '☀' : '☾';
        btn.setAttribute('aria-pressed', String(theme === 'dark'));
        btn.setAttribute('aria-label', t('theme_toggle_label'));
    }
}

function stripTrackingParams() {
    if (!window.location.search || !window.history?.replaceState) return;
    const url = new URL(window.location.href);
    const trackingKeys = ['fbclid', 'gclid', 'dclid', 'gbraid', 'wbraid', 'igshid', 'mc_cid', 'mc_eid', 'si', 'ref_src'];
    let changed = false;
    for (const key of [...url.searchParams.keys()]) {
        if (trackingKeys.includes(key.toLowerCase()) || key.toLowerCase().startsWith('utm_')) {
            url.searchParams.delete(key);
            changed = true;
        }
    }
    if (changed) {
        const clean = url.pathname + (url.searchParams.toString() ? `?${url.searchParams.toString()}` : '') + url.hash;
        window.history.replaceState(null, '', clean);
    }
}

// ── Init & Wiring ─────────────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
    stripTrackingParams();
    const pageMeta = getCurrentPageMeta();

    injectSocialLinks();

    // Apply saved preferences (preserve user language on non-article pages; lock sourceLang on monolingual articles)
    applyTheme(currentTheme, { persist: Boolean(localStorage.getItem('twistores-theme')) });
    const initialLang = pageMeta?.kind === 'article' ? pageMeta.sourceLang : currentLang;
    applyLang(initialLang, { persist: pageMeta?.kind !== 'article' });
    const themeBtnSync = document.getElementById('theme-toggle');
    if (themeBtnSync) themeBtnSync.setAttribute('aria-label', t('theme_toggle_label'));
    configureLanguageSwitcher(pageMeta);
    injectStructuredData(pageMeta);
    injectArticleEditorialMeta(pageMeta);
    injectArticleShare();
    injectRelatedArticles(pageMeta);

    // Theme toggle
    const themeBtn = document.getElementById('theme-toggle');
    if (themeBtn) {
        themeBtn.addEventListener('click', () => {
            applyTheme(currentTheme === 'dark' ? 'light' : 'dark');
        });
    }

    // Lang buttons
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            applyLang(btn.dataset.lang);
            if (themeBtn) themeBtn.setAttribute('aria-label', t('theme_toggle_label'));
        });
    });

    document.querySelectorAll('.lang-switcher').forEach(group => {
        if (!group.hasAttribute('role')) {
            group.setAttribute('role', 'group');
        }
    });

    // Mobile nav toggle
    const navToggleBtn = document.getElementById('nav-toggle');
    const navList = document.getElementById('nav-list');
    if (navToggleBtn && navList) {
        navToggleBtn.setAttribute('aria-controls', navList.id || 'nav-list');
        navToggleBtn.setAttribute('aria-expanded', 'false');

        const closeNav = () => {
            navList.classList.remove('open');
            navToggleBtn.setAttribute('aria-expanded', 'false');
        };

        const toggleNav = (forceOpen) => {
            const shouldOpen = typeof forceOpen === 'boolean' ? forceOpen : !navList.classList.contains('open');
            navList.classList.toggle('open', shouldOpen);
            navToggleBtn.setAttribute('aria-expanded', String(shouldOpen));
        };

        navToggleBtn.addEventListener('click', event => {
            event.stopPropagation();
            toggleNav();
        });

        navList.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => closeNav());
        });

        document.addEventListener('click', event => {
            if (!navList.contains(event.target) && !navToggleBtn.contains(event.target)) {
                closeNav();
            }
        });

        document.addEventListener('keydown', event => {
            if (event.key === 'Escape') {
                closeNav();
            }
        });

        window.addEventListener('resize', () => {
            if (window.innerWidth > 768) {
                closeNav();
            }
        });
    }

    // Scroll fade-in
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.08 });
    document.querySelectorAll('.fade-in').forEach(el => observer.observe(el));

    // Social icons + Share menus (links & article share already injected above)
    initShareButtons();
    initLiteEmbeds();
    initSiteSearch();

    // Ensure scrollable code blocks are keyboard-focusable (WCAG 2.1.1)
    document.querySelectorAll('pre').forEach(el => {
        if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '0');
    });
});

// ── Social Icons SVG ──────────────────────────────────────────────────────────
const SOCIAL_SVGS = {
    email:     `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M3 5h18a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zm0 2v.511l9 6 9-6V7H3zm18 10V9.489l-8.445 5.63a1 1 0 0 1-1.11 0L3 9.489V17h18z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>`,
    twitter:   `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>`,
    soundcloud:`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M1.175 12.225c-.056 0-.094.06-.101.133l-.233 2.154.233 2.105c.007.07.045.128.101.128.05 0 .09-.05.099-.12l.255-2.113-.27-2.154c-.009-.075-.05-.132-.1-.132zm.899-.218c-.069 0-.12.064-.128.145l-.207 2.372.208 2.278c.008.08.059.145.128.145.065 0 .117-.058.127-.138l.234-2.285-.234-2.372c-.01-.082-.062-.145-.128-.145zm.914-.045c-.082 0-.149.076-.157.17l-.184 2.417.185 2.32c.008.095.075.17.157.17.079 0 .147-.07.156-.164l.21-2.326-.21-2.417c-.01-.096-.077-.17-.157-.17zm.9-.167c-.096 0-.174.089-.18.197l-.161 2.584.162 2.456c.006.108.084.197.18.197.094 0 .172-.084.18-.193l.185-2.46-.185-2.584c-.008-.113-.086-.197-.18-.197zm.924-.123c-.108 0-.196.1-.202.218l-.139 2.707.14 2.556c.006.12.094.218.201.218.105 0 .194-.094.2-.212l.16-2.562-.16-2.707c-.006-.12-.095-.218-.2-.218zm.92-.14c-.12 0-.218.11-.222.24l-.117 2.847.117 2.614c.004.13.103.24.222.24.117 0 .215-.107.222-.237l.134-2.617-.134-2.847c-.007-.13-.105-.24-.222-.24zm.94-.062c-.13 0-.237.12-.24.261l-.094 2.91.094 2.667c.003.14.11.261.24.261.13 0 .237-.117.24-.258l.107-2.67-.107-2.91c-.003-.14-.11-.261-.24-.261zm.94-.087c-.144 0-.26.13-.262.28l-.073 2.997.073 2.697c.002.15.118.28.262.28.141 0 .258-.127.261-.276l.083-2.7-.083-2.997c-.003-.15-.12-.28-.262-.28zm.95-.077c-.156 0-.283.138-.284.3l-.05 3.074.05 2.742c.001.16.128.3.284.3.154 0 .28-.136.283-.293l.057-2.749-.057-3.074c-.003-.163-.129-.3-.283-.3zm.97-.1c-.17 0-.308.148-.308.322l-.024 3.174.024 2.757c0 .174.138.322.308.322.168 0 .307-.144.308-.317l.028-2.762-.028-3.174c-.001-.176-.14-.322-.308-.322zm.968-.113c-.18 0-.328.157-.328.343l-.003 3.287.003 2.777c0 .186.148.343.328.343.179 0 .327-.154.328-.338l.003-2.782-.003-3.287c-.001-.188-.149-.343-.328-.343zm5.48.452a4.07 4.07 0 00-1.584.32 5.888 5.888 0 00-5.824-5.124 5.913 5.913 0 00-2.228.433v11.4c0 .238.187.433.428.44h9.208c.24 0 .432-.193.432-.433V12.24a3.896 3.896 0 00-3.897-3.897 3.93 3.93 0 00-3.921 3.921v.003l-.003 5.61"/></svg>`,
    github:    `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>`,
    youtube:   `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.498 6.186a3.016 3.016 0 00-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 00.502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 002.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 002.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`,
    vimeo:     `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M23.977 6.416c-.105 2.338-1.739 5.542-4.902 9.61-3.27 4.248-6.035 6.372-8.296 6.372-1.4 0-2.585-1.294-3.554-3.882-.647-2.372-1.294-4.744-1.941-7.116-.719-2.589-1.49-3.883-2.316-3.883-.18 0-.81.378-1.887 1.132L0 7.188c1.256-1.104 2.487-2.209 3.694-3.313 1.616-1.401 2.83-2.14 3.642-2.217 1.913-.184 3.09 1.124 3.531 3.922.476 3.021.809 4.9 1 5.637.555 2.507 1.165 3.76 1.831 3.76.514 0 1.287-.813 2.319-2.439 1.031-1.626 1.582-2.863 1.652-3.712.146-1.403-.405-2.104-1.652-2.104-.59 0-1.198.136-1.827.407 1.213-3.973 3.529-5.901 6.947-5.786 2.533.073 3.813 1.764 3.84 5.073z"/></svg>`,
    researchgate:`<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M19.586 0c-.818 0-1.508.19-2.073.565-.563.377-.97.936-1.213 1.68a12.52 12.52 0 00-.32 2.247c-.24-.04-.5-.064-.773-.064-.857 0-1.545.234-2.062.704-.516.468-.774 1.106-.774 1.918 0 .867.26 1.536.78 2.01.52.47 1.216.706 2.09.706.273 0 .542-.03.806-.084.265-.054.477-.135.636-.242v.085c0 .482-.155.857-.46 1.125-.306.268-.727.402-1.266.402-.558 0-1.165-.127-1.823-.38a5.617 5.617 0 01-1.568-1.006l-.61 1.12c.44.443 1.022.802 1.75 1.077.73.276 1.45.413 2.163.413 1.085 0 1.938-.295 2.556-.883.62-.59.928-1.41.928-2.46v-3.94c0-.278.085-.502.254-.673.17-.17.4-.257.69-.257.137 0 .266.02.39.062V1.614A2.82 2.82 0 0019.586 0zm-7.25 9.527c-.403 0-.716-.115-.94-.345-.224-.23-.336-.55-.336-.96 0-.41.112-.73.338-.957.226-.226.54-.34.94-.34.402 0 .715.114.94.34.226.227.34.547.34.957 0 .41-.114.73-.34.96-.225.23-.538.345-.94.345zm.93-4.29c-.263.093-.47.256-.62.49a1.4 1.4 0 00-.225.78c0 .26.065.5.2.72.133.22.317.4.55.54.235.14.5.21.794.21.294 0 .56-.07.794-.21.235-.14.418-.32.55-.54.134-.22.2-.46.2-.72 0-.28-.075-.53-.225-.753a1.352 1.352 0 00-.62-.49 2.257 2.257 0 00-.918-.176c-.33 0-.638.06-.92.18v-.03zm-6.59 8.14c.93.822 2.055 1.233 3.374 1.233 1.11 0 2.02-.266 2.727-.797.71-.53 1.063-1.27 1.063-2.217 0-.617-.14-1.12-.42-1.51-.28-.39-.693-.676-1.24-.858a5.22 5.22 0 00-1.86-.274c-.368 0-.668.022-.9.066V7.23c.22.043.52.065.9.065.583 0 1.04-.131 1.372-.394.332-.263.5-.635.5-1.114 0-.44-.145-.782-.432-1.025-.288-.245-.684-.367-1.19-.367-.51 0-.94.16-1.29.48-.35.32-.524.75-.524 1.29v5.89c0 .386-.076.656-.228.81-.152.154-.376.232-.672.232-.267 0-.5-.074-.7-.222-.2-.148-.374-.388-.522-.72l-1.07.71c.2.466.495.83.89 1.09z"/></svg>`,
    academia:  `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M12 3 1 9l11 6 9-4.91V17h2V9L12 3zm0 9.72L5.18 9 12 5.28 18.82 9 12 12.72z"/><path d="M5 11.18V17l7 4 7-4v-5.82l-2 1.09V15.8l-5 2.86-5-2.86v-3.53z"/></svg>`
};

// ── Social Icons Builder ───────────────────────────────────────────────────────
function buildSocialLinks(className = 'social-links') {
    const profiles = [
        {
            key: 'email',
            href: 'mailto:sarerac@gmail.com',
            label: 'Email'
        },
        {
            key: 'github',
            href: 'https://github.com/twistin',
            label: 'GitHub'
        },
        {
            key: 'researchgate',
            href: 'https://www.researchgate.net/profile/Silvino-Diaz-Carreras?ev=hdr_xprf',
            label: 'ResearchGate'
        },
        {
            key: 'academia',
            href: 'https://uab.academia.edu/SilvinoD%C3%ADazCarreras',
            label: 'Academia.edu'
        },
        {
            key: 'soundcloud',
            href: 'https://soundcloud.com/twistin_25/qian',
            label: 'SoundCloud'
        },
        {
            key: 'youtube',
            href: 'https://www.youtube.com/@twistin-p9',
            label: 'YouTube'
        },
    ];
    return `<div class="${className}">${profiles.map(p =>
        `<a href="${p.href}" class="social-link" target="_blank" rel="noopener" aria-label="${p.label}" title="${p.label}">${SOCIAL_SVGS[p.key]}</a>`
    ).join('')}</div>`;
}

// ── Social Icons Injection (runs at page load from main DOMContentLoaded) ─────
function injectSocialLinks() {
    document.querySelectorAll('.footer-brand').forEach(el => {
        if (!el.querySelector('.social-links')) {
            el.insertAdjacentHTML('beforeend', buildSocialLinks('footer-social'));
        }
    });
    const sidebarContact = document.querySelector('.about-sidebar-box:last-of-type .sidebar-list');
    if (sidebarContact && !sidebarContact.nextElementSibling?.classList.contains('social-links')) {
        sidebarContact.insertAdjacentHTML('afterend', buildSocialLinks());
    }
}

// ── Article Share Injection ───────────────────────────────────────────────────
function injectArticleShare() {
    document.querySelectorAll('.article-content').forEach(article => {
        if (!article.querySelector('.article-share-footer')) {
            const title = escapeAttr(getBaseTitle());
            article.insertAdjacentHTML('beforeend', `
                <div class="article-share-footer fade-in">
                    <span class="page-intro">${t('share_article_prompt')}</span>
                    <div class="share-wrap" data-share-title="${title}">
                        <button class="share-btn" type="button" aria-haspopup="menu" aria-expanded="false">${t('share_article_btn')}</button>
                    </div>
                </div>
            `);
        }
    });
}

// ── Share Button Logic ────────────────────────────────────────────────────────
function initShareButtons() {
    const closeShareMenus = (exceptMenu = null) => {
        document.querySelectorAll('.share-menu.open').forEach(menu => {
            if (menu === exceptMenu) return;
            menu.classList.remove('open');
            menu.parentElement.querySelector('.share-btn')?.setAttribute('aria-expanded', 'false');
        });
    };

    document.querySelectorAll('.share-btn').forEach(btn => {
        if (btn.dataset.shareInited) return;
        btn.dataset.shareInited = '1';

        const wrap  = btn.closest('.share-wrap');
        const card  = btn.closest('[data-share-title]') || btn.closest('.card') || btn.closest('.feature-panel') || btn.closest('.session-card');
        const title = btn.dataset.shareTitle || wrap?.dataset?.shareTitle || card?.dataset?.shareTitle || document.title;
        let pageUrl = btn.dataset.shareUrl || wrap?.dataset?.shareUrl || card?.dataset?.shareUrl || '';
        
        if (!pageUrl && card) {
            const link = card.querySelector('.card-link') || card.querySelector('.feature-panel-actions a') || card.querySelector('a.btn');
            if (link) pageUrl = toAbsolutePageUrl(link.getAttribute('href'));
        }
        if (!pageUrl) {
            pageUrl = getCanonicalUrl();
        }

        btn.addEventListener('click', e => {
            e.stopPropagation();
            // Native share (only on mobile to ensure desktop shows custom social links)
            const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
            if (isMobile && navigator.share) {
                navigator.share({ title, url: pageUrl }).catch(() => {});
                return;
            }
            // Show/hide dropdown
            let menu = btn.parentElement.querySelector('.share-menu');
            if (!menu) {
                // Build menu lazily
                const enc = encodeURIComponent;
                const twUrl = `https://x.com/intent/tweet?text=${enc(title)}&url=${enc(pageUrl)}`;
                const bskyUrl = `https://bsky.app/intent/compose?text=${enc(title + ' ' + pageUrl)}`;
                const liUrl = `https://www.linkedin.com/sharing/share-offsite/?url=${enc(pageUrl)}`;
                const waUrl = `https://api.whatsapp.com/send?text=${enc(title + ' — ' + pageUrl)}`;
                const fbUrl = `https://www.facebook.com/sharer/sharer.php?u=${enc(pageUrl)}`;
                const tgUrl = `https://t.me/share/url?url=${enc(pageUrl)}&text=${enc(title)}`;
                btn.insertAdjacentHTML('afterend', `
                <div class="share-menu" role="menu">
                    <button class="share-option js-share-ig" type="button">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                        Instagram
                    </button>
                    <a class="share-option" href="${twUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.253 5.622zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
                        X / Twitter
                    </a>
                    <a class="share-option" href="${bskyUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M12 10.8c-1.087-2.114-4.046-6.053-6.798-7.995C2.566 1.01 1.6 1.487 1.6 3.085c0 3.23.957 8.01 3.55 10.457-3.23-.33-6.75-2.072-3.15 6.172 4.417 8.29 8.2-1.393 10-5.714 1.8 4.32 5.583 14.004 10 5.714 3.6-8.244.08-6.502-3.15-6.172 2.593-2.447 3.55-7.227 3.55-10.457 0-1.598-.966-2.075-3.602-.28C16.046 4.747 13.087 8.686 12 10.8z"/></svg>
                        Bluesky
                    </a>
                    <a class="share-option" href="${liUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>
                        LinkedIn
                    </a>
                    <a class="share-option" href="${waUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M12.04 2c-5.46 0-9.91 4.45-9.91 9.91 0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21 5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.816 9.816 0 0 0 12.04 2m.01 1.67c2.2 0 4.26.86 5.82 2.42a8.225 8.225 0 0 1 2.41 5.83c0 4.54-3.7 8.24-8.24 8.24-1.48 0-2.93-.39-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.196 8.196 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.24-8.24M8.53 7.33c-.16 0-.42.06-.64.3-.22.24-.85.83-.85 2.02 0 1.19.87 2.34.99 2.5.12.16 1.7 2.6 4.12 3.65.58.25 1.02.4 1.38.52.58.18 1.11.16 1.53.1.47-.07 1.45-.59 1.65-1.16.21-.57.21-1.06.15-1.16-.06-.1-.22-.16-.47-.29-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.78.96-.14.16-.29.18-.54.06-.24-.12-1.04-.38-1.97-1.21-.73-.65-1.22-1.45-1.36-1.7-.14-.24-.01-.38.11-.5.11-.11.24-.29.37-.43.12-.14.16-.25.25-.41.08-.16.04-.31-.02-.43s-.55-1.33-.76-1.82c-.2-.48-.41-.42-.56-.43h-.48z"/></svg>
                        WhatsApp
                    </a>
                    <a class="share-option" href="${fbUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.469h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.469h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                        Facebook
                    </a>
                    <a class="share-option" href="${tgUrl}" target="_blank" rel="noopener">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm4.64 6.8c-.15 1.58-.8 5.42-1.13 7.19-.14.75-.42 1-.68 1.03-.58.05-1.02-.38-1.58-.75-.88-.58-1.38-.94-2.23-1.5-.99-.65-.35-1.01.22-1.59.15-.15 2.71-2.48 2.76-2.69a.2.2 0 0 0-.05-.18c-.06-.05-.14-.03-.21-.02-.09.02-1.49.95-4.22 2.79-.4.27-.76.41-1.08.4-.36-.01-1.04-.2-1.55-.37-.63-.2-1.12-.31-1.08-.66.02-.18.27-.36.75-.55 2.92-1.27 4.86-2.11 5.83-2.51 2.78-1.16 3.35-1.36 3.73-1.36.08 0 .27.02.39.12.1.08.13.19.14.27-.01.06.01.24 0 .38z"/></svg>
                        Telegram
                    </a>
                    <button class="share-option js-copy-link" data-copy="${escapeAttr(pageUrl)}">
                        <svg viewBox="0 0 24 24" style="width:13px;height:13px;fill:currentColor"><path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/></svg>
                        ${t('share_copy_link')}
                    </button>
                </div>`);
                menu = btn.parentElement.querySelector('.share-menu');

                // Wire Instagram share button
                menu.querySelector('.js-share-ig')?.addEventListener('click', ev => {
                    ev.stopPropagation();
                    const b = ev.currentTarget;
                    const orig = b.innerHTML;
                    navigator.clipboard?.writeText(pageUrl).then(() => {
                        b.textContent = t('share_copied');
                        setTimeout(() => { b.innerHTML = orig; }, 1800);
                    });
                    if (navigator.share) {
                        navigator.share({ title, text: title, url: pageUrl }).catch(() => {});
                    } else {
                        window.open('https://www.instagram.com', '_blank', 'noopener,noreferrer');
                    }
                });

                // Wire copy button
                menu.querySelector('.js-copy-link')?.addEventListener('click', ev => {
                    ev.stopPropagation();
                    navigator.clipboard?.writeText(pageUrl).then(() => {
                        const b = ev.currentTarget;
                        const orig = b.innerHTML;
                        b.innerHTML = t('share_copied');
                        setTimeout(() => {
                            b.innerHTML = orig;
                            menu.classList.remove('open');
                            btn.setAttribute('aria-expanded', 'false');
                        }, 1400);
                    });
                });
            }
            closeShareMenus(menu);
            menu.classList.toggle('open');
            btn.setAttribute('aria-expanded', String(menu.classList.contains('open')));
        });
    });

    // Wire any standalone copy-text buttons (e.g. data-copy-text)
    document.querySelectorAll('[data-copy-text]').forEach(copyBtn => {
        if (copyBtn.dataset.copyTextInited) return;
        copyBtn.dataset.copyTextInited = '1';
        copyBtn.addEventListener('click', ev => {
            ev.preventDefault();
            const textToCopy = copyBtn.getAttribute('data-copy-text') || '';
            navigator.clipboard?.writeText(textToCopy).then(() => {
                const orig = copyBtn.innerHTML;
                copyBtn.innerHTML = `✓ Copiado al portapapeles`;
                setTimeout(() => { copyBtn.innerHTML = orig; }, 2000);
            });
        });
    });

    // Close on outside click
    document.addEventListener('click', e => {
        if (!e.target.closest('.share-wrap')) {
            closeShareMenus();
        }
    }, { capture: true });

    document.addEventListener('keydown', e => {
        if (e.key === 'Escape') {
            closeShareMenus();
        }
    });
}

// ── Lite Video Embeds (click-to-load) ─────────────────────────────────────────
function initLiteEmbeds() {
    document.querySelectorAll('.lite-embed[data-embed-src]').forEach(btn => {
        if (btn.dataset.liteInited) return;
        btn.dataset.liteInited = '1';
        btn.addEventListener('click', () => {
            const rawSrc = btn.dataset.embedSrc || '';
            try {
                const url = new URL(rawSrc);
                if (url.protocol !== 'https:') return;
                if (btn.dataset.embedProvider === 'vimeo') {
                    url.searchParams.set('dnt', '1');
                }
                url.searchParams.set('autoplay', '1');
                const iframe = document.createElement('iframe');
                iframe.src = url.href;
                iframe.title = btn.dataset.embedTitle || 'Vídeo';
                iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen; web-share';
                iframe.allowFullscreen = true;
                iframe.referrerPolicy = 'strict-origin-when-cross-origin';
                iframe.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;border:0;';
                btn.replaceWith(iframe);
            } catch {}
        });
    });
}

// ── Static Site Search (⌘K / Ctrl+K) ──────────────────────────────────────────
function initSiteSearch() {
    const controls = document.querySelector('.header-controls');
    if (!controls || controls.querySelector('.search-trigger')) return;

    const trigger = document.createElement('button');
    trigger.className = 'search-trigger';
    trigger.type = 'button';
    trigger.setAttribute('aria-label', t('search_open_label'));
    trigger.title = t('search_open_label');
    trigger.innerHTML = '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>';
    controls.insertAdjacentElement('afterbegin', trigger);

    const dialog = document.createElement('dialog');
    dialog.className = 'site-search-dialog';
    dialog.setAttribute('aria-label', t('search_open_label'));
    dialog.innerHTML = `
        <div class="site-search-head">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input class="site-search-input" type="search" autocomplete="off" spellcheck="false" placeholder="${escapeAttr(t('search_placeholder'))}" aria-label="${escapeAttr(t('search_placeholder'))}">
            <button class="site-search-close" type="button" aria-label="Cerrar">ESC</button>
        </div>
        <div class="site-search-results" role="region" aria-live="polite"></div>
    `;
    document.body.appendChild(dialog);

    const input = dialog.querySelector('.site-search-input');
    const closeBtn = dialog.querySelector('.site-search-close');
    const resultsEl = dialog.querySelector('.site-search-results');
    let indexCache = null;

    const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');

    async function loadIndex() {
        if (indexCache) return indexCache;
        const prefix = window.location.pathname.includes('/pages/') ? '../' : '';
        try {
            const res = await fetch(`${prefix}assets/search-index.json`);
            if (!res.ok) return [];
            const data = await res.json();
            indexCache = Array.isArray(data) ? data.map(item => ({
                ...item,
                _title: norm(item.title),
                _headings: norm(item.headings),
                _desc: norm(item.description),
                _text: norm(item.text),
                _cat: norm(item.category)
            })) : [];
            return indexCache;
        } catch {
            return [];
        }
    }

    function renderResults(items, query) {
        resultsEl.textContent = '';
        if (!query) {
            const hint = document.createElement('p');
            hint.className = 'site-search-empty';
            hint.textContent = t('search_hint');
            resultsEl.appendChild(hint);
            return;
        }
        if (!items.length) {
            const empty = document.createElement('p');
            empty.className = 'site-search-empty';
            empty.textContent = t('search_empty');
            resultsEl.appendChild(empty);
            return;
        }
        const prefix = window.location.pathname.includes('/pages/') ? '../' : '';
        items.slice(0, 10).forEach(item => {
            const a = document.createElement('a');
            a.className = 'site-search-item';
            a.href = `${prefix}${item.url.replace(/^\/+/, '')}`;

            const meta = document.createElement('span');
            meta.className = 'site-search-item-meta';
            meta.textContent = item.category;

            const title = document.createElement('span');
            title.className = 'site-search-item-title';
            title.textContent = item.title;

            a.append(meta, title);
            if (item.description) {
                const desc = document.createElement('span');
                desc.className = 'site-search-item-desc';
                desc.textContent = item.description;
                a.appendChild(desc);
            }
            resultsEl.appendChild(a);
        });
    }

    async function runSearch() {
        const q = norm(input.value.trim());
        if (!q) {
            renderResults([], '');
            return;
        }
        const tokens = q.split(/\s+/).filter(Boolean);
        const docs = await loadIndex();
        const scored = [];
        for (const doc of docs) {
            let score = 0;
            let matchedAll = true;
            for (const tok of tokens) {
                let s = 0;
                if (doc._title.includes(tok)) s += 4;
                if (doc._cat.includes(tok)) s += 3;
                if (doc._headings.includes(tok)) s += 2;
                if (doc._desc.includes(tok)) s += 1.5;
                if (doc._text.includes(tok)) s += 1;
                if (s === 0) { matchedAll = false; break; }
                score += s;
            }
            if (matchedAll) scored.push({ doc, score });
        }
        scored.sort((a, b) => b.score - a.score);
        renderResults(scored.map(s => s.doc), q);
    }

    async function openSearch() {
        if (!dialog.open) {
            dialog.showModal();
        }
        input.placeholder = t('search_placeholder');
        input.setAttribute('aria-label', t('search_placeholder'));
        input.focus();
        input.select();
        await loadIndex();
        runSearch();
    }

    trigger.addEventListener('click', openSearch);
    closeBtn.addEventListener('click', () => dialog.close());
    dialog.addEventListener('click', e => {
        if (e.target === dialog) dialog.close();
    });
    input.addEventListener('input', runSearch);

    document.addEventListener('keydown', e => {
        if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
            e.preventDefault();
            if (dialog.open) dialog.close();
            else openSearch();
        }
    });

    document.addEventListener('languageChanged', () => {
        trigger.setAttribute('aria-label', t('search_open_label'));
        trigger.title = t('search_open_label');
        dialog.setAttribute('aria-label', t('search_open_label'));
        input.placeholder = t('search_placeholder');
        input.setAttribute('aria-label', t('search_placeholder'));
    });
}
