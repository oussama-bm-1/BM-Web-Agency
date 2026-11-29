import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  Code2,
  Layers3,
  Menu,
  MessageCircle,
  MousePointer2,
  Palette,
  Rocket,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

const services = [
  { number: "01", title: "Sites vitrines", text: "Une présence en ligne élégante qui inspire confiance et transforme vos visiteurs en clients.", icon: Layers3 },
  { number: "02", title: "E-commerce", text: "Une boutique en ligne fluide, pensée pour vendre simplement et accompagner votre croissance.", icon: MousePointer2 },
  { number: "03", title: "Applications web", text: "Des outils digitaux sur mesure pour simplifier vos opérations et vos expériences.", icon: Code2 },
  { number: "04", title: "Design & identité", text: "Une direction artistique cohérente pour donner à votre marque une vraie personnalité.", icon: Palette },
];

const projects = [
  { type: "AUTOMOBILE · SITE VITRINE", name: "Dodge Car", desc: "L'expérience premium de la location automobile.", tag: "Automobile", visual: "car" },
  { type: "HOSPITALITY · BOOKING", name: "Maison d'ailleurs", desc: "Une expérience digitale pensée pour l'accueil.", tag: "Hôtellerie", visual: "hotel" },
  { type: "COMMERCE · E-SHOP", name: "Atelier N°8", desc: "Une boutique élégante au service du produit.", tag: "E-commerce", visual: "shop" },
];

const plans = [
  { name: "Essentiel", price: "2 500", desc: "Pour lancer votre présence en ligne avec style.", items: ["Landing page professionnelle", "Design responsive", "Formulaire de contact", "Optimisation SEO de base"], featured: false },
  { name: "Business", price: "4 500", desc: "Pour présenter votre activité et convaincre.", items: ["Jusqu'à 6 pages", "Design premium sur mesure", "WhatsApp & formulaire", "SEO technique de base", "Formation à la prise en main"], featured: true },
  { name: "Sur mesure", price: "À partir de 7 000", desc: "Pour les projets qui ont besoin de plus.", items: ["Fonctionnalités personnalisées", "E-commerce ou réservation", "Dashboard selon le besoin", "Accompagnement dédié", "Évolutivité & performance"], featured: false },
];

const process = [
  ["01", "Échange", "On prend le temps de comprendre votre activité, vos objectifs et vos clients."],
  ["02", "Conception", "On définit la structure, le style visuel et l'expérience de votre futur site."],
  ["03", "Développement", "On transforme le concept en un site rapide, responsive et soigné."],
  ["04", "Lancement", "On vérifie chaque détail avant la mise en ligne et on vous accompagne."],
];

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <div className="section-label"><span />{children}</div>;
}

export default function Home() {
  return (
    <main>
      <div className="announcement"><Sparkles size={13} /> Votre prochain projet mérite une présence digitale à sa hauteur. <a href="#contact">Parlons-en <ArrowUpRight size={12} /></a></div>
      <header className="site-header">
        <a className="brand" href="#" aria-label="BM Web Agency, accueil"><span className="brand-mark">BM<span>.</span></span><span className="brand-caption">WEB AGENCY</span></a>
        <nav className="desktop-nav" aria-label="Navigation principale">
          <a href="#expertise">Expertises</a><a href="#projets">Projets</a><a href="#tarifs">Tarifs</a><a href="#approche">Notre approche</a>
        </nav>
        <a className="header-cta" href="#contact">Démarrer un projet <ArrowUpRight size={15} /></a>
        <a className="mobile-menu" href="#contact" aria-label="Aller au contact"><Menu /></a>
      </header>

      <section className="hero">
        <div className="hero-grid" />
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse" /> STUDIO DIGITAL INDÉPENDANT · MAROC</div>
          <h1>Le digital<br />avec <em>du caractère.</em></h1>
          <p className="hero-text">Nous imaginons et développons des expériences web élégantes, performantes et pensées pour faire avancer votre activité.</p>
          <div className="hero-actions"><a className="button button-gold" href="#contact">Parlons de votre projet <ArrowUpRight size={16} /></a><a className="text-link" href="#projets">Découvrir nos réalisations <ArrowDownRight size={15} /></a></div>
          <div className="hero-proof"><div className="proof-avatars"><span>B</span><span>M</span><span>+</span></div><p><strong>Du concept au lancement</strong><br />Un interlocuteur, une vision, un résultat.</p></div>
        </div>
        <div className="hero-art" aria-label="Composition abstraite dorée représentant la création digitale">
          <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
          <div className="art-core"><span className="core-small">BM</span><span className="core-large">WEB<span>.</span></span><span className="core-bottom">MADE TO MATTER</span></div>
          <div className="floating-card card-top"><span className="tiny-dot" /> DESIGN PREMIUM <ArrowUpRight size={13} /></div>
          <div className="floating-card card-bottom"><Rocket size={15} /><span>Built for growth</span><span className="card-lines">▰ ▰ ▰</span></div>
          <div className="art-cross cross-one">✳</div><div className="art-cross cross-two">✳</div>
        </div>
        <div className="hero-bottom"><span>01 / 04</span><span>SCROLL POUR EXPLORER</span><span className="scroll-line" /></div>
      </section>

      <section className="trust-strip"><span>DES IDÉES CLAIRES.</span><span>UN DESIGN FORT.</span><span>UN CODE SOLIDE.</span><span>DES RÉSULTATS CONCRETS.</span></section>

      <section className="section expertise" id="expertise">
        <div className="section-heading"><div><SectionLabel>CE QUE NOUS FAISONS</SectionLabel><h2>Votre vision.<br /><em>Notre terrain de jeu.</em></h2></div><p>Chaque projet est différent. Notre mission reste la même : créer un outil digital utile, beau et efficace.</p></div>
        <div className="service-grid">{services.map((service) => { const Icon = service.icon; return <article className="service-card" key={service.number}><div className="service-top"><span>{service.number}</span><Icon size={21} strokeWidth={1.4} /></div><h3>{service.title}</h3><p>{service.text}</p><a href="#contact" aria-label={`Discuter de ${service.title}`}><ArrowUpRight size={17} /></a></article>; })}</div>
      </section>

      <section className="section projects" id="projets">
        <div className="section-heading"><div><SectionLabel>SÉLECTION DE PROJETS</SectionLabel><h2>Du beau, oui.<br /><em>Mais surtout du sens.</em></h2></div><a className="text-link" href="#contact">Vous avez une idée ? <ArrowUpRight size={16} /></a></div>
        <div className="project-grid">{projects.map((project, index) => <article className={`project-card project-${project.visual}`} key={project.name}><div className="project-visual"><div className="mock-browser"><div className="browser-bar"><i /><i /><i /><span>{project.tag.toLowerCase()}.ma</span></div><div className="mock-content"><span className="mock-kicker">{index === 0 ? "DRIVE YOUR MOMENT" : index === 1 ? "A PLACE TO FEEL" : "OBJECTS WITH SOUL"}</span><strong>{project.name}</strong><small>{project.desc}</small><b>{index === 0 ? "EXPLORE THE FLEET ↗" : index === 1 ? "DÉCOUVRIR ↗" : "SHOP NOW ↗"}</b></div></div><span className="project-index">0{index + 1}</span></div><div className="project-info"><div><span>{project.type}</span><h3>{project.name}</h3><p>{project.desc}</p></div><a href="#contact" aria-label={`Créer un projet comme ${project.name}`}><ArrowUpRight /></a></div></article>)}</div>
        <p className="projects-note">Quelques univers parmi ceux que nous pouvons imaginer ensemble.</p>
      </section>

      <section className="manifesto"><div className="manifesto-inner"><SectionLabel>NOTRE CONVICTION</SectionLabel><p>Un site web n&apos;est pas juste une vitrine.<br />C&apos;est votre <em>meilleur commercial,</em><br />disponible <em>24h/24.</em></p><div className="manifesto-sign">BM<span>.</span> <small>WEB AGENCY</small></div></div></section>

      <section className="section pricing" id="tarifs">
        <div className="section-heading"><div><SectionLabel>DES OFFRES TRANSPARENTES</SectionLabel><h2>Un bon départ.<br /><em>Au bon prix.</em></h2></div><p>Des bases claires pour avancer sereinement. Chaque devis est ajusté selon le contenu et les fonctionnalités de votre projet.</p></div>
        <div className="pricing-grid">{plans.map((plan) => <article className={`price-card ${plan.featured ? "featured" : ""}`} key={plan.name}>{plan.featured && <span className="popular">LE PLUS CHOISI</span>}<span className="plan-name">{plan.name}</span><p>{plan.desc}</p><div className="price"><strong>{plan.price}</strong>{plan.price !== "À partir de 7 000" && <span>DH</span>}</div><div className="price-divider" /><ul>{plan.items.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul><a className={plan.featured ? "button button-gold" : "button button-outline"} href="#contact">Choisir cette offre <ArrowUpRight size={15} /></a></article>)}</div>
        <p className="pricing-footnote">Prix indicatifs en dirhams marocains. Hébergement, nom de domaine et fonctionnalités spécifiques peuvent faire l&apos;objet d&apos;un devis séparé.</p>
      </section>

      <section className="section approach" id="approche">
        <div className="section-heading"><div><SectionLabel>SIMPLE. CLAIR. EFFICACE.</SectionLabel><h2>De la première idée<br /><em>au premier clic.</em></h2></div><p>Pas de complexité inutile. Vous savez où on va, comment on y arrive et ce que vous recevez.</p></div>
        <div className="process-list">{process.map(([number, title, text]) => <article className="process-item" key={number}><span className="process-number">{number}</span><h3>{title}</h3><p>{text}</p><ArrowUpRight size={18} /></article>)}</div>
        <div className="values-row"><div><ShieldCheck /><strong>Fiable & sécurisé</strong><span>Les bonnes pratiques dès le départ.</span></div><div><Rocket /><strong>Rapide & performant</strong><span>Une expérience fluide sur chaque écran.</span></div><div><Sparkles /><strong>Fait avec intention</strong><span>Chaque détail a une raison d&apos;être.</span></div></div>
      </section>

      <section className="contact-section" id="contact"><div className="contact-glow" /><div className="contact-content"><SectionLabel>ON PASSE À L&apos;ACTION ?</SectionLabel><h2>Votre prochain site<br />commence par <em>un échange.</em></h2><p>Racontez-nous votre idée. On vous répond avec une première direction et les prochaines étapes.</p><a className="button button-gold button-large" href="https://wa.me/212677761264?text=Bonjour%20BM%20Web%20Agency%2C%20je%20souhaite%20discuter%20de%20mon%20projet." target="_blank" rel="noreferrer">Discuter sur WhatsApp <MessageCircle size={17} /></a><span className="contact-note">Sans engagement · Réponse personnalisée</span></div><div className="contact-side">LET&apos;S BUILD<br /><span>WHAT&apos;S NEXT.</span><b>BM.</b></div></section>

      <footer className="footer"><a className="brand" href="#"><span className="brand-mark">BM<span>.</span></span><span className="brand-caption">WEB AGENCY</span></a><p>Des expériences web qui font la différence.</p><div className="footer-right"><a href="#expertise">Expertises</a><a href="#projets">Projets</a><a href="#tarifs">Tarifs</a><a href="#contact">Contact</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} BM Web Agency. Tous droits réservés.</span><span>CONÇU AVEC INTENTION AU MAROC <span className="gold">✳</span></span><a href="#">Retour en haut ↑</a></div></footer>
    </main>
  );
}
