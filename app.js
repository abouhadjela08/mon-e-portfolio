'use strict';

const site = document.getElementById('site');
const panel = document.getElementById('panel');
const defaultURL = new URL(location.href);
let lang = defaultURL.searchParams.get('lang')==='en'?'en':'fr';
let destination = 1;
const t = (fr,en) => lang==='en'?en:fr;
const email = 'meliani.bouhadjela@etu.toulouse-inp.fr';
const linkedin = 'https://www.linkedin.com/in/meliani-bouhadjela/';
const pitchFile = 'cv/Pitch-Meliani-Bouhadjela-EN.pdf';
const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
const icons = {
  team:'<circle cx="9" cy="8" r="3.5"/><path d="M2 21v-2a6 6 0 0 1 6-6h2a6 6 0 0 1 6 6v2M16 5a3.5 3.5 0 0 1 0 6.5M18 14a6 6 0 0 1 4 5.5V21"/>',
  plan:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4M17 3v4M3 10h18m-12 5 2 2 4-4"/>',
  speak:'<path d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v9a3 3 0 0 1-3 3h-8l-7 4Z M7 8h10M7 12h6"/>',
  adapt:'<path d="M3 7h3c6 0 6 10 12 10h3m-4-4 4 4-4 4M3 17h3q2 0 4-2.7M14 9.7Q16 7 18 7h3m-4-4 4 4-4 4"/>',
  inspect:'<circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 11l2 2 4-5"/>',
  mail:'<rect x="2.25" y="4.3" width="19.5" height="15.4" rx="3"/><path d="m3 6 8 6q1 .7 2 0l8-6"/>',
  pin:'<path d="M20 10c0 5.3-6.1 11-7.5 12.1a.9.9 0 0 1-1 0C10.1 21 4 15.3 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  grid:'<rect x="2.7" y="2.7" width="7.1" height="7.1" rx="1.5"/><rect x="14.2" y="2.7" width="7.1" height="7.1" rx="1.5"/><rect x="2.7" y="14.2" width="7.1" height="7.1" rx="1.5"/><rect x="14.2" y="14.2" width="7.1" height="7.1" rx="1.5"/>',
  file:'<path d="M13.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8.5L13.5 2Z"/><path d="M13 2v5a2 2 0 0 0 2 2h5M8.5 13h7M8.5 17h5"/>',
  linkedin:'<path fill="currentColor" stroke="none" fill-rule="evenodd" d="M3 1.5A1.5 1.5 0 0 0 1.5 3v18A1.5 1.5 0 0 0 3 22.5h18a1.5 1.5 0 0 0 1.5-1.5V3A1.5 1.5 0 0 0 21 1.5Zm4.96 17.76H4.84V9.2h3.12zM6.4 7.83a1.82 1.82 0 1 1 0-3.64 1.82 1.82 0 0 1 0 3.64Zm12.96 11.43h-3.12v-4.89c0-1.16-.02-2.67-1.62-2.67-1.63 0-1.88 1.27-1.88 2.58v4.98H9.62V9.2h3v1.38h.04c.42-.79 1.44-1.63 2.96-1.63 3.16 0 3.74 2.08 3.74 4.78Z"/>',
  close:'<path d="m5 5 14 14M5 19 19 5"/>',
  plus:'<path d="M5 12h14M12 5v14"/>',
  minus:'<path d="M5 12h14"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  copy:'<rect x="8" y="8" width="13.5" height="13.5" rx="2.25"/><path d="M15.5 5V4.5a2 2 0 0 0-2-2H4.6a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2H5"/>',
  check:'<path d="m4 12 5.5 5.5L20 6"/>',
  cap:'<path d="m1 9 11-5 11 5-11 5L1 9Zm4 2v6q7 5 14 0v-6M22.6 9v7"/>',
  mic:'<rect x="8.3" y="2" width="7.4" height="13" rx="3.7"/><path d="M5 11a7 7 0 0 0 14 0M12 18v4M9 22h6"/>',
  rotor:'<circle cx="12" cy="12" r="2.2"/><path d="M10 11C7 9 2 3 3.5 2.5S11 6 11.6 9.8m2.4 3.2c3 2 8 8 6.5 8.5S13 18 12.4 14.2M21 11a9 9 0 0 0-8-8M3 13a9 9 0 0 0 8 8"/>',
  flowLines:'<path d="M2 6.7C7 6.7 6 4 11 4s6 2.7 11 2.7M2 11c5.5 0 4-3 9-3s6.5 3 11 3M2 19c6-1.6 8 2.5 20-.5"/><path d="M7 14c0-3.1 6-2 12 .5-5 .1-12 2.3-12-.5Z"/>',
  code:'<path d="m6.6 6.8-5.1 5.2 5.1 5.2M17.4 6.8l5.1 5.2-5.1 5.2M14.4 3l-4.8 18"/>',
  globe:'<circle cx="12" cy="12" r="9.5"/><ellipse cx="12" cy="12" rx="4.5" ry="9.5"/><path d="M2.5 12h19"/>',
  wind:'<path d="M2 8h10a3 3 0 1 0-3-3M2 12h17a3 3 0 1 0-3-3M4 16h9a3 3 0 1 1-3 3"/>',
  book:'<path d="M12 6c-3-2-7-2.5-10-1v14c3-1.5 7-1 10 1 3-2 7-2.5 10-1V5c-3-1.5-7-1-10 1Zm0 0v14"/>',
  play:'<path d="m7 4 12 8-12 8z" fill="currentColor" stroke="none"/>',
  pause:'<path d="M8 5v14M16 5v14" stroke-width="3.5"/>',
  focus:'<path d="M8 3H4a1 1 0 0 0-1 1v4m13-5h4a1 1 0 0 1 1 1v4m0 8v4a1 1 0 0 1-1 1h-4M3 16v4a1 1 0 0 0 1 1h4"/><circle cx="12" cy="12" r="3"/>',
  briefcase:'<rect x="2" y="7" width="20" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M2 12c6 2 14 2 20 0M12 12v3"/>'
};
function icon(key) {
  return `<svg class="icon" aria-hidden="true" focusable="false" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">${icons[key]}</svg>`;
}
const dot = '<span class="stop" aria-hidden="true">.</span>';
const tag = text => `<div class="overline"><i aria-hidden="true"></i>${text}</div>`;
const logo = () => `<a href="#accueil" class="brand" aria-label="Meliani Bouhadjela — ${t('Accueil','Home')}"><img src="assets/mb.svg" width="68" height="34" alt="MB"></a>`;
const social = () => `<a href="${linkedin}" class="social" target="_blank" rel="noopener noreferrer">${icon('linkedin')} LinkedIn</a>`;
const cvURL = locale => 'cv/CV-Meliani-Bouhadjela-'+locale+'.pdf';
const art = (which,alt='') => `<span class="photo ${which}" ${alt?'role="img" aria-label="'+alt+'"':'aria-hidden="true"'}><span></span></span>`;

function header(){
  const pages = [['accueil',t('Accueil','Home')],['competences',t('Compétences','Skills')],['ingenierie',t('Projets','Projects')],['international',t('International','International')],['engagement',t('Engagement','Community')],['sports',t('Sports','Sports')],['carriere',t('Carrière','Career')]];
  return `
  <a class="skip" href="#accueil">${t('Aller au contenu','Skip to content')}</a>
  <header id="topbar"><div class="wrap bar">
    ${logo()}
    <nav id="nav" aria-label="${t('Navigation principale','Main navigation')}">
      ${pages.map(([id,label])=>`<a href="#${id}" data-section="${id}">${label}</a>`).join('')}
    </nav>
    <div class="head-actions">
      <div class="languages" role="group" aria-label="${t('Langue','Language')}">
        <button data-lang="fr" aria-label="Français" aria-pressed="${lang==='fr'}" lang="fr">FR</button>
        <span aria-hidden="true">/</span>
        <button data-lang="en" aria-label="English" aria-pressed="${lang==='en'}" lang="en">EN</button>
      </div>
      <a class="btn dark contact-btn" href="#contact">${icon('mail')}<span>Contact</span></a>
      <button id="hamburger" aria-controls="nav" aria-expanded="false" aria-label="Menu">${icon('menu')}</button>
    </div>
  </div></header>`;
}
function hero(){
  return `<section class="intro" id="accueil" aria-labelledby="name">
    <div class="wrap intro-grid">
      <div class="intro-copy">
        <a class="looking" href="#carriere"><i></i>${t('En recherche de stage dès juin 2027','Seeking an internship from June 2027')}</a>
        <h1 id="name">Meliani<br>Bouhadjela${dot}</h1>
        <p class="lead">${t('Élève ingénieur en <strong>mécanique des fluides et énergétique</strong> à Toulouse INP – ENSEEIHT.', 'Engineering student specialising in <strong>fluid mechanics and energy</strong> at Toulouse INP – ENSEEIHT.')}</p>
        <div class="actions">
          <a class="btn primary" href="#ingenierie">${icon('grid')}${t('Voir mes projets','View my work')}</a>
          <button class="btn outline" data-open="cv">${icon('file')}${t('Mon CV','My CV')}</button>
        </div>
        <div class="meta"><span>${icon('pin')} Toulouse, France</span><em></em>${social()}</div>
      </div>
      <div class="aero">
        <img src="assets/drone-tractif.webp" class="drone" width="1448" height="1086" fetchpriority="high" alt="${t('Illustration d’un drone doté d’une seule hélice à l’avant. Les lignes bleues représentent l’écoulement de l’air.','Illustration of a drone with a single front-mounted propeller. Blue lines show the airflow.')}">
        <svg class="leaders" viewBox="0 0 1000 750" fill="none" aria-hidden="true">
          <g stroke="currentColor" stroke-width="1.25">
            <path d="M376 257 V152 L306 82 H168"/>
            <path d="M249 501 H303 L449 647 H611"/>
          </g>
          <g fill="#2056fa" stroke="white" stroke-width="3">
            <circle cx="376" cy="257" r="8"/><circle cx="249" cy="501" r="8"/>
          </g>
        </svg>
        <button data-open="flow" class="callout flow">${icon('plus')}${t('Étude CFD','CFD study')}</button>
        <button data-open="drone" class="callout drive">${icon('plus')}Propulsion</button>
      </div>
    </div>
  </section>`;
}
function skills(){
  const groups=[
    {
      icon:'rotor', title:t('Fluides et énergie','Fluids and energy'),
      text:t('Je relie débit, pression et vitesse pour étudier un écoulement. Je réalise des bilans d’énergie pour estimer les échanges de chaleur et le rendement d’un système.','I use flow rate, pressure and velocity to characterise a flow. I draw up energy balances to estimate heat transfer and system efficiency.'),
      tools:[t('Aérodynamique','Aerodynamics'),t('Hydraulique','Hydraulics'),t('Thermodynamique','Thermodynamics'),t('Transferts thermiques','Heat transfer')]
    },
    {
      icon:'flowLines', title:t('Simulation CFD','CFD simulation'),
      text:t('Je construis un maillage, je choisis les conditions aux limites et je vérifie la convergence du calcul. J’interprète ensuite les champs de vitesse et de pression.','I build a mesh, set the boundary conditions and check that the solution converges. I then interpret the velocity and pressure fields.'),
      tools:['ANSYS Fluent','ICEM CFD','ParaView','STAR-CCM+']
    },
    {
      icon:'code', title:t('Calcul scientifique','Scientific computing'),
      text:t('Je programme des méthodes numériques, je traite des séries de mesures et je trace des courbes pour comparer les résultats d’un modèle aux données expérimentales.','I implement numerical methods, process measurements and plot the results to compare model predictions with experimental data.'),
      tools:['Python','C/C++','MATLAB','Fortran','SQL','Excel']
    }
  ];
  const soft=[
    ['team',t('Travail en équipe','Teamwork'),t('Coordonner le service en salle au Paradis du Fruit.','Coordinating the front-of-house team at Le Paradis du Fruit.')],
    ['plan',t('Organisation','Planning'),t('Planifier les tournées de huit livreurs chez Hublo.','Planning routes for eight drivers at Hublo.')],
    ['speak',t('Communication','Communication'),t('Expliquer les consignes de sécurité lors d’événements étudiants.','Explaining safety procedures at student events.')],
    ['adapt',t('Adaptabilité','Adaptability'),t('Répartir les tâches en fonction de l’affluence au restaurant.','Reassigning tasks as the restaurant gets busier.')],
    ['inspect',t('Esprit critique','Critical thinking'),t('Confronter mes calculs aux données de vol du drone.','Checking my calculations against flight data from my drone.')]
  ];
  return `<section class="section skills" id="competences" aria-labelledby="skills-title">
    <div class="wrap">
      ${tag(t('ENSEEIHT · MF2E · Mécanique des fluides, énergétique et environnement','ENSEEIHT · MF2E · Fluid mechanics, energy and environment'))}
      <div class="heading-row">
        <h2 id="skills-title">${t('Compétences techniques','Technical skills')}${dot}</h2>
        <button class="text-btn" data-open="education">${icon('cap')} ${t('Formation et langues','Education and languages')}${icon('plus')}</button>
      </div>
      <div class="skill-groups">${groups.map(group=>`<article class="skill">
        <h3>${icon(group.icon)}${group.title}</h3>
        <p>${group.text}</p>
        <ul>${group.tools.map(tool=>`<li>${tool}</li>`).join('')}</ul>
      </article>`).join('')}</div>
      <div class="soft">
        <h2 lang="en">Soft skills${dot}</h2>
        <ul>${soft.map(([symbol,title,detail])=>`<li>${icon(symbol)}<div><h3>${title}</h3><p>${detail}</p></div></li>`).join('')}</ul>
      </div>
    </div>
  </section>`;
}
function engineering(){
  const projects=[
    ['drone','motor',t('Propulsion  /  Prototype','Propulsion  /  Prototype'),t('Conception d’un drone','Designing a drone'),t('Mon drone est propulsé par une seule hélice à l’avant. Comment son souffle modifie-t-il l’écoulement autour du fuselage ?','My drone has a single propeller at the front. How does its slipstream affect the airflow around the fuselage?')],
    ['wing','wing',t('Aérodynamique  /  Simulation','Aerodynamics  /  Simulation'),t('Écoulement autour d’un profil d’aile','Airflow around an aerofoil'),t('Du maillage dans ICEM CFD au calcul dans ANSYS Fluent, comment représenter l’air au voisinage d’une aile ?','From meshing in ICEM CFD to solving in ANSYS Fluent, how do you model the air close to a wing?')]
  ];
  return `<section class="section studies" id="ingenierie" aria-labelledby="engineering">
    <div class="wrap">
      <div class="heading-row">
        <h2 id="engineering">${t('Projets d’ingénierie','Engineering projects')}${dot}</h2>
      </div>
      <div class="projects">${projects.map(([id,img,label,title,desc])=>`
        <article class="project">
          <button class="project-main" data-open="${id}">
            ${art(img)}
            <span class="proj-label">${label}</span>
            <span class="project-line"><span class="project-name">${title}</span><span class="round">${icon('plus')}</span></span>
          </button>
          <p>${desc}</p>
        </article>`).join('')}
      </div>
    </div>
  </section>`;
}
function routes(){return [
  {id:'SG',country:t('Singapour','Singapore'),speciality:t('Propulsion électrique','Electric propulsion'),name:'James Wang',source:'NTU Singapore',href:'https://www.ntu.edu.sg/innovates/news-events/news/detail/the-inventor-behind-singapore%27s-first-home-grown-evtol',
    story:t('À la NTU, James Wang et son équipe ont fait passer un avion électrique du vol stationnaire au vol de croisière. Ce qui m’intéresse, c’est le moment où les ailes prennent le relais des rotors.','At NTU, James Wang and his team took an electric aircraft from hover to forward flight. I’m interested in the moment when its wings start to take over from its rotors.'),
    aim:t('J’aimerais rejoindre une équipe d’essais en vol et comparer la poussée et la puissance consommée pendant cette transition.','I’d like to join a flight test team and compare thrust and power consumption during that transition.')},
  {id:'JP',country:t('Japon','Japan'),speciality:t('Propulsion spatiale','Space propulsion'),name:'Akihide Kurosu',source:'JAXA Today, p. 6',href:'https://global.jaxa.jp/activity/pr/jaxas/pdf/jaxatoday010_A4.pdf#page=8',
    story:t('J’ai contacté <strong>ispace</strong> au Japon et passé un entretien pour un stage en propulsion. L’équipe m’a demandé de reprendre contact en mars.','I contacted <strong>ispace</strong> in Japan and interviewed for a propulsion internship. The team asked me to get back in touch in March.'),
    aim:t('Ce qui m’attire dans la propulsion spatiale, c’est le lien entre thermique et mécanique des fluides. Les travaux d’Akihide Kurosu sur le moteur LE-9 en sont un exemple. L’hydrogène refroidit la chambre de combustion avant d’entraîner une turbopompe.','Space propulsion brings together heat transfer and fluid mechanics. In Akihide Kurosu’s work on the LE-9 engine, hydrogen cools the combustion chamber before driving a turbopump.')},
  {id:'NO',country:t('Norvège','Norway'),speciality:t('Hydroélectricité','Hydropower'),name:'Chirag Trivedi',source:'NTNU',href:'https://www.ntnu.edu/employees/chirag.trivedi',
    story:t('Chirag Trivedi étudie les turbines Francis par l’expérience et la simulation. Son approche m’intéresse pour comprendre ce qui se passe quand une turbine s’éloigne de son point de fonctionnement optimal.','Chirag Trivedi studies Francis turbines using experiments and numerical models. I want to learn how that combination can explain turbine behaviour away from the best efficiency point.'),
    aim:t('J’aimerais comparer la puissance hydraulique disponible à la production électrique réelle d’une centrale au fil des saisons.','I’d like to compare the hydraulic power available at a plant with actual electricity generation across the seasons.')},
  {id:'IS',country:t('Islande','Iceland'),speciality:t('Récupération de chaleur','Heat recovery'),
    story:t('Je suis en contact avec <strong>Snow</strong> pour un éventuel stage en Islande. Le projet qui m’intéresse consiste à récupérer la chaleur produite par des serveurs informatiques pour chauffer une serre agricole.','I’m in touch with <strong>Snow</strong> about a potential internship in Iceland. I’m interested in using waste heat from computer servers to heat a greenhouse.'),
    aim:t('Quelle part du chauffage de la serre pourrait-on assurer en hiver ? Pour le savoir, j’aimerais comparer, heure par heure, les besoins de la serre et la chaleur disponible au fil des saisons.','How much of the greenhouse’s winter heating demand could the servers cover? I’d like to compare hourly heating needs with the heat available across the seasons.')}
];}
function mobility(){
  const places=routes();
  return `<section id="international" class="section mobility" aria-labelledby="intl-title">
    <div class="wrap map-section">
      <div class="world">
        <canvas id="earth" width="1100" height="1050" aria-hidden="true"></canvas>
      </div>
      <div class="destinations">
        ${tag(t('Césure 2027 – 2028','Gap year 2027 – 2028'))}
        <h2 id="intl-title">${t('Mobilité internationale','International plans')}${dot}</h2>
        <p class="intro-para">${t('Je prépare ma césure à l’étranger pour octobre 2027. Mes premières démarches m’ont mené au Japon et en Islande. J’explore aussi deux pistes à Singapour et en Norvège.', 'I’m planning to work abroad from October 2027. I’ve been in touch with teams in Japan and Iceland, and I’m also exploring opportunities in Singapore and Norway.')}</p>
        <div id="itineraries">
          ${places.map((p,i)=>`<div class="route">
            <h3><button type="button" class="route-key" data-dest="${i}" aria-expanded="${destination===i}" aria-controls="route-${p.id}">
              <span>${p.country}</span><small>${p.speciality}</small><b class="fold-icon">${icon(destination===i?'minus':'plus')}</b>
            </button></h3>
            <div class="route-text" id="route-${p.id}" ${destination===i?'':'hidden'}>
              <p>${p.story}</p>
              <p>${p.aim}</p>
              ${p.href?`<a class="source" href="${p.href}" rel="noopener noreferrer" target="_blank">${icon('book')} ${p.name} · ${p.source}</a>`:''}
            </div></div>`).join('')}
        </div>
      </div>
    </div>
  </section>`;
}
function studentLife(){
  return `<div class="wrap life">
    <section class="feature" id="engagement" aria-labelledby="civic-title">
      ${art('climate',t('Illustration de la Fresque du Climat, des étudiants relient les cartes sur une table','Illustration of students connecting cards during a Climate Fresk workshop'))}
      <div class="copy">
        ${tag(t('Développement durable et vie étudiante','Sustainability and student life'))}
        <h2 id="civic-title">${t('Engagement civique','Civic engagement')}${dot}</h2>
        <h3>${t('La Fresque du Climat · Climate Fresk','Climate Fresk')}</h3>
        <p>${t('Avec d’autres étudiants, j’ai relié les cartes de la Fresque pour retracer les effets de nos choix énergétiques sur le climat, des émissions de CO₂ à la fonte des glaciers.','Working with other students, I connected cards to trace how our energy choices affect the climate, from CO₂ emissions to melting glaciers.')}</p>
        <h3>${t('Le Procès de King-Kong','The Trial of King Kong')}</h3>
        <p>${t('Cette pièce interactive sur les violences sexistes et sexuelles m’a amené à réfléchir au consentement et à la façon dont je peux agir en tant que témoin.','This interactive play about gender-based and sexual violence made me think about consent and how I can respond as a bystander.')}</p>
        <h3>${t('Responsable de la sécurité','Student event safety coordinator')}</h3>
        <p>${t('Lors d’événements étudiants à Toulouse, j’ai coordonné les équipes sur place, de l’installation du matériel à la mise en œuvre des consignes de sécurité.','At student events in Toulouse, I coordinated the teams on site, from setting up equipment to putting safety procedures into practice.')}</p>
        <button class="text-btn more" data-open="civic">${icon('plus')}${t('Ce que j’en retiens','What I took away')}</button>
      </div>
    </section>
    <section class="feature reverse" id="sports" aria-labelledby="sports-title">
      ${art('bike',t('Illustration d’un cycliste vu du dessus','Illustration of a cyclist viewed from above'))}
      <div class="copy">
        ${tag(t('Sports et loisirs','Sports and interests'))}
        <h2 id="sports-title">${t('Hors des cours','Outside the classroom')}${dot}</h2>
        <p>${t('Au football, j’aime le jeu collectif et le fait de devoir décider vite. À vélo ou en natation, je peux prendre le temps de trouver mon rythme.', 'In football, I enjoy playing as a team and having to make quick decisions. Cycling and swimming give me time to find my own pace.')}</p>
      </div>
    </section>
  </div>`;
}
function career(){
  return `<section class="section career" id="carriere" aria-labelledby="future">
    <div class="wrap career-grid">
      <div class="career-main">
        ${tag(t('Carrière','Career'))}
        <h2 id="future">${t('Projet professionnel','Career plans')}${dot}</h2>
        <p>${t('J’aimerais travailler sur des systèmes de propulsion ou de conversion d’énergie. Ce qui me plaît, c’est de confronter un calcul à des mesures et de comprendre les écarts.', 'I want to work on propulsion or energy conversion systems. I particularly enjoy comparing a prediction with real measurements and figuring out why they differ.')}</p>
        <p>${t('Je recherche un stage d’au moins quatre mois en Île-de-France dès juin 2027, puis une expérience à l’étranger à partir d’octobre.', 'I’m looking for an internship of at least four months in the Paris region from June 2027, followed by a placement abroad starting in October.')}</p>
        <div class="actions">
          <button class="btn primary" data-open="pitch">${icon('mic')}${t('Lire mon pitch en anglais','Read my pitch')}</button>
          <button class="btn outline" data-open="cv">${icon('file')}${t('Mes CV','My CVs')}</button>
        </div>
      </div>
      <div class="timeline">
        <h3>${t('Expériences professionnelles','Work experience')}</h3>
        <div><small>${t('Juin – Sept. 2026  /  Blagnac','Jun – Sep 2026  /  Blagnac')}</small>
          <h4>Le Paradis du Fruit</h4>
          <p>${t('Responsable de salle, j’ai préparé les plannings, coordonné l’équipe pendant les services et géré les approvisionnements.', 'As a service supervisor, I prepared staff schedules, coordinated the front-of-house team during busy shifts and managed supplies.')}</p>
        </div>
        <div><small>${t('Août 2023  /  Paris','Aug 2023  /  Paris')}</small>
          <h4>Hublo</h4>
          <p>${t('J’ai encadré huit livreurs, organisé leurs tournées et préparé le matériel nécessaire aux livraisons.', 'I supervised eight delivery drivers, organised their routes and prepared the equipment they needed.')}</p>
        </div>
      </div>
    </div>
  </section>`;
}
function footer(){
  return `<footer id="contact"><div class="wrap">
    <div class="contact-grid">
      <div>${tag('Contact')}<h2>${t('Échangeons','Get in touch')}${dot}</h2></div>
      <div class="contact-details">
        <div class="mail-row"><a href="mailto:${email}">${email}</a><button type="button" data-copy="email" aria-label="${t('Copier l’adresse e-mail','Copy email address')}">${icon('copy')}</button></div>
        ${social()}<span class="status" role="status"></span>
      </div>
    </div>
    <div class="base"><span>© 2026 Meliani Bouhadjela</span><span>${t('Illustrations générées par IA','AI-generated illustrations')}</span><a href="#accueil">${t('Retour en haut','Back to top')}</a></div>
  </div></footer>`;
}

function panelHeading(label,title){
  return `<div class="panel-top">${tag(label)}<button class="dismiss" data-close aria-label="${t('Fermer','Close')}">${icon('close')}</button></div><div class="panel-inner"><h2 id="modal-title">${title}${dot}</h2>`;
}
function makeProject(key){
  const aero=key==='wing',flow=key==='flow';
  const heading=aero?t('Un profil d’aile en simulation','Simulating an aerofoil'):flow?t('Le souffle de l’hélice','The propeller slipstream'):t('La propulsion du drone','Drone propulsion');
  const label=aero?'ENSEEIHT  /  CFD':t('Drone  /  Projet en cours','Drone  /  Work in progress');
  const p1=aero?
    t('Pour étudier l’écoulement autour d’un profil d’aile, j’ai construit le domaine de calcul et généré le maillage dans ICEM CFD. Dans ANSYS Fluent, j’ai ensuite défini les conditions aux limites et préparé la résolution et le post-traitement.', 'To study the flow around an aerofoil, I built a computational domain and generated a mesh in ICEM CFD. I then set the boundary conditions in ANSYS Fluent and prepared the solver and post-processing steps.'):
    flow?t('L’unique hélice, située à l’avant du drone, accélère l’air qui longe ensuite le fuselage. Avec ANSYS Fluent, j’étudie comment ce souffle modifie la vitesse de l’air au voisinage du drone.', 'The drone’s single front-mounted propeller accelerates the air flowing along the fuselage. I use ANSYS Fluent to study how this slipstream changes the air velocity around the drone.'):
      t('Mon prototype utilise une seule hélice, montée à l’avant du fuselage. Pour la dimensionner, j’ai pris en compte la masse du drone, la poussée nécessaire en vol et l’autonomie recherchée.', 'My prototype uses a single front-mounted propeller to pull the drone through the air. I sized it around the drone’s mass, the thrust required in flight and the flight time I wanted.');
  const p2=aero?
    t('Le choix du maillage détermine les détails qu’on pourra observer. Avant d’interpréter un résultat, je veux savoir s’il reste stable quand je resserre les cellules près de la paroi.', 'Mesh spacing determines which details I can resolve. Before interpreting a result, I want to know whether it stays consistent when I refine the cells near the surface.'):
    flow?t('J’utilise aussi Python et C++ pour traiter les données de vol. La prochaine étape est de déterminer quelles mesures permettront de confronter la simulation au comportement du prototype.', 'I also use Python and C++ to process flight data. My next step is to identify which measurements can test how closely the model represents the prototype.'):
      t('Après avoir traité les données de vol avec Python et C++, j’étudie maintenant avec ANSYS Fluent l’effet du souffle de l’hélice sur l’écoulement autour du fuselage.', 'After processing flight data in Python and C++, I’m now using ANSYS Fluent to study how the propeller slipstream affects flow around the fuselage.');
  const lab=aero?`<div class="lab">
      <h3>${t('Tester la densité du maillage','Explore mesh density')}</h3>
      <svg id="mesh" viewBox="0 0 530 200" role="img" aria-label="${t('Exemple de maillage en O autour d’un profil','Illustrative O-grid around an aerofoil')}"></svg>
      <label for="density">${t('Cellules sur le contour','Cells around the profile')} <output id="density-value" for="density">48</output></label>
      <input id="density" type="range" min="24" max="120" step="8" value="48">
      <small>${t('Schéma interactif pour illustrer le principe. Le maillage du projet n’est pas reproduit ici.', 'An interactive diagram to explain the principle. The original project mesh is not shown.')}</small></div>`:
    flow?`<div class="study-figure"><img src="assets/drone-tractif.webp" width="1448" height="1086" alt="${t('Lignes de courant autour du drone à hélice avant unique','Streamlines around the drone with a single front-mounted propeller')}"><small>${t('Illustration artistique du phénomène. L’étude numérique est en cours.', 'Artist’s impression of the flow. The numerical study is ongoing.')}</small></div>`:
    `<div class="lab">
      <h3>${t('Quelle poussée en vol de croisière ?','How much thrust is needed in cruise?')}</h3>
      <label for="speed">${t('Vitesse dans l’air','Airspeed')} <output id="speed-value" for="speed"></output></label>
      <input id="speed" type="range" min="10" max="30" step="1" value="20">
      <div class="reading"><div><small>${t('Poussée requise','Required thrust')}</small><output for="speed" id="thrust"></output></div><div><small>${t('Puissance utile','Useful power')}</small><output for="speed" id="power"></output></div></div>
      <small>${t('En vol horizontal à vitesse constante, la poussée compense la traînée. La puissance utile est le produit de la poussée par la vitesse.', 'In steady, level flight, thrust balances drag. Useful propulsive power equals thrust times airspeed.')}</small>
      <small class="assumptions">${t('Exemple théorique avec une surface de traînée constante de 0,010 m² et une masse volumique de l’air de 1,225 kg/m³. Ces valeurs sont fictives.', 'Illustrative model with an assumed constant drag area of 0.010 m² and an air density of 1.225 kg/m³. These are example values.')}</small></div>`;
  return panelHeading(label,heading)+`<p>${p1}</p><p>${p2}</p>${lab}
    <button class="text-btn more" data-switch="${aero?'drone':flow?'drone':'flow'}">${icon(aero||flow?'rotor':'wind')}${aero||flow?t('Voir le dimensionnement du drone','Explore drone sizing'):t('Découvrir l’étude CFD du drone','Explore the drone CFD study')}</button></div>`;
}
function school(){
  return panelHeading(t('Ingénierie','Engineering'),t('Formation et langues','Education and languages'))+`
    <div class="history">
      <small>${t('Depuis 2025  /  Toulouse','Since 2025  /  Toulouse')}</small>
      <h3>Toulouse INP – ENSEEIHT</h3>
      <p>${t('Je suis en deuxième année du cycle ingénieur en Mécanique des fluides, énergétique et environnement (MF2E), avec une spécialisation en énergétique. J’étudie notamment la thermodynamique, l’hydraulique et le calcul scientifique.', 'I’m in my second year of the Engineering degree in Fluid Mechanics, Energy and Environment (MF2E), specialising in energy. My courses include thermodynamics, hydraulics and scientific computing.')}</p>
      <small>2023 – 2025  /  Paris</small>
      <h3>Lycée Chaptal</h3>
      <p>${t('Deux années de classes préparatoires en PCSI puis PC, centrées sur les mathématiques, la physique et la chimie.', 'A two-year preparatory programme in mathematics, physics and chemistry for the French engineering school entrance examinations (PCSI/PC).')}</p>
    </div>
    <dl class="facts">
      <dt>${t('Langues','Languages')}</dt><dd>${t('Français (langue maternelle), anglais (B2), arabe (B2), espagnol (B1)','French (native), English (B2), Arabic (B2), Spanish (B1)')}</dd>
    </dl>
    <button class="text-btn more" data-switch="cv">${icon('file')}${t('Consulter mes CV','View my CVs')}</button></div>`;
}
function resume(){
  return panelHeading(t('Projet professionnel','Career plans'),t('Mon CV','My CV'))+`
    <p>${t('Mon parcours à l’ENSEEIHT, mes projets en mécanique des fluides et mes expériences de terrain, sur une page.', 'My education at ENSEEIHT, fluid mechanics projects and work experience on one page.')}</p>
    <div class="files">${['FR','EN'].map(l=>`<a href="${cvURL(l)}" target="_blank" rel="noopener" class="file-link"><span class="doc">${icon('file')}</span>
      <b lang="${l.toLowerCase()}">${l==='FR'?'CV en français':'English CV'}</b><small>PDF · 1 page</small></a>`).join('')}</div>
    <a class="text-btn more" href="${linkedin}" target="_blank" rel="noopener noreferrer">${icon('linkedin')}${t('Voir mon profil LinkedIn','Visit my LinkedIn profile')}</a></div>`;
}
function civic(){
  return panelHeading(t('Engagement civique','Civic engagement'),t('Ce que j’en retiens','What I took away'))+`
    <div class="history">
      <h3>${t('Quelle énergie peut-on éviter de perdre ?','How much wasted energy could we recover?')}</h3>
      <p>${t('Depuis la Fresque du Climat, je me pose cette question quand j’étudie un système énergétique. C’est ce qui m’intéresse dans la piste islandaise avec Snow. Une partie de la chaleur rejetée par les serveurs pourrait répondre à un besoin de chauffage à proximité.','Since Climate Fresk, I’ve been asking myself this question when studying energy systems. It’s what draws me to the opportunity with Snow in Iceland. Some of the heat released by the servers could meet a nearby heating need.')}</p>
      <h3>${t('Comment réagir comme témoin ?','How can I respond as a bystander?')}</h3>
      <p>${t('Le Procès de King-Kong m’a fait réfléchir aux premiers gestes que je peux faire si une personne semble en difficulté. Je peux aller lui parler, écouter ce qu’elle souhaite et l’aider à trouver du soutien.','The Trial of King Kong made me think about the first steps I could take if someone seemed uncomfortable. I could check in with them, listen to what they want and help them find support.')}</p>
      <h3>${t('Qui fait quoi sur place ?','Who does what on site?')}</h3>
      <p>${t('Comme responsable de la sécurité, j’ai appris à clarifier les rôles avant l’arrivée du public. Pour moi, chaque membre de l’équipe doit savoir qui prévenir et à qui passer le relais en cas de problème.','Coordinating safety taught me to clarify roles before guests arrive. I want everyone on the team to know who to alert and who can take over if something goes wrong.')}</p>
    </div>
    <div class="refs"><small>${t('Pour aller plus loin','Further reading')}</small>
      <a href="https://fresqueduclimat.org/" target="_blank" rel="noopener noreferrer">${t('La Fresque du Climat','Climate Fresk')}</a>
      <a href="https://welcomedesk.univ-toulouse.fr/evenements/proces-king-kong-theatre-interactif-sur-vss" target="_blank" rel="noopener noreferrer">${t('Le Procès de King-Kong · Université de Toulouse','The Trial of King Kong · Université de Toulouse')}</a>
    </div></div>`;
}
function pitchView(){
  return panelHeading(t('Pitch en anglais  /  2 à 3 min','English pitch  /  2–3 min'),'My engineering story')+`
    <div class="pitch-controls">
      <button class="btn primary" id="prompt">${icon('play')}${t('Prompteur','Teleprompter')}</button>
      <a class="btn outline" href="${pitchFile}" target="_blank" rel="noopener">${icon('file')}PDF</a>
      <button class="copy-pitch" data-copy="pitch" aria-label="${t('Copier le texte','Copy script')}">${icon('copy')}</button>
      <span class="status" role="status"></span>
    </div>
    <div lang="en" class="speech">${pitch.map(p=>`<p>${p}</p>`).join('')}</div>
    <div class="reading-tools">
      <button id="speech-play" class="btn primary" type="button"></button>
      <label>${t('Durée','Duration')} <select id="duration" aria-label="${t('Durée de lecture','Reading time')}"><option value="120">2 min</option><option value="150" selected>2 min 30</option><option value="180">3 min</option></select></label>
      <output id="elapsed">0:00</output>
      <button class="no-reader" type="button">${t('Quitter le prompteur','Exit prompter')}</button>
    </div>
    <div class="refs"><small>${t('Profils étudiés','Career profiles')}</small>${routes().filter(o=>o.name).map(o=>`<a href="${o.href}" target="_blank" rel="noopener noreferrer">${o.name} · ${o.source}</a>`).join('')}</div>
    </div>`;
}
function updateThrust(){
  const speed=document.getElementById('speed');
  const v=Number(speed.value),rho=1.225,dragArea=.010;
  const thrust=.5*rho*dragArea*v*v;
  const fmt=(n,digits)=>n.toLocaleString(lang,{minimumFractionDigits:digits,maximumFractionDigits:digits});
  document.getElementById('speed-value').textContent=v+' m/s';
  speed.setAttribute('aria-valuetext',v+' m/s');
  document.getElementById('thrust').textContent=fmt(thrust,2)+' N';
  document.getElementById('power').textContent=fmt(thrust*v,1)+' W';
}
function meshGrid(){
  const n=Number(document.getElementById('density').value);
  document.getElementById('density-value').textContent=n;
  const rings=12;
  function pt(i,j){
    const a=2*Math.PI*i/n, x=(1-Math.cos(a))/2;
    const yt=0.6*(.2969*Math.sqrt(x)-.1260*x-.3516*x*x+.2843*x*x*x-.1036*x*x*x*x);
    const f=Math.pow(j/rings,1.9);
    const cx=265+294*(x-.5)*(1-f)-f*252*Math.cos(a);
    const cy=100-Math.sign(Math.sin(a))*294*yt*(1-f)-f*96*Math.sin(a);
    return cx.toFixed(2)+' '+cy.toFixed(2);
  }
  let paths='';
  for(let i=0;i<n;++i)paths+='M'+pt(i,0)+'L'+pt(i,rings);
  for(let j=1;j<=rings;++j)paths+='M'+Array.from({length:n},(_,i)=>pt(i,j)).join('L')+'Z';
  document.getElementById('mesh').innerHTML=`<path d="${paths}" stroke="#386af4" fill="none" stroke-width=".76" opacity=".69"/><path d="M${Array.from({length:n},(_,i)=>pt(i,0)).join('L')}Z" fill="#121d35"/>`;
}

let promptFrame=0;
function setupPrompt(){
  const speech=panel.querySelector('.speech');
  const scrolling=panel.querySelector('#speech-play');
  const time=panel.querySelector('#elapsed');
  const duration=panel.querySelector('#duration');
  let done=0,previous=0,running=false;
  const sync=()=>{
    const sec=Math.floor(done*Number(duration.value));
    time.value=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');
    speech.scrollTop=done*(speech.scrollHeight-speech.clientHeight);
  };
  function renderPlay(){
    scrolling.innerHTML=running?icon('pause')+'Pause':icon('play')+(done>=1?t('Rejouer','Replay'):t('Lecture','Play'));
  }
  function frame(now){
    if(previous)done=Math.min(1,done+(now-previous)/(+duration.value*1000));
    previous=now;
    sync();
    if(done<1 && running)promptFrame=requestAnimationFrame(frame);
    else{running=false;renderPlay();}
  }
  function toggle(){
    cancelAnimationFrame(promptFrame);
    running=!running;
    if(running){
      if(done>=1)done=0;
      previous=0;
      promptFrame=requestAnimationFrame(frame);
    }
    renderPlay();
  }
  duration.onchange=sync;
  panel.querySelector('#prompt').onclick=()=>{
    panel.classList.add('reader');
    panel.scrollTop=0;done=0;sync();renderPlay();scrolling.focus({preventScroll:true});
  };
  scrolling.onclick=toggle;
  speech.onscroll=()=>{
    if(!running && panel.classList.contains('reader') && speech.scrollHeight>speech.clientHeight){
      const frac=speech.scrollTop/(speech.scrollHeight-speech.clientHeight);
      if(Math.abs(frac-done)>.002){done=Math.min(1,Math.max(0,frac));sync();renderPlay();}
    }
  };
  speech.onwheel=speech.ontouchstart=()=>{if(running)toggle();};
  panel.querySelector('.no-reader').onclick=()=>{
    if(running)toggle();
    panel.classList.remove('reader');
    speech.scrollTop=0;panel.scrollTop=0;panel.querySelector('#prompt').focus();
  };
}
const views={cv:resume,education:school,civic,drone:()=>makeProject('drone'),flow:()=>makeProject('flow'),wing:()=>makeProject('wing'),pitch:pitchView};
function openPanel(key){
  if(!views[key])return;
  cancelAnimationFrame(promptFrame);
  panel.className='panel '+key+'-view';panel.innerHTML=views[key]();
  if(!panel.open){panel.showModal();document.documentElement.classList.add('has-modal');}
  panel.scrollTop=0;
  panel.querySelector('.dismiss').focus({preventScroll:true});
  if(key==='drone'){document.getElementById('speed').oninput=updateThrust;updateThrust();}
  if(key==='wing'){document.getElementById('density').oninput=meshGrid;meshGrid();}
  if(key==='pitch')setupPrompt();
}
panel.addEventListener('close',()=>{
  cancelAnimationFrame(promptFrame);
  document.documentElement.classList.remove('has-modal');
  panel.innerHTML='';panel.className='';
});
panel.addEventListener('click',e=>{
  if(e.target.closest('[data-close]'))panel.close();
  if(e.target===panel){
    const r=panel.getBoundingClientRect();
    if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)panel.close();
  }
  const link=e.target.closest('[data-switch]');
  if(link)openPanel(link.dataset.switch);
});
function setRoute(next){
  const closing=destination===next;
  destination=closing?-1:next;
  site.querySelectorAll('.route-key').forEach((el,i)=>{
    const on=i===destination;
    document.getElementById(el.getAttribute('aria-controls')).hidden=!on;
    el.setAttribute('aria-expanded',on);
    el.querySelector('.fold-icon').innerHTML=icon(on?'minus':'plus');
  });
  if(globe)globe.select(destination);
  if(!closing){
    const line=site.querySelectorAll('.route-key')[next];
    if(line.getBoundingClientRect().top<document.getElementById('topbar').offsetHeight)
      line.scrollIntoView({block:'start',behavior:reduced.matches?'instant':'smooth'});
  }
}
async function copyText(button){
  const isEmail=button.dataset.copy==='email';
  const content=isEmail?email:pitch.join('\n\n');
  const message=(isEmail?site:panel).querySelector('.status');
  let ok=false;
  try {await navigator.clipboard.writeText(content);ok=true;}
  catch{
    const box=document.createElement('textarea');
    box.value=content;box.style.cssText='position:fixed;left:0;top:0;width:1px;height:1px;opacity:0;';
    (isEmail?site:panel).append(box);box.select();
    try {ok=document.execCommand('copy');}catch{}
    box.remove();button.focus({preventScroll:true});
  }
  if(ok){button.innerHTML=icon('check');message.textContent=t('Copié','Copied');}
  else{
    const sel=getSelection(),range=document.createRange();
    range.selectNodeContents(isEmail?site.querySelector('.mail-row a'):panel.querySelector('.speech'));
    sel.removeAllRanges();sel.addRange(range);
    message.textContent=t('Texte sélectionné, utilisez Ctrl/Cmd+C','Text selected, use Ctrl/Cmd+C');
  }
  setTimeout(()=>{if(button.isConnected){message.textContent='';button.innerHTML=icon('copy');}},2300);
}
function setMenu(open){
  const header=document.getElementById('topbar');
  header.classList.toggle('open',open);
  const control=document.getElementById('hamburger');
  control.innerHTML=icon(open?'close':'menu');control.setAttribute('aria-expanded',open);
}
let current='',links,sections,scheduled=false,globe;
function highlight(){
  scheduled=false;
  let active='accueil';
  const y=Math.min(window.innerHeight*.32,240);
  for(const s of sections)if(s.getBoundingClientRect().top<=y)active=s.id;
  if(window.innerHeight+window.scrollY>=document.documentElement.scrollHeight-4)active='contact';
  if(active===current)return;
  current=active;
  links.forEach(l=>{
    if(l.dataset.section===active)l.setAttribute('aria-current','location');
    else l.removeAttribute('aria-current');
  });
}
function schedule(){
  if(!scheduled){scheduled=true;requestAnimationFrame(highlight);}
}
function render(){
  globe?.dispose();
  document.documentElement.lang=lang;
  document.title='Meliani Bouhadjela — '+t('Mécanique des fluides et énergétique','Fluid mechanics and energy');
  site.innerHTML=header()+'<main>'+hero()+skills()+engineering()+mobility()+studentLife()+career()+'</main>'+footer();
  links=Array.from(site.querySelectorAll('[data-section]'));
  sections=Array.from(site.querySelectorAll('main section,footer'));current='';
  globe=createGlobe(document.getElementById('earth'),lang,destination,reduced);
  schedule();
}
function changeLanguage(next){
  if(next===lang)return;
  const anchor=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.32).pop()||sections[0];
  const pos=anchor.getBoundingClientRect().top;
  const target=anchor.id;
  lang=next;
  const url=new URL(location.href);
  if(lang==='en')url.searchParams.set('lang',lang);else url.searchParams.delete('lang');
  history.replaceState(null,'',url);
  render();
  window.scrollBy({top:document.getElementById(target).getBoundingClientRect().top-pos,behavior:'instant'});
  site.querySelector('[data-lang="'+lang+'"]').focus({preventScroll:true});
}
document.addEventListener('click',event=>{
  const el=event.target.closest('button,a');
  const navOpen=document.getElementById('topbar').classList.contains('open');
  if(el?.id==='hamburger'){setMenu(!navOpen);return;}
  if(navOpen)setMenu(false);
  if(!el)return;
  if(el.dataset.lang)changeLanguage(el.dataset.lang);
  if(el.dataset.open)openPanel(el.dataset.open);
  if(el.hasAttribute('data-dest'))setRoute(+el.dataset.dest);
  if(el.dataset.copy)copyText(el);
});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&document.getElementById('topbar').classList.contains('open')){
    setMenu(false);document.getElementById('hamburger').focus();
  }
});
window.addEventListener('scroll',schedule,{passive:true});
window.addEventListener('resize',schedule,{passive:true});
render();
if(location.hash){
  const anchor=sections.find(el=>'#'+el.id===location.hash);
  if(anchor)requestAnimationFrame(()=>anchor.scrollIntoView({behavior:'instant'}));
}
