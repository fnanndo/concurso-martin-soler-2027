/* ==========================================================================
   SISTEMA MULTILINGÜE (7 IDIOMAS + DETECCIÓN AUTOMÁTICA DE NAVEGADOR)
   ES (Principal) · EN · VAL · PT · FR · DE · RU (Cirílico / Русский)
   ========================================================================== */

window.I18N_LANGS = [
  { code: "es", htmlLang: "es", short: "ES", label: "Español", poster: "assets/img/brand/cartel_x_es.jpg" },
  { code: "en", htmlLang: "en", short: "EN", label: "English", poster: "assets/img/brand/cartel_x_en.jpg" },
  { code: "val", htmlLang: "ca", short: "VAL", label: "Valencià", poster: "assets/img/brand/cartel_x_val.jpg" },
  { code: "pt", htmlLang: "pt", short: "PT", label: "Português", poster: "assets/img/brand/cartel_x_es.jpg" },
  { code: "fr", htmlLang: "fr", short: "FR", label: "Français", poster: "assets/img/brand/cartel_x_en.jpg" },
  { code: "de", htmlLang: "de", short: "DE", label: "Deutsch", poster: "assets/img/brand/cartel_x_en.jpg" },
  { code: "ru", htmlLang: "ru", short: "РУС", label: "Русский", poster: "assets/img/brand/cartel_x_en.jpg" }
];

window.I18N = {
  es: {
    pageTitle: "X Concurso Internacional de Canto «Martín y Soler» · 2027 · Polinyà de Xúquer",
    topBarDates: "X EDICIÓN ANIVERSARIO · 5 – 7 DE MARZO DE 2027 · POLINYÀ DE XÚQUER (VALENCIA)",
    langLabel: "Idioma",
    nav: {
      home: "Inicio",
      prizes: "Premios",
      bases: "Bases",
      program: "Programa",
      jornadas: "Jornadas",
      news: "Noticias",
      history: "Histórico", menu: "Menú",
      videos: "Vídeos",
      contact: "Contacto",
      cta: "Inscripciones 2027"
    },
    hero: {
      kicker: "X EDICIÓN ANIVERSARIO · MÚSICA · VOZ · ÓPERA",
      line1: "CONCURSO INTERNACIONAL DE CANTO",
      composer: "Martín y Soler",
      subtitle: "Diez ediciones impulsando las grandes voces líricas del mañana desde el corazón de Valencia.",
      dates: "5 – 7 DE MARZO DE 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (Valencia, España)",
      ctaPrimary: "Prepárate para participar",
      ctaSecondary: "Ver premios y bases",
      statusPill: "Inscripciones y bases 2027 próximamente",
      countdownLabel: "Cuenta atrás para la X Edición",
      days: "Días", hours: "Horas", mins: "Min"
    },
    stats: [
      { value: "X", label: "Edición Aniversario (2017–2027)" },
      { value: "18–35", label: "Años · Todas las nacionalidades" },
      { value: "+8.000 €", label: "En premios, recitales y contratos*" },
      { value: "9", label: "Ediciones internacionales celebradas" }
    ],
    stageCallout: {
      eyebrow: "Tu escenario en 2027",
      title: "Un escenario internacional ante directores artísticos, agentes y programadores de ópera",
      text: "El Concurso Internacional de Canto «Martín y Soler» abre las puertas del circuito profesional a cantantes líricos de todo el mundo. Muy pronto publicaremos las bases oficiales y la apertura de inscripciones para nuestra X Edición Aniversario.",
      btnNotify: "Solicitar aviso de apertura",
      btnPoster: "Ver cartel oficial X Edición",
      ageNote: "Dirigido a cantantes de entre 18 y 35 años de cualquier nacionalidad · Homenaje a Vicente Martín y Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Dotación y proyección profesional",
      title: "Premios del Concurso",
      subtitle: "Premios económicos, recitales en temporada, proyección internacional y premios especiales. Dotación de referencia de la IX Edición; la dotación definitiva de la X Edición (2027) se confirmará en las bases oficiales próximamente.",
      refBadge: "Referencia IX Edición · X Edición 2027 por confirmar",
      mainTitle: "Premios Principales",
      specialTitle: "Premios Especiales y Contratos Artísticos",
      main: [
        { rank: "1.er Premio Absoluto", amount: "3.500 €", detail: "Dotación económica, diploma acreditativo y recital en la temporada siguiente." },
        { rank: "2.º Premio", amount: "2.000 €", detail: "Dotación económica, diploma acreditativo y recital en la temporada siguiente." },
        { rank: "3.er Premio", amount: "750 € – 1.000 €", detail: "Dotación económica y diploma acreditativo (dotación 2027 por confirmar en bases)." }
      ],
      special: [
        { name: "Premio «Claudia Montero»", value: "750 € + Publicación", desc: "A la mejor interpretación de una obra de mujer compositora en la fase final, más publicación de artículo en la revista Foro de Investigaciones Musicales." },
        { name: "Premios «Harmonia del Parnàs»", value: "500 € + Concierto", desc: "Modalidad Nacional (concierto en España) y Modalidad Internacional (concierto en el extranjero)." },
        { name: "Premio Zelaya Artists", value: "Representación artística", desc: "Contrato de representación exclusiva con la agencia internacional Zelaya Artists." },
        { name: "Premio del Público", value: "300 €", desc: "Otorgado por votación del público asistente a la Gran Final en Polinyà de Xúquer." },
        { name: "Premio «Silvia Chicano»", value: "Recital en Costa Rica", desc: "Invitación a recital lírico internacional en Costa Rica." }
      ]
    },
    program: {
      eyebrow: "Calendario X Edición · 2027",
      title: "Programa y Jurado 2027",
      subtitle: "Tres días de audiciones públicas y Gran Final en el Auditorio del Centre Cultural Ausiàs March (Polinyà de Xúquer).",
      days: [
        { day: "05", month: "MAR", title: "Acreditación y Primera Fase", desc: "Recepción de candidatos, entrega de partituras y pruebas eliminatorias abiertas al público. Horarios detallados próximamente." },
        { day: "06", month: "MAR", title: "Semifinal Internacional", desc: "Audiciones de semifinalistas ante el tribunal internacional. Horarios detallados próximamente." },
        { day: "07", month: "MAR", title: "Gran Final y Gala de Premios", desc: "Concierto final con los cantantes seleccionados, deliberación del jurado y entrega oficial de premios." }
      ],
      jury2027Badge: "Próximamente",
      jury2027Title: "Jurado Internacional · X Edición (2027)",
      jury2027Text: "El tribunal de la X Edición volverá a reunir a destacados directores artísticos, agentes, programadores de teatros y pedagogos internacionales de Europa y América. Los nombres confirmados se anunciarán próximamente.",
      jury2027Btn: "Ver Jurado de la IX Edición (2026)"
    },
    bases: {
      eyebrow: "Reglamento y documentación oficial",
      title: "Bases e Inscripciones",
      noticeTitle: "Bases e inscripciones de la X Edición (2027) — Próximamente",
      noticeText: "Las bases oficiales y el formulario online de la X Edición se publicarán en breve en castellano, valenciano e inglés. Mientras tanto, puedes consultar toda la documentación de la IX Edición (2026) como referencia para preparar tu repertorio.",
      quickTitle: "Guía orientativa (referencia edición anterior)",
      quickItems: [
        "Edad: cantantes líricos de entre 18 y 35 años de cualquier nacionalidad.",
        "Repertorio habitual: 8 obras (4 canciones de concierto + 4 arias de ópera, zarzuela u oratorio) y 1 obra opcional de mujer compositora (máx. 6 min) para el Premio «Claudia Montero».",
        "Pianista acompañante: cada participante puede acudir con su propio pianista o solicitar uno de los repertoristas recomendados por la organización.",
        "Consultas oficiales: concurscantpx@gmail.com"
      ],
      pdfTitle: "Biblioteca de PDFs oficiales (Referencia IX Edición · 2026)",
      downloadBtn: "Descargar PDF"
    },
    jornadas: {
      eyebrow: "Formación, reflexión y networking · 2027",
      title: "Jornadas Internacionales de Profesionales del Canto Lírico",
      datesBadge: "Fechas preliminares: 22 – 25 de septiembre de 2027 · Valencia",
      statusNote: "Programación e inscripciones próximamente",
      intro: "Un encuentro único diseñado para acompañar el desarrollo artístico y profesional de jóvenes cantantes en contacto directo con directores artísticos, programadores, agentes, productores y pedagogos del circuito lírico internacional.",
      prelimTitle: "Información preliminar — Edición 2027",
      prelimItems: [
        "Fechas previstas: del 22 al 25 de septiembre de 2027 (en edición independiente al concurso de marzo).",
        "Nuevo formato renovado en preparación, con especial protagonismo para ganadores, talleres prácticos, mesas redondas y encuentros directos con profesionales del sector.",
        "Programa completo, sedes y apertura de inscripciones: próximamente."
      ],
      archiveSummaryBtn: "Ver memoria de las V Jornadas (Abril 2026)",
      archiveText: "Las V Jornadas (20–21 de abril de 2026, en el IVC y Clemente Pianos de Valencia) reunieron conferencias y talleres con Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal y Allex Aguilera, junto con mesas redondas, «Un café con el jurado» y un Showcase."
    },
    news: {
      eyebrow: "Actualidad y archivo de prensa",
      title: "Noticias",
      subtitle: "Crónicas, comunicados y archivo completo de noticias del certamen.",
      readMore: "Leer noticia completa"
    },
    history: {
      eyebrow: "Diez años de excelencia lírica (2017–2026)",
      title: "Ediciones Anteriores e Histórico",
      about: "El Concurso Internacional de Canto «Martín y Soler» nace en el año 2017 por iniciativa del Ayuntamiento de Polinyà de Xúquer (Valencia), con el propósito de apoyar y potenciar el futuro de jóvenes cantantes líricos de todas las nacionalidades, rindiendo homenaje al célebre compositor valenciano Vicente Martín y Soler.",
      winnersLabel: "Palmarés",
      finalistsLabel: "Diplomas de finalista",
      gallery2026Title: "Galería fotográfica · Final IX Edición (2026)",
      jury2026Title: "Tribunal Internacional · IX Edición (2026)"
    },
    videos: {
      eyebrow: "Archivo audiovisual oficial",
      title: "Vídeos de Ediciones Anteriores",
      subtitle: "Revive las finales, galas y reportajes oficiales del Concurso Internacional de Canto «Martín y Soler» en YouTube.",
      watchLabel: "Reproducir vídeo"
    },
    testimonials: {
      eyebrow: "Voces del certamen",
      title: "Testimonios"
    },
    apoyos: {
      eyebrow: "Organización y respaldo institucional",
      title: "Apoyos e Instituciones",
      ivcNote: "Este proyecto ha contado con el apoyo del Institut Valencià de Cultura, a través de las Ayudas al Fomento de Actividades Musicales 2026 (modalidad Concursos), con una ayuda concedida de 9.059,45 €. Agradecemos a las instituciones y aliados que impulsan el talento de nuestras jóvenes promesas."
    },
    contact: {
      eyebrow: "Atención a participantes y prensa",
      title: "Contacto y Aviso de Inscripciones",
      subtitle: "¿Tienes dudas sobre la X Edición o quieres recibir un aviso cuando se publiquen las bases 2027? Escríbenos directamente.",
      venueLabel: "Sede oficial",
      venueText: "Auditorio del Centre Cultural Ausiàs March · Polinyà de Xúquer (Valencia, España)",
      emailLabel: "Correo oficial",
      socialLabel: "Redes sociales oficiales",
      formTitle: "Enviar consulta o solicitar aviso 2027",
      fName: "Nombre completo",
      fEmail: "Correo electrónico",
      fTopic: "Motivo",
      topics: ["Aviso de apertura de inscripciones 2027", "Consulta sobre bases y repertorio", "Información sobre Jornadas 2027", "Prensa / Colaboraciones"],
      fMsg: "Mensaje",
      fSubmit: "Abrir mensaje por correo",
      fCopy: "Copiar mensaje",
      copied: "¡Mensaje copiado! Puedes enviarlo a concurscantpx@gmail.com."
    },
    footer: {
      rights: "Concurso Internacional de Canto «Martín y Soler» · Polinyà de Xúquer (Valencia, España)",
      org: "Organizan Ajuntament de Polinyà de Xúquer y Asociación TEMPUS de Música · Dirección artística: Marian Rosa Montagut"
    },
    close: "Cerrar"
  },

  en: {
    pageTitle: "10th International Singing Competition «Martín y Soler» · 2027 · Polinyà de Xúquer",
    topBarDates: "10TH ANNIVERSARY EDITION · 5 – 7 MARCH 2027 · POLINYÀ DE XÚQUER (VALENCIA, SPAIN)",
    langLabel: "Language",
    nav: {
      home: "Home", prizes: "Prizes", bases: "Rules", program: "Schedule",
      jornadas: "Symposium", news: "News", history: "Archive", menu: "Menu", videos: "Videos",
      contact: "Contact", cta: "2027 Registration"
    },
    hero: {
      kicker: "10TH ANNIVERSARY EDITION · MUSIC · VOICE · OPERA",
      line1: "INTERNATIONAL SINGING COMPETITION",
      composer: "Martín y Soler",
      subtitle: "Ten editions launching tomorrow's leading opera voices from the heart of Valencia.",
      dates: "5 – 7 MARCH 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (Valencia, Spain)",
      ctaPrimary: "Prepare to Apply",
      ctaSecondary: "Prizes & Rules",
      statusPill: "2027 Rules & Registration opening soon",
      countdownLabel: "Countdown to the 10th Edition",
      days: "Days", hours: "Hours", mins: "Min"
    },
    stats: [
      { value: "X", label: "Anniversary Edition (2017–2027)" },
      { value: "18–35", label: "Age · All nationalities welcome" },
      { value: "+8,000 €", label: "In prizes, recitals & contracts*" },
      { value: "9", label: "International editions held" }
    ],
    stageCallout: {
      eyebrow: "Your Stage in 2027",
      title: "Perform before international opera artistic directors, artist managers, and programmers",
      text: "The «Martín y Soler» International Singing Competition connects gifted young singers from across the globe with leading opera houses and festivals. Official 2027 rules and online applications will open very soon.",
      btnNotify: "Request opening alert",
      btnPoster: "View 10th Edition official poster",
      ageNote: "Open to classical singers aged 18–35 of any nationality · Tribute to Vicente Martín y Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Awards & Career Projection",
      title: "Competition Prizes",
      subtitle: "Cash awards, season recitals, international concert engagements, and special prizes. Reference awards from the 9th Edition; final 2027 awards will be confirmed in the upcoming official rules.",
      refBadge: "9th Edition Reference · 2027 Awards to be confirmed",
      mainTitle: "Main Prizes",
      specialTitle: "Special Prizes & Artistic Contracts",
      main: [
        { rank: "1st Absolute Prize", amount: "3,500 €", detail: "Cash award, official diploma, and recital in the following season." },
        { rank: "2nd Prize", amount: "2,000 €", detail: "Cash award, official diploma, and recital in the following season." },
        { rank: "3rd Prize", amount: "750 € – 1,000 €", detail: "Cash award and official diploma (2027 allocation to be confirmed in rules)." }
      ],
      special: [
        { name: "«Claudia Montero» Prize", value: "750 € + Publication", desc: "Best performance of a work by a woman composer in the Final, plus an article in Foro de Investigaciones Musicales." },
        { name: "«Harmonia del Parnàs» Prizes", value: "500 € + Concert", desc: "National Prize (concert in Spain) and International Prize (concert abroad)." },
        { name: "Zelaya Artists Prize", value: "Artist Management", desc: "Exclusive artist representation contract with international agency Zelaya Artists." },
        { name: "Audience Prize", value: "300 €", desc: "Awarded by audience vote at the Grand Final in Polinyà de Xúquer." },
        { name: "«Silvia Chicano» Prize", value: "Recital in Costa Rica", desc: "Invitation to perform an international vocal recital in Costa Rica." }
      ]
    },
    program: {
      eyebrow: "10th Edition Calendar · 2027",
      title: "2027 Schedule & Jury",
      subtitle: "Three days of public rounds and Grand Final at the Centre Cultural Ausiàs March Auditorium in Polinyà de Xúquer.",
      days: [
        { day: "05", month: "MAR", title: "Accreditation & First Round", desc: "Candidate check-in, score submission, and public preliminary rounds. Detailed times coming soon." },
        { day: "06", month: "MAR", title: "International Semifinal", desc: "Public semifinal auditions before the international jury. Detailed times coming soon." },
        { day: "07", month: "MAR", title: "Grand Final & Awards Gala", desc: "Final concert with selected finalists, jury deliberation, and official awards ceremony." }
      ],
      jury2027Badge: "Coming soon",
      jury2027Title: "International Jury · 10th Edition (2027)",
      jury2027Text: "The 10th Edition jury will once again gather renowned artistic directors, artist managers, festival programmers, and vocal pedagogues from Europe and the Americas. Confirmed members will be announced soon.",
      jury2027Btn: "View 9th Edition Jury (2026)"
    },
    bases: {
      eyebrow: "Official Rules & Documents",
      title: "Rules & Registration",
      noticeTitle: "10th Edition (2027) Rules & Registration — Coming Soon",
      noticeText: "Official rules and the online application form for the 10th Edition will be published shortly in Spanish, Valencian, and English. Meanwhile, you may consult all 9th Edition (2026) documents as a reference for preparing your repertoire.",
      quickTitle: "Reference Overview (previous edition)",
      quickItems: [
        "Eligibility: opera and concert singers aged 18 to 35 of any nationality.",
        "Standard repertoire: 8 works (4 concert songs + 4 opera, zarzuela, or oratorio arias) plus 1 optional work by a woman composer (max. 6 min) for the «Claudia Montero» Prize.",
        "Accompanying pianist: singers may bring their own pianist or book an official recommended collaborative pianist.",
        "Official inquiries: concurscantpx@gmail.com"
      ],
      pdfTitle: "Official PDF Archive (9th Edition Reference · 2026)",
      downloadBtn: "Download PDF"
    },
    jornadas: {
      eyebrow: "Training, Reflection & Networking · 2027",
      title: "International Opera Professionals Symposium (Jornadas)",
      datesBadge: "Preliminary dates: 22 – 25 September 2027 · Valencia",
      statusNote: "Program & registration coming soon",
      intro: "A dedicated professional forum connecting young opera singers directly with artistic directors, casting managers, agents, producers, and vocal coaches from the international circuit.",
      prelimTitle: "Preliminary Information — 2027 Edition",
      prelimItems: [
        "Tentative dates: 22–25 September 2027 (held as a dedicated autumn edition separate from the March competition).",
        "Renewed format currently in development, featuring workshops, roundtables, career mentoring, and special focus on competition laureates.",
        "Full schedule, venues, and registration details: coming soon."
      ],
      archiveSummaryBtn: "View 5th Symposium Archive (April 2026)",
      archiveText: "The 5th Symposium (20–21 April 2026 at IVC and Clemente Pianos in Valencia) featured talks and masterclasses with Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal, and Allex Aguilera, plus roundtables, «Coffee with the Jury», and a Showcase."
    },
    news: {
      eyebrow: "Press & Updates",
      title: "News",
      subtitle: "Highlights, announcements, and the full competition news archive.",
      readMore: "Read full article"
    },
    history: {
      eyebrow: "Ten Years of Vocal Excellence (2017–2026)",
      title: "Past Editions & Archive",
      about: "Founded in 2017 by the Municipality of Polinyà de Xúquer (Valencia), the «Martín y Soler» International Singing Competition supports and promotes emerging opera singers of all nationalities in tribute to the celebrated Valencian composer Vicente Martín y Soler.",
      winnersLabel: "Prize Winners",
      finalistsLabel: "Finalist Diplomas",
      gallery2026Title: "Photo Gallery · 9th Edition Final (2026)",
      jury2026Title: "International Jury · 9th Edition (2026)"
    },
    videos: {
      eyebrow: "Official Video Archive",
      title: "Videos from Past Editions",
      subtitle: "Watch Grand Finals, recitals, and official broadcasts from the «Martín y Soler» International Singing Competition on YouTube.",
      watchLabel: "Play video"
    },
    testimonials: { eyebrow: "Voices from the Competition", title: "Testimonials" },
    apoyos: {
      eyebrow: "Organization & Institutional Support",
      title: "Institutional Partners",
      ivcNote: "This project has been supported by the Institut Valencià de Cultura through the 2026 Musical Activities Promotion Grants (Competitions category), with a grant of €9,059.45. We thank all institutions and partners supporting young lyrical talent."
    },
    contact: {
      eyebrow: "Candidates & Press",
      title: "Contact & 2027 Alerts",
      subtitle: "Have a question about the 10th Edition or want to be notified as soon as 2027 registration opens? Write to us directly.",
      venueLabel: "Official Venue",
      venueText: "Centre Cultural Ausiàs March Auditorium · Polinyà de Xúquer (Valencia, Spain)",
      emailLabel: "Official Email",
      socialLabel: "Official Social Media",
      formTitle: "Send an inquiry or request 2027 alert",
      fName: "Full name", fEmail: "Email address", fTopic: "Subject",
      topics: ["Notify me when 2027 registration opens", "Question about rules & repertoire", "2027 Symposium information", "Press / Partnerships"],
      fMsg: "Message", fSubmit: "Compose email", fCopy: "Copy message",
      copied: "Message copied! You can send it to concurscantpx@gmail.com."
    },
    footer: {
      rights: "«Martín y Soler» International Singing Competition · Polinyà de Xúquer (Valencia, Spain)",
      org: "Organized by Ajuntament de Polinyà de Xúquer and Asociación TEMPUS de Música · Artistic Direction: Marian Rosa Montagut"
    },
    close: "Close"
  },

  val: {
    pageTitle: "X Concurs Internacional de Cant «Martín i Soler» · 2027 · Polinyà de Xúquer",
    topBarDates: "X EDICIÓ ANIVERSARI · 5 – 7 DE MARÇ DE 2027 · POLINYÀ DE XÚQUER (VALÈNCIA)",
    langLabel: "Idioma",
    nav: {
      home: "Inici", prizes: "Premis", bases: "Bases", program: "Programa",
      jornadas: "Jornades", news: "Notícies", history: "Històric", menu: "Menú", videos: "Vídeos",
      contact: "Contacte", cta: "Inscripcions 2027"
    },
    hero: {
      kicker: "X EDICIÓ ANIVERSARI · MÚSICA · VEU · ÒPERA",
      line1: "CONCURS INTERNACIONAL DE CANT",
      composer: "Martín i Soler",
      subtitle: "Deu edicions impulsant les grans veus líriques del futur des del cor de València.",
      dates: "5 – 7 DE MARÇ DE 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (València, Espanya)",
      ctaPrimary: "Prepara't per a participar",
      ctaSecondary: "Veure premis i bases",
      statusPill: "Inscripcions i bases 2027 pròximament",
      countdownLabel: "Compte arrere per a la X Edició",
      days: "Dies", hours: "Hores", mins: "Min"
    },
    stats: [
      { value: "X", label: "Edició Aniversari (2017–2027)" },
      { value: "18–35", label: "Anys · Totes les nacionalitats" },
      { value: "+8.000 €", label: "En premis, recitals i contractes*" },
      { value: "9", label: "Edicions internacionals celebrades" }
    ],
    stageCallout: {
      eyebrow: "El teu escenari el 2027",
      title: "Un escenari internacional davant directors artístics, agents i programadors d'òpera",
      text: "El Concurs Internacional de Cant «Martín i Soler» obri les portes del circuit professional a cantants lírics de tot el món. Molt prompte publicarem les bases oficials i l'obertura d'inscripcions de la X Edició Aniversari.",
      btnNotify: "Sol·licitar avís d'obertura",
      btnPoster: "Veure cartell oficial X Edició",
      ageNote: "Dirigit a cantants entre 18 i 35 anys de qualsevol nacionalitat · Homenatge a Vicent Martín i Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Dotació i projecció professional",
      title: "Premis del Concurs",
      subtitle: "Premis econòmics, recitals de temporada, projecció internacional i premis especials. Dotació de referència de la IX Edició; la dotació definitiva de la X Edició (2027) es confirmarà pròximament en les bases oficials.",
      refBadge: "Referència IX Edició · X Edició 2027 per confirmar",
      mainTitle: "Premis Principals",
      specialTitle: "Premis Especials i Contractes Artístics",
      main: [
        { rank: "1r Premi Absolut", amount: "3.500 €", detail: "Dotació econòmica, diploma acreditatiu i recital en la temporada següent." },
        { rank: "2n Premi", amount: "2.000 €", detail: "Dotació econòmica, diploma acreditatiu i recital en la temporada següent." },
        { rank: "3r Premi", amount: "750 € – 1.000 €", detail: "Dotació econòmica i diploma acreditatiu (dotació 2027 per confirmar en bases)." }
      ],
      special: [
        { name: "Premi «Claudia Montero»", value: "750 € + Publicació", desc: "A la millor interpretació d'una obra de dona compositora en la fase final, més publicació en Foro de Investigaciones Musicales." },
        { name: "Premis «Harmonia del Parnàs»", value: "500 € + Concert", desc: "Modalitat Nacional (concert a Espanya) i Modalitat Internacional (concert a l'estranger)." },
        { name: "Premi Zelaya Artists", value: "Representació artística", desc: "Contracte de representació exclusiva amb l'agència internacional Zelaya Artists." },
        { name: "Premi del Públic", value: "300 €", desc: "Atorgat per votació del públic assistent a la Gran Final a Polinyà de Xúquer." },
        { name: "Premi «Silvia Chicano»", value: "Recital a Costa Rica", desc: "Invitació a un recital líric internacional a Costa Rica." }
      ]
    },
    program: {
      eyebrow: "Calendari X Edició · 2027",
      title: "Programa i Jurat 2027",
      subtitle: "Tres dies d'audicions públiques i Gran Final a l'Auditori del Centre Cultural Ausiàs March (Polinyà de Xúquer).",
      days: [
        { day: "05", month: "MAR", title: "Acreditació i Primera Fase", desc: "Recepció de candidats, lliurament de partitures i proves eliminatòries obertes al públic. Horaris pròximament." },
        { day: "06", month: "MAR", title: "Semifinal Internacional", desc: "Audicions de semifinalistes davant el tribunal internacional. Horaris pròximament." },
        { day: "07", month: "MAR", title: "Gran Final i Gala de Premis", desc: "Concert final amb els finalistes seleccionats, deliberació del jurat i lliurament oficial de premis." }
      ],
      jury2027Badge: "Pròximament",
      jury2027Title: "Jurat Internacional · X Edició (2027)",
      jury2027Text: "El tribunal de la X Edició tornarà a reunir destacats directors artístics, agents, programadors i pedagogs internacionals d'Europa i Amèrica. Els noms confirmats s'anunciaran pròximament.",
      jury2027Btn: "Veure Jurat de la IX Edició (2026)"
    },
    bases: {
      eyebrow: "Reglament i documentació oficial",
      title: "Bases i Inscripcions",
      noticeTitle: "Bases i inscripcions de la X Edició (2027) — Pròximament",
      noticeText: "Les bases oficials i el formulari en línia de la X Edició es publicaran ben prompte en castellà, valencià i anglés. Mentrestant, pots consultar la documentació de la IX Edició (2026) com a referència.",
      quickTitle: "Guia orientativa (referència edició anterior)",
      quickItems: [
        "Edat: cantants lírics d'entre 18 i 35 anys de qualsevol nacionalitat.",
        "Repertori habitual: 8 obres (4 cançons de concert + 4 àries d'òpera, sarsuela o oratori) i 1 obra opcional de dona compositora (màx. 6 min) per al Premi «Claudia Montero».",
        "Pianista acompanyant: cada participant pot acudir amb el seu pianista o sol·licitar un repertorista recomanat per l'organització.",
        "Consultes oficials: concurscantpx@gmail.com"
      ],
      pdfTitle: "Biblioteca de PDFs oficials (Referència IX Edició · 2026)",
      downloadBtn: "Descarregar PDF"
    },
    jornadas: {
      eyebrow: "Formació, reflexió i networking · 2027",
      title: "Jornades Internacionals de Professionals del Cant Líric",
      datesBadge: "Dates preliminars: 22 – 25 de setembre de 2027 · València",
      statusNote: "Programació i inscripcions pròximament",
      intro: "Un espai únic de formació i trobada directa entre joves cantants i directors artístics, programadors, agents i pedagogs del sector líric internacional.",
      prelimTitle: "Informació preliminar — Edició 2027",
      prelimItems: [
        "Dates previstes: del 22 al 25 de setembre de 2027.",
        "Nou format renovat en preparació amb tallers pràctics, taules redones i especial protagonisme per als guanyadors.",
        "Programa complet, seus i obertura d'inscripcions: pròximament."
      ],
      archiveSummaryBtn: "Veure memòria de les V Jornades (Abril 2026)",
      archiveText: "Les V Jornades (20–21 d'abril de 2026 a l'IVC i Clemente Pianos de València) van comptar amb ponències i tallers de Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal i Allex Aguilera."
    },
    news: { eyebrow: "Actualitat i arxiu de premsa", title: "Notícies", subtitle: "Cròniques, comunicats i arxiu complet de notícies del certamen.", readMore: "Llegir notícia completa" },
    history: {
      eyebrow: "Deu anys d'excel·lència lírica (2017–2026)",
      title: "Edicions Anteriors i Històric",
      about: "El Concurs Internacional de Cant «Martín i Soler» naix l'any 2017 per iniciativa de l'Ajuntament de Polinyà de Xúquer (València), amb el propòsit de recolzar i potenciar el futur de joves cantants lírics de totes les nacionalitats.",
      winnersLabel: "Palmarés", finalistsLabel: "Diplomes de finalista",
      gallery2026Title: "Galeria fotogràfica · Final IX Edició (2026)",
      jury2026Title: "Tribunal Internacional · IX Edició (2026)"
    },
    videos: { eyebrow: "Arxiu audiovisual oficial", title: "Vídeos d'Edicions Anteriors", subtitle: "Reviu les finals, gales i reportatges oficials del concurs en YouTube.", watchLabel: "Reproduir vídeo" },
    testimonials: { eyebrow: "Veus del certamen", title: "Testimonis" },
    apoyos: {
      eyebrow: "Organització i suport institucional",
      title: "Suports i Institucions",
      ivcNote: "Aquest projecte ha comptat amb el suport de l'Institut Valencià de Cultura, a través de les Ajudes al Foment d'Activitats Musicals 2026 (modalitat Concursos), amb una ajuda concedida de 9.059,45 €."
    },
    contact: {
      eyebrow: "Atenció a participants i premsa",
      title: "Contacte i Avís d'Inscripcions",
      subtitle: "Tens dubtes sobre la X Edició o vols rebre un avís quan es publiquen les bases 2027? Escriu-nos directament.",
      venueLabel: "Seu oficial", venueText: "Auditori del Centre Cultural Ausiàs March · Polinyà de Xúquer (València, Espanya)",
      emailLabel: "Correu oficial", socialLabel: "Xarxes socials oficials",
      formTitle: "Enviar consulta o sol·licitar avís 2027",
      fName: "Nom complet", fEmail: "Correu electrònic", fTopic: "Motiu",
      topics: ["Avís d'obertura d'inscripcions 2027", "Consulta sobre bases i repertori", "Informació sobre Jornades 2027", "Premsa / Col·laboracions"],
      fMsg: "Missatge", fSubmit: "Obrir missatge per correu", fCopy: "Copiar missatge",
      copied: "Missatge copiat! Pots enviar-lo a concurscantpx@gmail.com."
    },
    footer: {
      rights: "Concurs Internacional de Cant «Martín i Soler» · Polinyà de Xúquer (València, Espanya)",
      org: "Organitzen Ajuntament de Polinyà de Xúquer i Associació TEMPUS de Música · Direcció artística: Marian Rosa Montagut"
    },
    close: "Tancar"
  },

  pt: {
    pageTitle: "X Concurso Internacional de Canto «Martín y Soler» · 2027 · Polinyà de Xúquer",
    topBarDates: "X EDIÇÃO ANIVERSÁRIO · 5 – 7 DE MARÇO DE 2027 · POLINYÀ DE XÚQUER (VALÊNCIA)",
    langLabel: "Idioma",
    nav: {
      home: "Início", prizes: "Prêmios", bases: "Regulamento", program: "Programa",
      jornadas: "Jornadas", news: "Notícias", history: "Histórico", menu: "Menu", videos: "Vídeos",
      contact: "Contato", cta: "Inscrições 2027"
    },
    hero: {
      kicker: "X EDIÇÃO ANIVERSÁRIO · MÚSICA · VOZ · ÓPERA",
      line1: "CONCURSO INTERNACIONAL DE CANTO",
      composer: "Martín y Soler",
      subtitle: "Dez edições revelando e projetando grandes vozes líricas internacionais no coração de Valência.",
      dates: "5 – 7 DE MARÇO DE 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (Valência, Espanha)",
      ctaPrimary: "Prepare-se para participar",
      ctaSecondary: "Ver prêmios e regulamento",
      statusPill: "Inscrições e regulamento 2027 em breve",
      countdownLabel: "Contagem regressiva para a X Edição",
      days: "Dias", hours: "Horas", mins: "Min"
    },
    stats: [
      { value: "X", label: "Edição Aniversário (2017–2027)" },
      { value: "18–35", label: "Anos · Todas as nacionalidades" },
      { value: "+8.000 €", label: "Em prêmios, recitais e contratos*" },
      { value: "9", label: "Edições internacionais realizadas" }
    ],
    stageCallout: {
      eyebrow: "Seu palco em 2027",
      title: "Um palco internacional diante de diretores artísticos, agentes e programadores de ópera",
      text: "O Concurso Internacional de Canto «Martín y Soler» abre portas no circuito lírico profissional para cantores de todo o mundo. Em breve publicaremos o regulamento oficial e a abertura das inscrições da X Edição Aniversário.",
      btnNotify: "Solicitar aviso de abertura",
      btnPoster: "Ver cartaz oficial da X Edição",
      ageNote: "Destinado a cantores de 18 a 35 anos de qualquer nacionalidade · Homenagem a Vicente Martín y Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Premiação e projeção internacional",
      title: "Prêmios do Concurso",
      subtitle: "Prêmios em dinheiro, recitais em temporada, concertos internacionais e prêmios especiais. Valores de referência da IX Edição; a premiação oficial da X Edição (2027) será confirmada em breve no regulamento.",
      refBadge: "Referência IX Edição · X Edição 2027 a confirmar",
      mainTitle: "Prêmios Principais",
      specialTitle: "Prêmios Especiais e Contratos Artísticos",
      main: [
        { rank: "1º Prêmio Absoluto", amount: "3.500 €", detail: "Prêmio em dinheiro, diploma oficial e recital na temporada seguinte." },
        { rank: "2º Prêmio", amount: "2.000 €", detail: "Prêmio em dinheiro, diploma oficial e recital na temporada seguinte." },
        { rank: "3º Prêmio", amount: "750 € – 1.000 €", detail: "Prêmio em dinheiro e diploma oficial (definição 2027 a confirmar no regulamento)." }
      ],
      special: [
        { name: "Prêmio «Claudia Montero»", value: "750 € + Publicação", desc: "Melhor interpretação de obra de mulher compositora na final, além da publicação de artigo na revista Foro de Investigaciones Musicales." },
        { name: "Prêmios «Harmonia del Parnàs»", value: "500 € + Concerto", desc: "Modalidade Nacional (concerto na Espanha) e Modalidade Internacional (concerto no exterior)." },
        { name: "Prêmio Zelaya Artists", value: "Agenciamento artístico", desc: "Contrato de representação exclusiva com a agência internacional Zelaya Artists." },
        { name: "Prêmio do Público", value: "300 €", desc: "Escolhido por votação do público presente na Grande Final em Polinyà de Xúquer." },
        { name: "Prêmio «Silvia Chicano»", value: "Recital na Costa Rica", desc: "Convite para recital lírico internacional na Costa Rica." }
      ]
    },
    program: {
      eyebrow: "Calendário X Edição · 2027",
      title: "Programa e Júri 2027",
      subtitle: "Três dias de provas públicas e Grande Final no Auditório do Centre Cultural Ausiàs March (Polinyà de Xúquer).",
      days: [
        { day: "05", month: "MAR", title: "Credenciamento e Primeira Fase", desc: "Recepção dos candidatos, entrega de partituras e eliminatórias abertas ao público. Horários detalhados em breve." },
        { day: "06", month: "MAR", title: "Semifinal Internacional", desc: "Audições dos semifinalistas diante do júri internacional. Horários detalhados em breve." },
        { day: "07", month: "MAR", title: "Grande Final e Gala de Prêmios", desc: "Concerto final, deliberação do júri e cerimônia oficial de premiação." }
      ],
      jury2027Badge: "Em breve",
      jury2027Title: "Júri Internacional · X Edição (2027)",
      jury2027Text: "O júri da X Edição voltará a reunir renomados diretores artísticos, agentes, programadores de teatros e professores da Europa e das Américas. Os nomes confirmados serão anunciados em breve.",
      jury2027Btn: "Ver Júri da IX Edição (2026)"
    },
    bases: {
      eyebrow: "Regulamento e documentos oficiais",
      title: "Regulamento e Inscrições",
      noticeTitle: "Regulamento e inscrições da X Edição (2027) — Em breve",
      noticeText: "O regulamento oficial e o formulário de inscrição da X Edição serão publicados em breve. Enquanto isso, consulte todos os PDFs oficiais da IX Edição (2026) como referência para preparar seu repertório.",
      quickTitle: "Guia orientativo (referência da edição anterior)",
      quickItems: [
        "Idade: cantores líricos entre 18 e 35 anos de qualquer nacionalidade.",
        "Repertório habitual: 8 obras (4 canções de concerto + 4 árias de ópera, zarzuela ou oratório) e 1 obra opcional de mulher compositora (máx. 6 min) para o Prêmio «Claudia Montero».",
        "Pianista acompanhador: o candidato pode levar seu próprio pianista ou contratar um dos correpetidores recomendados pela organização.",
        "Contato oficial: concurscantpx@gmail.com"
      ],
      pdfTitle: "Biblioteca de PDFs oficiais (Referência IX Edição · 2026)",
      downloadBtn: "Baixar PDF"
    },
    jornadas: {
      eyebrow: "Formação, reflexão e networking · 2027",
      title: "Jornadas Internacionais de Profissionais do Canto Lírico",
      datesBadge: "Datas preliminares: 22 – 25 de setembro de 2027 · Valência",
      statusNote: "Programação e inscrições em breve",
      intro: "Um encontro dedicado ao crescimento artístico e profissional de cantores líricos em contato direto com diretores artísticos, programadores, agentes e professores do cenário internacional.",
      prelimTitle: "Informações preliminares — Edição 2027",
      prelimItems: [
        "Datas previstas: de 22 a 25 de setembro de 2027 (em edição própria, separada do concurso de março).",
        "Novo formato renovado em preparação, com oficinas práticas, mesas-redondas e destaque especial aos vencedores.",
        "Programação completa, locais e inscrições: em breve."
      ],
      archiveSummaryBtn: "Ver memória das V Jornadas (Abril 2026)",
      archiveText: "As V Jornadas (20–21 de abril de 2026 no IVC e Clemente Pianos em Valência) reuniram palestras e oficinas com Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal e Allex Aguilera, além de mesas-redondas e Showcase."
    },
    news: { eyebrow: "Atualidades e imprensa", title: "Notícias", subtitle: "Coberturas, comunicados e arquivo completo de notícias do concurso.", readMore: "Ler notícia completa" },
    history: {
      eyebrow: "Dez anos de excelência lírica (2017–2026)",
      title: "Edições Anteriores e Histórico",
      about: "O Concurso Internacional de Canto «Martín y Soler» nasceu em 2017 por iniciativa da Prefeitura de Polinyà de Xúquer (Valência), com o propósito de apoiar e projetar jovens cantores líricos de todas as nacionalidades.",
      winnersLabel: "Vencedores", finalistsLabel: "Diplomas de finalista",
      gallery2026Title: "Galeria de fotos · Final IX Edição (2026)",
      jury2026Title: "Júri Internacional · IX Edição (2026)"
    },
    videos: { eyebrow: "Acervo audiovisual oficial", title: "Vídeos de Edições Anteriores", subtitle: "Reviva as finais, galas e reportagens oficiais do concurso no YouTube.", watchLabel: "Assistir vídeo" },
    testimonials: { eyebrow: "Vozes do concurso", title: "Depoimentos" },
    apoyos: {
      eyebrow: "Organização e apoio institucional",
      title: "Apoios e Instituições",
      ivcNote: "Este projeto contou com o apoio do Institut Valencià de Cultura, por meio das Ajudas de Fomento às Atividades Musicais 2026 (modalidade Concursos), com subsídio de 9.059,45 €."
    },
    contact: {
      eyebrow: "Atendimento a candidatos e imprensa",
      title: "Contato e Aviso de Inscrições",
      subtitle: "Tem dúvidas sobre a X Edição ou quer ser avisado quando o regulamento 2027 abrir? Fale conosco diretamente.",
      venueLabel: "Sede oficial", venueText: "Auditório do Centre Cultural Ausiàs March · Polinyà de Xúquer (Valência, Espanha)",
      emailLabel: "E-mail oficial", socialLabel: "Redes sociais oficiais",
      formTitle: "Enviar mensagem ou solicitar aviso 2027",
      fName: "Nome completo", fEmail: "E-mail", fTopic: "Assunto",
      topics: ["Quero ser avisado da abertura das inscrições 2027", "Dúvida sobre regulamento e repertório", "Informações sobre as Jornadas 2027", "Imprensa / Parcerias"],
      fMsg: "Mensagem", fSubmit: "Abrir mensagem por e-mail", fCopy: "Copiar mensagem",
      copied: "Mensagem copiada! Você pode enviar para concurscantpx@gmail.com."
    },
    footer: {
      rights: "Concurso Internacional de Canto «Martín y Soler» · Polinyà de Xúquer (Valência, Espanha)",
      org: "Organização: Ajuntament de Polinyà de Xúquer e Asociación TEMPUS de Música · Direção artística: Marian Rosa Montagut"
    },
    close: "Fechar"
  },

  fr: {
    pageTitle: "Xe Concours International de Chant « Martín y Soler » · 2027 · Polinyà de Xúquer",
    topBarDates: "Xe ÉDITION ANNIVERSAIRE · 5 – 7 MARS 2027 · POLINYÀ DE XÚQUER (VALENCE, ESPAGNE)",
    langLabel: "Langue",
    nav: {
      home: "Accueil", prizes: "Prix", bases: "Règlement", program: "Programme",
      jornadas: "Journées", news: "Actualités", history: "Archives", menu: "Menu", videos: "Vidéos",
      contact: "Contact", cta: "Inscriptions 2027"
    },
    hero: {
      kicker: "Xe ÉDITION ANNIVERSAIRE · MUSIQUE · VOIX · OPÉRA",
      line1: "CONCOURS INTERNATIONAL DE CHANT",
      composer: "Martín y Soler",
      subtitle: "Dix éditions dédiées à la révélation des grandes voix lyriques de demain au cœur de Valence.",
      dates: "5 – 7 MARS 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (Valence, Espagne)",
      ctaPrimary: "Préparer sa candidature",
      ctaSecondary: "Voir les prix et le règlement",
      statusPill: "Règlement et inscriptions 2027 bientôt disponibles",
      countdownLabel: "Compte à rebours vers la Xe Édition",
      days: "Jours", hours: "Heures", mins: "Min"
    },
    stats: [
      { value: "X", label: "Édition Anniversaire (2017–2027)" },
      { value: "18–35", label: "Ans · Toutes nationalités" },
      { value: "+8 000 €", label: "De prix, récitals et contrats*" },
      { value: "9", label: "Éditions internationales célébrées" }
    ],
    stageCallout: {
      eyebrow: "Votre scène en 2027",
      title: "Chantez devant des directeurs artistiques, agents et programmateurs internationaux",
      text: "Le Concours International de Chant « Martín y Soler » ouvre les portes du circuit lyrique professionnel aux jeunes chanteurs du monde entier. Le règlement officiel et les inscriptions 2027 ouvriront très prochainement.",
      btnNotify: "Demander une alerte d'ouverture",
      btnPoster: "Voir l'affiche officielle Xe Édition",
      ageNote: "Ouvert aux artistes lyriques de 18 à 35 ans de toute nationalité · Hommage à Vicente Martín y Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Dotation et rayonnement",
      title: "Prix du Concours",
      subtitle: "Prix financiers, récitals de saison, concerts internationaux et prix spéciaux. Dotation de référence de la IXe Édition ; la dotation définitive 2027 sera confirmée prochainement.",
      refBadge: "Référence IXe Édition · Xe Édition 2027 à confirmer",
      mainTitle: "Prix Principaux",
      specialTitle: "Prix Spéciaux et Engagements Artistiques",
      main: [
        { rank: "1er Grand Prix", amount: "3 500 €", detail: "Dotation financière, diplôme officiel et récital lors de la saison suivante." },
        { rank: "2e Prix", amount: "2 000 €", detail: "Dotation financière, diplôme officiel et récital lors de la saison suivante." },
        { rank: "3e Prix", amount: "750 € – 1 000 €", detail: "Dotation financière et diplôme officiel (à confirmer pour 2027)." }
      ],
      special: [
        { name: "Prix « Claudia Montero »", value: "750 € + Publication", desc: "Meilleure interprétation d'une œuvre de compositrice en finale et publication dans Foro de Investigaciones Musicales." },
        { name: "Prix « Harmonia del Parnàs »", value: "500 € + Concert", desc: "Prix National (concert en Espagne) et Prix International (concert à l'étranger)." },
        { name: "Prix Zelaya Artists", value: "Représentation artistique", desc: "Contrat de représentation exclusive avec l'agence internationale Zelaya Artists." },
        { name: "Prix du Public", value: "300 €", desc: "Décerné par le vote du public lors de la Grande Finale à Polinyà de Xúquer." },
        { name: "Prix « Silvia Chicano »", value: "Récital au Costa Rica", desc: "Invitation à un récital lyrique international au Costa Rica." }
      ]
    },
    program: {
      eyebrow: "Calendrier Xe Édition · 2027",
      title: "Programme et Jury 2027",
      subtitle: "Trois jours d'épreuves publiques et Grande Finale à l'Auditorium du Centre Cultural Ausiàs March (Polinyà de Xúquer).",
      days: [
        { day: "05", month: "MAR", title: "Accréditation et Premier Tour", desc: "Accueil des candidats, dépôt des partitions et épreuves éliminatoires publiques. Horaires à venir." },
        { day: "06", month: "MAR", title: "Demi-finale Internationale", desc: "Auditions publiques devant le jury international. Horaires à venir." },
        { day: "07", month: "MAR", title: "Grande Finale et Gala des Prix", desc: "Concert final, délibération du jury et remise officielle des prix." }
      ],
      jury2027Badge: "Bientôt disponible",
      jury2027Title: "Jury International · Xe Édition (2027)",
      jury2027Text: "Le jury de la Xe Édition réunira à nouveau des directeurs artistiques, agents, programmateurs et pédagogues renommés d'Europe et des Amériques. Annonce prochaine.",
      jury2027Btn: "Voir le Jury de la IXe Édition (2026)"
    },
    bases: {
      eyebrow: "Règlement et documents officiels",
      title: "Règlement et Inscriptions",
      noticeTitle: "Règlement et inscriptions de la Xe Édition (2027) — Bientôt disponible",
      noticeText: "Le règlement officiel et le formulaire d'inscription 2027 seront publiés prochainement. En attendant, consultez les documents de la IXe Édition (2026) à titre de référence.",
      quickTitle: "Repères pratiques (référence édition précédente)",
      quickItems: [
        "Âge : chanteurs lyriques de 18 à 35 ans de toute nationalité.",
        "Répertoire habituel : 8 œuvres (4 mélodies/lieder + 4 airs d'opéra, zarzuela ou oratorio) et 1 œuvre optionnelle de compositrice (max. 6 min).",
        "Pianiste accompagnateur : chaque candidat peut venir avec son pianiste ou faire appel à un chef de chant recommandé.",
        "Contact officiel : concurscantpx@gmail.com"
      ],
      pdfTitle: "Archives PDF officielles (Référence IXe Édition · 2026)",
      downloadBtn: "Télécharger le PDF"
    },
    jornadas: {
      eyebrow: "Formation, réflexion et réseau · 2027",
      title: "Journées Internationales des Professionnels du Chant Lyrique",
      datesBadge: "Dates préliminaires : 22 – 25 septembre 2027 · Valence",
      statusNote: "Programme et inscriptions bientôt disponibles",
      intro: "Un espace privilégié de formation, d'échanges et de rencontres directes entre jeunes artistes lyriques et professionnels majeurs de la scène internationale.",
      prelimTitle: "Informations préliminaires — Édition 2027",
      prelimItems: [
        "Dates prévues : du 22 au 25 septembre 2027.",
        "Nouveau format en préparation : ateliers pratiques, tables rondes et mise en lumière des lauréats.",
        "Programme détaillé, lieux et inscriptions : prochainement."
      ],
      archiveSummaryBtn: "Voir la mémoire des Ve Journées (Avril 2026)",
      archiveText: "Les Ve Journées (20–21 avril 2026 à l'IVC et chez Clemente Pianos à Valence) ont réuni Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal et Allex Aguilera autour de conférences, masterclasses et d'un Showcase."
    },
    news: { eyebrow: "Actualités et presse", title: "Actualités", subtitle: "Chroniques, annonces et archives complètes du concours.", readMore: "Lire l'article complet" },
    history: {
      eyebrow: "Dix ans d'excellence vocale (2017–2026)",
      title: "Éditions Passées et Palmarès",
      about: "Né en 2017 à l'initiative de la Ville de Polinyà de Xúquer (Valence), le Concours International de Chant « Martín y Soler » accompagne et promeut l'avenir des jeunes artistes lyriques de toutes nationalités.",
      winnersLabel: "Lauréats", finalistsLabel: "Diplômes de finaliste",
      gallery2026Title: "Galerie photo · Finale IXe Édition (2026)",
      jury2026Title: "Jury International · IXe Édition (2026)"
    },
    videos: { eyebrow: "Archives audiovisuelles", title: "Vidéos des Éditions Passées", subtitle: "Revivez les finales, galas et reportages officiels sur YouTube.", watchLabel: "Lire la vidéo" },
    testimonials: { eyebrow: "Témoignages", title: "Ils en parlent" },
    apoyos: {
      eyebrow: "Organisation et soutiens institutionnels",
      title: "Soutiens et Partenaires",
      ivcNote: "Ce projet a bénéficié du soutien de l'Institut Valencià de Cultura dans le cadre des aides à la promotion des activités musicales 2026 (9 059,45 €)."
    },
    contact: {
      eyebrow: "Candidats et presse",
      title: "Contact et Alerte Inscriptions",
      subtitle: "Une question sur la Xe Édition ou envie d'être prévenu dès l'ouverture des inscriptions 2027 ? Écrivez-nous.",
      venueLabel: "Lieu officiel", venueText: "Auditorium du Centre Cultural Ausiàs March · Polinyà de Xúquer (Valence, Espagne)",
      emailLabel: "E-mail officiel", socialLabel: "Réseaux sociaux officiels",
      formTitle: "Envoyer une demande ou activer l'alerte 2027",
      fName: "Nom complet", fEmail: "Adresse e-mail", fTopic: "Objet",
      topics: ["M'avertir à l'ouverture des inscriptions 2027", "Question sur le règlement et le répertoire", "Informations sur les Journées 2027", "Presse / Partenariats"],
      fMsg: "Message", fSubmit: "Ouvrir le message par e-mail", fCopy: "Copier le message",
      copied: "Message copié ! Vous pouvez l'envoyer à concurscantpx@gmail.com."
    },
    footer: {
      rights: "Concours International de Chant « Martín y Soler » · Polinyà de Xúquer (Valence, Espagne)",
      org: "Organisé par l'Ajuntament de Polinyà de Xúquer et l'Asociación TEMPUS de Música · Direction artistique : Marian Rosa Montagut"
    },
    close: "Fermer"
  },

  de: {
    pageTitle: "X. Internationaler Gesangswettbewerb «Martín y Soler» · 2027 · Polinyà de Xúquer",
    topBarDates: "X. JUBILÄUMSAUSGABE · 5. – 7. MÄRZ 2027 · POLINYÀ DE XÚQUER (VALENCIA, SPANIEN)",
    langLabel: "Sprache",
    nav: {
      home: "Start", prizes: "Preise", bases: "Ausschreibung", program: "Programm",
      jornadas: "Fachtage", news: "Aktuelles", history: "Archiv", menu: "Menü", videos: "Videos",
      contact: "Kontakt", cta: "Anmeldung 2027"
    },
    hero: {
      kicker: "X. JUBILÄUMSAUSGABE · MUSIK · STIMME · OPER",
      line1: "INTERNATIONALER GESANGSWETTBEWERB",
      composer: "Martín y Soler",
      subtitle: "Zehn Ausgaben im Zeichen junger internationaler Opernstimmen im Herzen Valencias.",
      dates: "5. – 7. MÄRZ 2027",
      venue: "Centre Cultural Ausiàs March · Polinyà de Xúquer (Valencia, Spanien)",
      ctaPrimary: "Auf Teilnahme vorbereiten",
      ctaSecondary: "Preise & Ausschreibung",
      statusPill: "Ausschreibung & Anmeldung 2027 in Kürze",
      countdownLabel: "Countdown zur X. Ausgabe",
      days: "Tage", hours: "Std.", mins: "Min."
    },
    stats: [
      { value: "X", label: "Jubiläumsausgabe (2017–2027)" },
      { value: "18–35", label: "Jahre · Alle Nationalitäten" },
      { value: "+8.000 €", label: "An Preisen, Rezitalen & Verträgen*" },
      { value: "9", label: "Erfolgreiche internationale Ausgaben" }
    ],
    stageCallout: {
      eyebrow: "Ihre Bühne 2027",
      title: "Singen Sie vor internationalen Operndirektoren, Agenten und Festivalleitern",
      text: "Der Internationale Gesangswettbewerb «Martín y Soler» eröffnet jungen Sängerinnen und Sängern aus aller Welt den Weg auf internationale Opernbühnen. Ausschreibung und Online-Anmeldung für 2027 folgen in Kürze.",
      btnNotify: "Eröffnungsbenachrichtigung anfordern",
      btnPoster: "Offizielles Plakat der X. Ausgabe ansehen",
      ageNote: "Für klassische Sängerinnen und Sänger zwischen 18 und 35 Jahren aller Nationalitäten · Zu Ehren von Vicente Martín y Soler (1754–1806)"
    },
    prizes: {
      eyebrow: "Preisgelder & Karrierechancen",
      title: "Preise des Wettbewerbs",
      subtitle: "Geldpreise, Liederabende, internationale Konzerte und Sonderpreise. Referenzwerte der IX. Ausgabe; die endgültige Dotierung für 2027 wird in Kürze bestätigt.",
      refBadge: "Referenz IX. Ausgabe · X. Ausgabe 2027 in Kürze bestätigt",
      mainTitle: "Hauptpreise",
      specialTitle: "Sonderpreise & Künstlerische Engagements",
      main: [
        { rank: "1. Hauptpreis", amount: "3.500 €", detail: "Preisgeld, Urkunde und Rezital in der kommenden Saison." },
        { rank: "2. Preis", amount: "2.000 €", detail: "Preisgeld, Urkunde und Rezital in der kommenden Saison." },
        { rank: "3. Preis", amount: "750 € – 1.000 €", detail: "Preisgeld und Urkunde (Dotierung 2027 vorbehaltlich der neuen Ausschreibung)." }
      ],
      special: [
        { name: "«Claudia Montero»-Preis", value: "750 € + Publikation", desc: "Beste Interpretation eines Werkes einer Komponistin im Finale sowie Veröffentlichung in Foro de Investigaciones Musicales." },
        { name: "«Harmonia del Parnàs»-Preise", value: "500 € + Konzert", desc: "Nationaler Preis (Konzert in Spanien) und Internationaler Preis (Konzert im Ausland)." },
        { name: "Zelaya Artists Preis", value: "Künstlermanagement", desc: "Exklusiver Vertretungsvertrag mit der internationalen Agentur Zelaya Artists." },
        { name: "Publikumspreis", value: "300 €", desc: "Verliehen durch Publikumsabstimmung beim Großen Finale in Polinyà de Xúquer." },
        { name: "«Silvia Chicano»-Preis", value: "Rezital in Costa Rica", desc: "Einladung zu einem internationalen Gesangsrezital in Costa Rica." }
      ]
    },
    program: {
      eyebrow: "Zeitplan X. Ausgabe · 2027",
      title: "Programm & Jury 2027",
      subtitle: "Drei Tage öffentlicher Wertungsrunden und Großes Finale im Auditorium des Centre Cultural Ausiàs March.",
      days: [
        { day: "05", month: "MÄR", title: "Akkreditierung & Erste Runde", desc: "Anmeldung, Notenabgabe und öffentliche Vorrunden. Genaue Zeiten folgen in Kürze." },
        { day: "06", month: "MÄR", title: "Internationales Halbfinale", desc: "Öffentliche Vorsingen vor der internationalen Jury. Genaue Zeiten folgen in Kürze." },
        { day: "07", month: "MÄR", title: "Großes Finale & Preisverleihung", desc: "Finalkonzert, Juryberatung und feierliche Preisverleihung." }
      ],
      jury2027Badge: "Demnächst",
      jury2027Title: "Internationale Jury · X. Ausgabe (2027)",
      jury2027Text: "Auch zur X. Ausgabe vereint die Jury hochkarätige künstlerische Leiter, Agenten, Opernintendanten und Gesangspädagogen aus Europa und Amerika. Die bestätigten Namen folgen in Kürze.",
      jury2027Btn: "Jury der IX. Ausgabe (2026) ansehen"
    },
    bases: {
      eyebrow: "Reglement & Dokumente",
      title: "Ausschreibung & Anmeldung",
      noticeTitle: "Ausschreibung & Anmeldung der X. Ausgabe (2027) — Demnächst",
      noticeText: "Die offizielle Ausschreibung und das Anmeldeformular für 2027 werden in Kürze veröffentlicht. Bis dahin stehen alle PDF-Dokumente der IX. Ausgabe (2026) als Orientierung bereit.",
      quickTitle: "Orientierung (Referenz der letzten Ausgabe)",
      quickItems: [
        "Alter: Sängerinnen und Sänger von 18 bis 35 Jahren aller Nationalitäten.",
        "Übliches Repertoire: 8 Werke (4 Konzertlieder + 4 Arien aus Oper, Zarzuela oder Oratorium) sowie optional 1 Werk einer Komponistin (max. 6 Min.).",
        "Klavierbegleitung: eigene Begleitung oder Buchung eines empfohlenen Korrepetitors der Organisation.",
        "Offizieller Kontakt: concurscantpx@gmail.com"
      ],
      pdfTitle: "Offizielle PDF-Bibliothek (Referenz IX. Ausgabe · 2026)",
      downloadBtn: "PDF herunterladen"
    },
    jornadas: {
      eyebrow: "Weiterbildung & Networking · 2027",
      title: "Internationale Fachtage für Operngesang (Jornadas)",
      datesBadge: "Vorläufige Termine: 22. – 25. September 2027 · Valencia",
      statusNote: "Programm & Anmeldung demnächst",
      intro: "Ein internationales Forum für künstlerische Weiterbildung, Austausch und direkte Begegnungen mit Operndirektoren, Agenten, Regisseuren und Gesangscoaches.",
      prelimTitle: "Vorläufige Informationen — Ausgabe 2027",
      prelimItems: [
        "Geplanter Zeitraum: 22. bis 25. September 2027.",
        "Neues Format in Vorbereitung mit Workshops, Podiumsdiskussionen und besonderem Fokus auf Preisträger.",
        "Vollständiges Programm, Veranstaltungsorte und Anmeldung folgen in Kürze."
      ],
      archiveSummaryBtn: "Rückblick V. Fachtage (April 2026)",
      archiveText: "Die V. Fachtage (20.–21. April 2026 im IVC und bei Clemente Pianos in Valencia) boten Vorträge und Workshops mit Ching Chang, Yalilé Cardona, Gonzalo Cuadra, Marco Zelaya, Calio Alonso, André Cunha Leal und Allex Aguilera."
    },
    news: { eyebrow: "Presse & Meldungen", title: "Aktuelles", subtitle: "Berichte, Bekanntmachungen und vollständiges Nachrichtenarchiv.", readMore: "Vollständigen Artikel lesen" },
    history: {
      eyebrow: "Zehn Jahre vokale Exzellenz (2017–2026)",
      title: "Vergangene Ausgaben & Archiv",
      about: "Der Internationale Gesangswettbewerb «Martín y Soler» wurde 2017 auf Initiative der Gemeinde Polinyà de Xúquer (Valencia) gegründet, um junge Opernsängerinnen und -sänger aller Nationalitäten zu fördern.",
      winnersLabel: "Preisträger", finalistsLabel: "Finalisten-Diplome",
      gallery2026Title: "Fotogalerie · Finale IX. Ausgabe (2026)",
      jury2026Title: "Internationale Jury · IX. Ausgabe (2026)"
    },
    videos: { eyebrow: "Offizielles Videoarchiv", title: "Videos vergangener Ausgaben", subtitle: "Erleben Sie Finals, Galas und offizielle Mitschnitte auf YouTube.", watchLabel: "Video abspielen" },
    testimonials: { eyebrow: "Stimmen zum Wettbewerb", title: "Referenzen" },
    apoyos: {
      eyebrow: "Veranstalter & Institutionelle Förderung",
      title: "Förderer & Partner",
      ivcNote: "Dieses Projekt wurde vom Institut Valencià de Cultura im Rahmen der Musikförderung 2026 mit einem Zuschuss von 9.059,45 € unterstützt."
    },
    contact: {
      eyebrow: "Teilnehmer & Presse",
      title: "Kontakt & Benachrichtigung 2027",
      subtitle: "Fragen zur X. Ausgabe oder Wunsch nach Benachrichtigung zum Anmeldestart 2027? Schreiben Sie uns direkt.",
      venueLabel: "Offizieller Veranstaltungsort", venueText: "Auditorium Centre Cultural Ausiàs March · Polinyà de Xúquer (Valencia, Spanien)",
      emailLabel: "Offizielle E-Mail", socialLabel: "Offizielle soziale Netzwerke",
      formTitle: "Anfrage senden oder Benachrichtigung 2027 anfordern",
      fName: "Vollständiger Name", fEmail: "E-Mail-Adresse", fTopic: "Betreff",
      topics: ["Benachrichtigung bei Anmeldestart 2027", "Frage zu Ausschreibung & Repertoire", "Informationen zu den Fachtagen 2027", "Presse / Kooperationen"],
      fMsg: "Nachricht", fSubmit: "E-Mail öffnen", fCopy: "Nachricht kopieren",
      copied: "Nachricht kopiert! Sie können sie an concurscantpx@gmail.com senden."
    },
    footer: {
      rights: "Internationaler Gesangswettbewerb «Martín y Soler» · Polinyà de Xúquer (Valencia, Spanien)",
      org: "Veranstaltet von Ajuntament de Polinyà de Xúquer und Asociación TEMPUS de Música · Künstlerische Leitung: Marian Rosa Montagut"
    },
    close: "Schließen"
  },

  ru: {
    pageTitle: "X Международный конкурс вокалистов «Мартин-и-Солер» · 2027 · Полинья-де-Шукер",
    topBarDates: "X ЮБИЛЕЙНЫЙ КОНКУРС · 5 – 7 МАРТА 2027 · ПОЛИНЬЯ-ДЕ-ШУКЕР (ВАЛЕНСИЯ, ИСПАНИЯ)",
    langLabel: "Язык",
    nav: {
      home: "Главная", prizes: "Премии", bases: "Положение", program: "Программа",
      jornadas: "Симпозиум", news: "Новости", history: "Архив", menu: "Меню", videos: "Видео",
      contact: "Контакты", cta: "Регистрация 2027"
    },
    hero: {
      kicker: "X ЮБИЛЕЙНЫЙ КОНКУРС · МУЗЫКА · ГОЛОС · ОПЕРА",
      line1: "МЕЖДУНАРОДНЫЙ КОНКУРС ВОКАЛИСТОВ",
      composer: "Мартин-и-Солер",
      subtitle: "Десять лет открытия и поддержки выдающихся оперных голосов будущего в сердце Валенсии.",
      dates: "5 – 7 МАРТА 2027",
      venue: "Культурный центр Ausiàs March · Полинья-де-Шукер (Валенсия, Испания)",
      ctaPrimary: "Подготовиться к участию",
      ctaSecondary: "Премии и положение",
      statusPill: "Положение и регистрация 2027 — скоро",
      countdownLabel: "Обратный отсчёт до X конкурса",
      days: "Дней", hours: "Часов", mins: "Мин"
    },
    stats: [
      { value: "X", label: "Юбилейный конкурс (2017–2027)" },
      { value: "18–35", label: "Лет · Любое гражданство" },
      { value: "+8 000 €", label: "Премии, концерты и контракты*" },
      { value: "9", label: "Проведённых международных конкурсов" }
    ],
    stageCallout: {
      eyebrow: "Ваша сцена в 2027 году",
      title: "Выступите перед художественными руководителями оперных театров, агентами и продюсерами",
      text: "Международный конкурс вокалистов «Мартин-и-Солер» открывает молодым оперным певцам со всего мира путь на профессиональную сцену Европы и Америки. Официальное положение и приём заявок на X юбилейный конкурс откроются совсем скоро.",
      btnNotify: "Запросить уведомление об открытии",
      btnPoster: "Официальная афиша X конкурса",
      ageNote: "Для академических вокалистов от 18 до 35 лет из любой страны · Памяти Висенте Мартина-и-Солера (1754–1806)"
    },
    prizes: {
      eyebrow: "Награды и профессиональные перспективы",
      title: "Премии конкурса",
      subtitle: "Денежные премии, сольные концерты, международные ангажементы и специальные награды. Ориентир по итогам IX конкурса; окончательный призовой фонд X конкурса (2027) будет подтверждён в новом положении.",
      refBadge: "Ориентир IX конкурса · Премии 2027 уточняются",
      mainTitle: "Основные премии",
      specialTitle: "Специальные премии и артистические контракты",
      main: [
        { rank: "I премия (Гран-при)", amount: "3 500 €", detail: "Денежная премия, диплом лауреата и сольный концерт в следующем сезоне." },
        { rank: "II премия", amount: "2 000 €", detail: "Денежная премия, диплом лауреата и сольный концерт в следующем сезоне." },
        { rank: "III премия", amount: "750 € – 1 000 €", detail: "Денежная премия и диплом (размер премии 2027 будет подтверждён в положении)." }
      ],
      special: [
        { name: "Премия «Клаудия Монтеро»", value: "750 € + Публикация", desc: "За лучшее исполнение произведения женщины-композитора в финале и публикацию в журнале Foro de Investigaciones Musicales." },
        { name: "Премии «Harmonia del Parnàs»", value: "500 € + Концерт", desc: "Национальная премия (концерт в Испании) и Международная премия (концерт за рубежом)." },
        { name: "Премия Zelaya Artists", value: "Агентский контракт", desc: "Контракт на эксклюзивное представление с международным агентством Zelaya Artists." },
        { name: "Приз зрительских симпатий", value: "300 €", desc: "Присуждается по итогам голосования публики на Большом финале в Полинья-де-Шукер." },
        { name: "Премия «Сильвия Чикано»", value: "Концерт в Коста-Рике", desc: "Приглашение на международный сольный концерт в Коста-Рике." }
      ]
    },
    program: {
      eyebrow: "Календарь X конкурса · 2027",
      title: "Программа и жюри 2027",
      subtitle: "Три дня открытых прослушиваний и Большой финал в концертном зале Centre Cultural Ausiàs March (Полинья-де-Шукер).",
      days: [
        { day: "05", month: "МАР", title: "Аккредитация и Первый тур", desc: "Регистрация участников, сдача нот и открытые отборочные прослушивания. Подробное расписание — скоро." },
        { day: "06", month: "МАР", title: "Международный полуфинал", desc: "Открытые выступления полуфиналистов перед международным жюри. Подробное расписание — скоро." },
        { day: "07", month: "МАР", title: "Большой финал и Гала-награждение", desc: "Финальный концерт, совещание жюри и торжественная церемония вручения премий." }
      ],
      jury2027Badge: "Скоро",
      jury2027Title: "Международное жюри · X конкурс (2027)",
      jury2027Text: "В состав жюри X юбилейного конкурса вновь войдут признанные художественные руководители, агенты, директора фестивалей и вокальные педагоги из Европы и Америки. Имена будут объявлены в ближайшее время.",
      jury2027Btn: "Посмотреть жюри IX конкурса (2026)"
    },
    bases: {
      eyebrow: "Официальные документы",
      title: "Положение и регистрация",
      noticeTitle: "Положение и регистрация на X конкурс (2027) — Скоро",
      noticeText: "Официальное положение и онлайн-заявка на X конкурс будут опубликованы в ближайшее время. Сейчас вы можете ознакомиться с полным пакетом документов IX конкурса (2026) для подготовки репертуара.",
      quickTitle: "Основные ориентиры (по предыдущему конкурсу)",
      quickItems: [
        "Возраст: академические вокалисты от 18 до 35 лет любой национальности.",
        "Стандартный репертуар: 8 произведений (4 концертные песни/романса + 4 арии из опер, сарсуэл или ораторий) и 1 факультативное произведение женщины-композитора (до 6 мин).",
        "Концертмейстер: участник может приехать со своим пианистом или воспользоваться услугами рекомендованного организаторами концертмейстера.",
        "Официальная почта: concurscantpx@gmail.com"
      ],
      pdfTitle: "Архив официальных PDF-документов (IX конкурс · 2026)",
      downloadBtn: "Скачать PDF"
    },
    jornadas: {
      eyebrow: "Обучение, дискуссии и контакты · 2027",
      title: "Международный симпозиум профессионалов оперного пения (Jornadas)",
      datesBadge: "Предварительные даты: 22 – 25 сентября 2027 · Валенсия",
      statusNote: "Программа и регистрация — скоро",
      intro: "Профессиональный форум для молодых оперных певцов: лекции, круглые столы, мастер-классы и прямое общение с художественными руководителями, кастинг-директорами и агентами.",
      prelimTitle: "Предварительная информация — 2027",
      prelimItems: [
        "Планируемые даты: 22–25 сентября 2027 года (отдельное осеннее событие после мартовского конкурса).",
        "Обновлённый формат в разработке: практические мастер-классы, дискуссии и особый акцент на лауреатах конкурса.",
        "Полная программа, площадки и открытие регистрации — скоро."
      ],
      archiveSummaryBtn: "Архив V Симпозиума (Апрель 2026)",
      archiveText: "V Симпозиум (20–21 апреля 2026 года в IVC и Clemente Pianos в Валенсии) включал лекции и мастер-классы Чин Чан, Ялиле Кардоны, Гонсало Куадры, Марко Селайи, Калио Алонсо, Андре Куньи Леала и Аллекса Агилеры."
    },
    news: { eyebrow: "Пресса и события", title: "Новости", subtitle: "Хроника, официальные объявления и полный архив новостей конкурса.", readMore: "Читать полностью" },
    history: {
      eyebrow: "Десять лет вокального мастерства (2017–2026)",
      title: "Прошлые конкурсы и история",
      about: "Международный конкурс вокалистов «Мартин-и-Солер» основан в 2017 году по инициативе мэрии Полинья-де-Шукер (Валенсия) с целью поддержки и продвижения молодых оперных певцов всех национальностей.",
      winnersLabel: "Лауреаты", finalistsLabel: "Дипломанты финала",
      gallery2026Title: "Фотогалерея · Финал IX конкурса (2026)",
      jury2026Title: "Международное жюри · IX конкурс (2026)"
    },
    videos: { eyebrow: "Официальный видеоархив", title: "Видео прошлых лет", subtitle: "Смотрите записи финалов, гала-концертов и официальных репортажей на YouTube.", watchLabel: "Смотреть видео" },
    testimonials: { eyebrow: "Отзывы участников", title: "Отзывы" },
    apoyos: {
      eyebrow: "Организация и официальная поддержка",
      title: "Партнёры и поддержка",
      ivcNote: "Проект получил поддержку Institut Valencià de Cultura в рамках программы грантов на музыкальную деятельность 2026 года в размере 9 059,45 €."
    },
    contact: {
      eyebrow: "Для участников и прессы",
      title: "Контакты и уведомление о регистрации 2027",
      subtitle: "Есть вопросы о X конкурсе или хотите получить уведомление об открытии регистрации 2027? Напишите нам напрямую.",
      venueLabel: "Официальная площадка", venueText: "Концертный зал Centre Cultural Ausiàs March · Полинья-де-Шукер (Валенсия, Испания)",
      emailLabel: "Официальная почта", socialLabel: "Официальные соцсети",
      formTitle: "Отправить запрос или подписаться на уведомление 2027",
      fName: "Имя и фамилия", fEmail: "Электронная почта", fTopic: "Тема",
      topics: ["Уведомить об открытии регистрации 2027", "Вопрос о положении и репертуаре", "Информация о Симпозиуме 2027", "Пресса / Сотрудничество"],
      fMsg: "Сообщение", fSubmit: "Открыть в почтовом клиенте", fCopy: "Копировать текст",
      copied: "Текст скопирован! Вы можете отправить его на concurscantpx@gmail.com."
    },
    footer: {
      rights: "Международный конкурс вокалистов «Мартин-и-Солер» · Полинья-де-Шукер (Валенсия, Испания)",
      org: "Организаторы: Ajuntament de Polinyà de Xúquer и Asociación TEMPUS de Música · Художественный руководитель: Мариан Роса Монтагут"
    },
    close: "Закрыть"
  }
};


/* ================= ADDITIONS: STAY INFORMED + PRIZE VALIDATION + FORMSUBMIT (7 LANGS) ================= */
window.I18N_EXTRA = {
  es: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 años impulsando voces líricas",
    floatingPill: "Aviso 2027",
    heroRibbon: "X EDICIÓN · MMXXVII",
    posterCaption: "X Edición · 5–7 marzo 2027",
    posterZoom: "Ampliar",
    posterAria: "Ampliar cartel oficial X Edición",
    footerBasesLink: "Bases y PDFs",
    alert: {
      kicker: "Mantente informado · X Edición (2027)",
      title: "Sé el primero en saber cuándo abren las inscripciones",
      text: "Estamos ultimando las bases oficiales y validando los premios de nuestra X Edición Aniversario. Déjanos tus datos y te avisaremos por correo electrónico en el mismo instante en que abramos la convocatoria.",
      perks: [
        "Aviso inmediato de apertura de inscripciones y plazos 2027",
        "Bases oficiales y dotación definitiva de premios tan pronto se validen",
        "Información sobre sesiones informativas online y Jornadas de septiembre"
      ],
      fName: "Nombre y apellidos",
      fEmail: "Correo electrónico",
      fVoice: "Cuerda / Perfil (opcional)",
      fVoicePh: "Ej.: Soprano, Tenor...",
      fCountry: "País (opcional)",
      fCountryPh: "Ej.: España, Brasil, México...",
      btn: "Quiero que me avisen",
      sending: "Enviando solicitud...",
      ok: "¡Listo! Hemos registrado tu solicitud. Te avisaremos en cuanto se publiquen las bases y premios 2027.",
      err: "No pudimos enviar automáticamente. Puedes escribirnos directamente a concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Premios de la edición anterior (2026) — Sujetos a cambios en 2027",
      text: "La dotación definitiva de la X Edición (2027) está actualmente en fase de validación y puede sufrir modificaciones. Los premios que ves a continuación corresponden a la IX Edición (2026) a título orientativo.",
      btn: "Recibir premios 2027 al publicarse"
    },
    contactSending: "Enviando mensaje...",
    contactSent: "¡Mensaje enviado! Hemos recibido tu consulta y te responderemos muy pronto."
  },
  en: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 years launching opera voices",
    floatingPill: "2027 Alert",
    heroRibbon: "10TH EDITION · MMXXVII",
    posterCaption: "10th Edition · 5–7 March 2027",
    posterZoom: "Enlarge",
    posterAria: "Enlarge official 10th Edition poster",
    footerBasesLink: "Rules & PDFs",
    alert: {
      kicker: "Stay Informed · 10th Edition (2027)",
      title: "Be the first to know when 2027 registration opens",
      text: "We are finalizing the official rules and validating the 10th Anniversary prize awards. Leave your email below and we will notify you the moment applications open.",
      perks: [
        "Priority alert when 2027 online registration opens",
        "Official rules and confirmed 2027 prizes as soon as finalized",
        "Invitations to online Q&A sessions and September Symposium"
      ],
      fName: "Full name",
      fEmail: "Email address",
      fVoice: "Voice type / Role (optional)",
      fVoicePh: "e.g. Soprano, Tenor...",
      fCountry: "Country (optional)",
      fCountryPh: "e.g. Spain, UK, USA...",
      btn: "Notify me when open",
      sending: "Sending request...",
      ok: "Done! We received your request and will email you as soon as 2027 rules and prizes are published.",
      err: "Could not send automatically. Please email us directly at concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Previous Edition Prizes (2026) — Subject to change for 2027",
      text: "The final prize awards for the 10th Edition (2027) are currently under validation and subject to change. The awards listed below are from the 9th Edition (2026) for reference only.",
      btn: "Get 2027 prizes by email"
    },
    contactSending: "Sending message...",
    contactSent: "Message sent! We have received your inquiry and will reply soon."
  },
  val: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 anys impulsant veus líriques",
    floatingPill: "Avís 2027",
    heroRibbon: "X EDICIÓ · MMXXVII",
    posterCaption: "X Edició · 5–7 març 2027",
    posterZoom: "Ampliar",
    posterAria: "Ampliar cartell oficial X Edició",
    footerBasesLink: "Bases i PDFs",
    alert: {
      kicker: "Mantín-te informat · X Edició (2027)",
      title: "Sigues el primer a saber quan òbriguen les inscripcions",
      text: "Estem ultimant les bases oficials i validant els premis de la X Edició Aniversari. Deixa'ns el teu correu i t'avisarem tan prompte com s'òbriga la convocatòria.",
      perks: [
        "Avís immediat d'obertura d'inscripcions i terminis 2027",
        "Bases oficials i dotació definitiva de premis en validar-se",
        "Informació sobre sessions informatives i Jornades de setembre"
      ],
      fName: "Nom i cognoms",
      fEmail: "Correu electrònic",
      fVoice: "Corda / Perfil (opcional)",
      fVoicePh: "Ex.: Soprano, Tenor...",
      fCountry: "País (opcional)",
      fCountryPh: "Ex.: Espanya, Itàlia...",
      btn: "Vull rebre l'avís",
      sending: "Enviant sol·licitud...",
      ok: "Fet! Hem rebut la teua sol·licitud. T'avisarem tan prompte com es publiquen les bases i premis 2027.",
      err: "No hem pogut enviar automàticament. Pots escriure'ns a concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Premis de l'edició anterior (2026) — Subjectes a canvis el 2027",
      text: "La dotació definitiva de la X Edició (2027) està en fase de validació i pot patir modificacions. Els premis mostrats a continuació corresponen a la IX Edició (2026) com a referència orientativa.",
      btn: "Rebre els premis 2027 per correu"
    },
    contactSending: "Enviant missatge...",
    contactSent: "Missatge enviat! Hem rebut la teua consulta i et respondrem ben prompte."
  },
  pt: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 anos impulsionando vozes líricas",
    floatingPill: "Aviso 2027",
    heroRibbon: "X EDIÇÃO · MMXXVII",
    posterCaption: "X Edição · 5–7 março 2027",
    posterZoom: "Ampliar",
    posterAria: "Ampliar cartaz oficial X Edição",
    footerBasesLink: "Regulamento e PDFs",
    alert: {
      kicker: "Mantenha-se informado · X Edição (2027)",
      title: "Saiba em primeira mão quando abrirem as inscrições",
      text: "Estamos finalizando o regulamento oficial e validando a premiação da X Edição Aniversário. Deixe seu e-mail e avisaremos assim que as inscrições e os prêmios definitivos forem divulgados.",
      perks: [
        "Aviso imediato da abertura de inscrições e prazos 2027",
        "Regulamento oficial e premiação definitiva assim que validados",
        "Informações sobre sessões informativas online e Jornadas de setembro"
      ],
      fName: "Nome completo",
      fEmail: "E-mail",
      fVoice: "Tipo vocal / Perfil (opcional)",
      fVoicePh: "Ex.: Soprano, Tenor...",
      fCountry: "País (opcional)",
      fCountryPh: "Ex.: Brasil, Portugal, Espanha...",
      btn: "Quero ser avisado",
      sending: "Enviando solicitação...",
      ok: "Pronto! Recebemos seu cadastro e avisaremos por e-mail assim que o regulamento e os prêmios 2027 forem publicados.",
      err: "Não foi possível enviar automaticamente. Você pode escrever para concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Prêmios da edição anterior (2026) — Sujeitos a alterações em 2027",
      text: "A premiação definitiva da X Edição (2027) ainda está em fase de validação e pode sofrer alterações. Os valores exibidos abaixo são da edição passada (2026) apenas como referência orientativa.",
      btn: "Receber prêmios 2027 por e-mail"
    },
    contactSending: "Enviando mensagem...",
    contactSent: "Mensagem enviada! Recebemos seu contato e responderemos em breve."
  },
  fr: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 ans au service des voix lyriques",
    floatingPill: "Alerte 2027",
    heroRibbon: "Xe ÉDITION · MMXXVII",
    posterCaption: "Xe Édition · 5–7 mars 2027",
    posterZoom: "Agrandir",
    posterAria: "Agrandir l'affiche officielle Xe Édition",
    footerBasesLink: "Règlement & PDF",
    alert: {
      kicker: "Restez informé · Xe Édition (2027)",
      title: "Soyez averti dès l'ouverture des inscriptions 2027",
      text: "Nous finalisons le règlement officiel et validons la dotation de notre Xe Édition Anniversaire. Laissez-nous votre e-mail pour recevoir l'annonce en avant-première.",
      perks: [
        "Alerte immédiate dès l'ouverture des candidatures 2027",
        "Règlement officiel et dotation définitive dès validation",
        "Dates des sessions d'information en ligne et des Journées de septembre"
      ],
      fName: "Nom complet",
      fEmail: "Adresse e-mail",
      fVoice: "Tessiture / Profil (optionnel)",
      fVoicePh: "Ex. : Soprano, Ténor...",
      fCountry: "Pays (optionnel)",
      fCountryPh: "Ex. : France, Belgique, Suisse...",
      btn: "M'avertir à l'ouverture",
      sending: "Envoi en cours...",
      ok: "C'est noté ! Nous vous avertirons dès la publication du règlement et des prix 2027.",
      err: "Envoi automatique impossible. Écrivez-nous directement à concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Prix de l'édition précédente (2026) — Sous réserve de modifications en 2027",
      text: "La dotation définitive de la Xe Édition (2027) est en cours de validation et peut être modifiée. Les prix ci-dessous correspondent à la IXe Édition (2026) à titre indicatif.",
      btn: "Recevoir les prix 2027 par e-mail"
    },
    contactSending: "Envoi du message...",
    contactSent: "Message envoyé ! Nous avons bien reçu votre demande et vous répondrons rapidement."
  },
  de: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 Jahre Förderung junger Opernstimmen",
    floatingPill: "Info 2027",
    heroRibbon: "X. AUSGABE · MMXXVII",
    posterCaption: "X. Ausgabe · 5.–7. März 2027",
    posterZoom: "Vergrößern",
    posterAria: "Offizielles Plakat der X. Ausgabe vergrößern",
    footerBasesLink: "Regeln & PDFs",
    alert: {
      kicker: "Auf dem Laufenden bleiben · X. Ausgabe (2027)",
      title: "Erfahren Sie als Erster, wann die Anmeldung 2027 startet",
      text: "Wir finalisieren derzeit die offizielle Ausschreibung und bestätigen die Preise der X. Jubiläumsausgabe. Hinterlassen Sie Ihre E-Mail für eine sofortige Benachrichtigung.",
      perks: [
        "Sofortige Benachrichtigung zum Anmeldestart 2027",
        "Offizielle Ausschreibung und endgültige Preise direkt nach Freigabe",
        "Termine der Online-Infotreffen und der Fachtage im September"
      ],
      fName: "Vollständiger Name",
      fEmail: "E-Mail-Adresse",
      fVoice: "Stimmfach / Profil (optional)",
      fVoicePh: "z. B. Sopran, Tenor...",
      fCountry: "Land (optional)",
      fCountryPh: "z. B. Deutschland, Österreich...",
      btn: "Benachrichtigung anfordern",
      sending: "Wird gesendet...",
      ok: "Vielen Dank! Wir benachrichtigen Sie, sobald Ausschreibung und Preise 2027 veröffentlicht sind.",
      err: "Automatischer Versand fehlgeschlagen. Bitte schreiben Sie an concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Preise der letzten Ausgabe (2026) — Änderungen für 2027 vorbehalten",
      text: "Die endgültige Preisdotierung der X. Ausgabe (2027) befindet sich derzeit in der Abstimmung und kann sich noch ändern. Die unten stehenden Preise dienen als Orientierung aus 2026.",
      btn: "Preise 2027 per E-Mail erhalten"
    },
    contactSending: "Nachricht wird gesendet...",
    contactSent: "Nachricht gesendet! Wir haben Ihre Anfrage erhalten und melden uns bald."
  },
  ru: {
    stat3Val: "2017–2027",
    stat3Lbl: "10 лет поддержки оперных голосов",
    floatingPill: "Анонс 2027",
    heroRibbon: "X КОНКУРС · MMXXVII",
    posterCaption: "X конкурс · 5–7 марта 2027",
    posterZoom: "Увеличить",
    posterAria: "Увеличить официальную афишу X конкурса",
    footerBasesLink: "Положение и PDF",
    alert: {
      kicker: "Будьте в курсе · X конкурс (2027)",
      title: "Узнайте первыми об открытии регистрации 2027",
      text: "Мы завершаем подготовку официального положения и утверждение премий X юбилейного конкурса. Оставьте свой e-mail, и мы сразу сообщим об открытии приёма заявок.",
      perks: [
        "Мгновенное уведомление об открытии регистрации и сроках 2027",
        "Официальное положение и утверждённые премии сразу после публикации",
        "Даты онлайн-консультаций и сентябрьского Симпозиума"
      ],
      fName: "Имя и фамилия",
      fEmail: "Электронная почта",
      fVoice: "Тип голоса / профиль (необязательно)",
      fVoicePh: "Напр.: Сопрано, Тенор...",
      fCountry: "Страна (необязательно)",
      fCountryPh: "Напр.: Испания, Германия...",
      btn: "Сообщить об открытии",
      sending: "Отправка...",
      ok: "Готово! Мы получили ваш запрос и напишем сразу после публикации положения и премий 2027.",
      err: "Не удалось отправить автоматически. Напишите нам напрямую: concurscantpx@gmail.com."
    },
    prizesBanner: {
      title: "Премии прошлого конкурса (2026) — возможны изменения в 2027",
      text: "Окончательный состав премий X конкурса (2027) находится на стадии утверждения и может быть изменён. Ниже приведены награды IX конкурса (2026) в качестве ориентира.",
      btn: "Получить список премий 2027"
    },
    contactSending: "Отправка сообщения...",
    contactSent: "Сообщение отправлено! Мы получили ваш запрос и скоро ответим."
  }
};
