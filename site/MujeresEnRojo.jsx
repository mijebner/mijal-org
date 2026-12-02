// MujeresEnRojo.jsx — sección del proyecto con la identidad de Mujeres en Rojo
// (paleta, Bricolage Grotesque + Hanken Grotesk, logo y destello) y datos del media kit.
const MER = {
  rojo: '#DB2329', naranja: '#FF5F1F', amarillo: '#FFC83D', lila: '#C9A0F2',
  rosa: '#F7A1C4', azul: '#2D52D6', crema: '#FFF5E1', tinta: '#1C1424', blanco: '#FFFFFF',
  display: "'Bricolage Grotesque', system-ui, sans-serif",
  sans: "'Hanken Grotesk', system-ui, sans-serif",
  logo: (window.__resources && window.__resources.merLogo) || 'assets/logo-mujeres-en-rojo.svg',
  mediaKit: 'https://claude.ai/artifact/XcaDqfrwicwacD2J5ZytQf',
};

function MerDestello({ size = 220, style }) {
  return (
    <svg className="mer-destello" viewBox="0 0 300 300" width={size} height={size} aria-hidden="true" style={style}>
      <polygon points="159.2,18.3 165.6,131.4 229.6,96.3 171.8,153.1 250.7,247.3 164.1,172.6 139.3,237.3 140.1,167.1 40.3,187.8 127.3,152.0 69.2,84.6 139.7,131.4"
        fill={MER.naranja} stroke={MER.naranja} strokeWidth="8" strokeLinejoin="round" />
      <circle cx="156" cy="146" r="20" fill={MER.amarillo} />
    </svg>
  );
}

function MujeresEnRojo() {
  const { lang } = useLang();
  const label = {
    fontFamily: MER.sans, fontSize: '.78rem', fontWeight: 700, letterSpacing: '.14em',
    textTransform: 'uppercase', color: MER.tinta,
  };
  const datos = [
    { n: '80%', es: 'no sabe qué es la perimenopausia (México, 2026)', en: "don't know what perimenopause is (Mexico, 2026)" },
    { n: '63%', es: 'no recibió orientación médica en esta etapa', en: 'received no medical guidance during this stage' },
    { n: '40%', es: 'se ausentó del trabajo por sus síntomas', en: 'missed work because of their symptoms' },
    { n: '0,08%', es: 'de la investigación en salud de las mujeres estudia la perimenopausia, que ocupa el 9% de la vida',
      en: "of women's health research studies perimenopause, which spans 9% of life" },
  ];
  const acciones = [
    { t: { es: 'Estudio legal comparado', en: 'Comparative legal study' },
      d: { es: 'Qué marcos protegen hoy los derechos de las mujeres en perimenopausia en Argentina, Colombia, México, España, Canadá y Reino Unido, en alianza con TrustLaw (Thomson Reuters Foundation).',
           en: 'Which frameworks protect the rights of women in perimenopause today in Argentina, Colombia, Mexico, Spain, Canada and the UK, in partnership with TrustLaw (Thomson Reuters Foundation).' } },
    { t: { es: 'Escucha social', en: 'Social listening' },
      d: { es: 'Con influencers y creadoras abrimos conversaciones para recoger preguntas, testimonios y necesidades reales en toda la región.',
           en: 'With influencers and creators we open conversations to gather real questions, stories and needs across the region.' } },
    { t: { es: 'Investigación regional', en: 'Regional research' },
      d: { es: 'Experiencia, necesidades y barreras de acceso a la salud, para proponer hojas de ruta de políticas públicas.',
           en: 'Experiences, needs and barriers to healthcare, to propose public policy roadmaps.' } },
  ];

  return (
    <div id="mujeres-en-rojo" style={{ background: MER.lila, position: 'relative', overflow: 'hidden', scrollMarginTop: 70, fontFamily: MER.sans, color: MER.tinta }}>
      <MerDestello size={260} style={{ position: 'absolute', top: 40, right: -40, pointerEvents: 'none' }} />
      <section className="mer-wrap" style={{ maxWidth: 1100, margin: '0 auto', padding: '6rem 3rem', position: 'relative', zIndex: 2 }}>

        {/* Cabecera */}
        <div className="reveal" style={{ maxWidth: 760 }}>
          <p style={{ ...label, marginBottom: '1.4rem' }}><T es="Proyecto" en="Project" /></p>
          <img src={MER.logo} alt="Mujeres en Rojo" style={{ width: '100%', maxWidth: 470, height: 'auto', marginBottom: '2rem', marginLeft: -20 }} />
          <h2 style={{
            fontFamily: MER.display, fontWeight: 800, textTransform: 'uppercase',
            fontSize: 'clamp(1.9rem, 3.8vw, 3rem)', lineHeight: 1, letterSpacing: '-.01em', marginBottom: '1.4rem',
          }}>
            <T es="La primera investigación regional sobre perimenopausia en América Latina."
               en="The first Latin American research on perimenopause." />
          </h2>
          <p style={{ fontSize: '1.15rem', lineHeight: 1.5, marginBottom: '1rem' }}>
            <T es={<>Una iniciativa de <strong>Mijal Iastrebner</strong> y <strong>Gabriela Ramírez Rey</strong> junto a <strong>Publicitarias</strong> para producir la evidencia que falta. La perimenopausia es una transición que puede durar hasta 10 años, llega en el pico de la vida profesional y de cuidados, y millones de mujeres la atraviesan sin información ni acompañamiento.</>}
               en={<>An initiative by <strong>Mijal Iastrebner</strong> and <strong>Gabriela Ramírez Rey</strong> with <strong>Publicitarias</strong> to produce the missing evidence. Perimenopause is a transition that can last up to 10 years, arrives at the peak of professional and caregiving life, and millions of women go through it without information or support.</>} />
          </p>
        </div>

        {/* Frase */}
        <blockquote className="reveal" style={{
          margin: '2.5rem 0', padding: '1.6rem 2rem', background: MER.crema, borderRadius: 20,
          display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: '.5rem 1.4rem', maxWidth: 820,
        }}>
          <span style={{ fontFamily: MER.display, fontWeight: 800, fontSize: 'clamp(1.8rem, 4vw, 2.8rem)', lineHeight: 1, textTransform: 'uppercase', color: MER.rojo }}>
            <T es="«Nadie nos preparó.»" en="“Nobody prepared us.”" />
          </span>
          <span style={{ fontSize: '.9rem', lineHeight: 1.5, flex: '1 1 260px' }}>
            <T es="La frase que organiza la conversación sobre perimenopausia en X en español (2025–2026)."
               en="The phrase that shapes the Spanish-language conversation about perimenopause on X (2025–2026)." />
          </span>
        </blockquote>

        {/* Datos clave */}
        <div className="reveal" style={{ background: MER.azul, borderRadius: 20, padding: '2.2rem 2rem', color: MER.blanco }}>
          <p style={{ ...label, color: MER.blanco, marginBottom: '1.4rem' }}><T es="Datos clave" en="Key data" /></p>
          <div className="mer-datos stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.6rem' }}>
            {datos.map(d => (
              <div key={d.n}>
                <div style={{ fontFamily: MER.display, fontWeight: 800, fontSize: 'clamp(2.4rem, 4.4vw, 3.6rem)', lineHeight: .95, color: MER.amarillo, marginBottom: '.6rem' }}>{d.n}</div>
                <p style={{ fontSize: '.92rem', lineHeight: 1.45 }}>{lang === 'es' ? d.es : d.en}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Qué estamos haciendo */}
        <div className="reveal" style={{ marginTop: '3rem' }}>
          <h3 style={{ fontFamily: MER.display, fontWeight: 700, fontSize: '1.6rem', lineHeight: 1.1, marginBottom: '1.2rem' }}>
            <T es="Qué estamos haciendo" en="What we're doing" />
          </h3>
          <ol className="mer-acciones stagger" style={{ listStyle: 'none', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1rem' }}>
            {acciones.map((a, i) => (
              <li key={i} style={{ background: MER.crema, borderRadius: 20, padding: '1.5rem 1.4rem' }}>
                <span style={{ fontFamily: MER.display, fontWeight: 800, fontSize: '1.5rem', color: MER.rojo, display: 'block', marginBottom: '.5rem' }}>0{i + 1}</span>
                <h4 style={{ fontFamily: MER.display, fontWeight: 700, fontSize: '1.15rem', lineHeight: 1.15, marginBottom: '.5rem' }}>
                  <T es={a.t.es} en={a.t.en} />
                </h4>
                <p style={{ fontSize: '.9rem', lineHeight: 1.55 }}><T es={a.d.es} en={a.d.en} /></p>
              </li>
            ))}
          </ol>
        </div>

        {/* Acciones + fuentes */}
        <div className="reveal" style={{ marginTop: '2.5rem', display: 'flex', flexWrap: 'wrap', gap: '.8rem' }}>
          <a href={MER.mediaKit} target="_blank" rel="noopener" style={{
            fontFamily: MER.sans, fontWeight: 700, fontSize: '.85rem', textTransform: 'uppercase', letterSpacing: '.08em',
            background: MER.tinta, color: MER.crema, textDecoration: 'none', padding: '.85rem 1.4rem', borderRadius: 999,
            display: 'inline-flex', alignItems: 'center', gap: '.5rem',
          }}>
            <T es="Ver media kit" en="See media kit" /><ArrowOut />
          </a>
          <a href="#contacto" style={{
            fontFamily: MER.sans, fontWeight: 700, fontSize: '.85rem', textTransform: 'uppercase', letterSpacing: '.08em',
            border: `2px solid ${MER.tinta}`, color: MER.tinta, textDecoration: 'none', padding: '.75rem 1.4rem', borderRadius: 999,
            display: 'inline-flex', alignItems: 'center', gap: '.5rem',
          }}>
            <T es="Quiero sumarme" en="I want to get involved" /><ArrowRight size={13} />
          </a>
        </div>
        <p style={{ fontSize: '.75rem', lineHeight: 1.5, marginTop: '1.8rem', maxWidth: 820 }}>
          <T es="Fuentes: Essity, UNICEF México y Menstruación Digna México (2026) · BID (2023), datos de EE.UU. · Canadian Institutes of Health Research (CIHR), financiamiento 2009–2023 · Listening exploratorio de Mujeres en Rojo en X (2025–2026)."
             en="Sources: Essity, UNICEF Mexico and Menstruación Digna México (2026) · IDB (2023), US data · Canadian Institutes of Health Research (CIHR), funding 2009–2023 · Mujeres en Rojo exploratory listening on X (2025–2026)." />
        </p>
      </section>
    </div>
  );
}

Object.assign(window, { MujeresEnRojo });
