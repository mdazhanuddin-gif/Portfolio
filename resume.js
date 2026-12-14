// Content and markup for the résumé page, rendered by make-cases.js with the case-study theme.
// Text follows the résumé PDF (assets/Md_Azhanuddin.pdf).
module.exports = (esc, cases) => {
  const tone = Object.fromEntries(cases.map(c => [c.id, c]));
  const chip = id => tone[id] ? `<a class="rs-chip" href="?view=${id}" style="--c:${tone[id].hero.tone[1]}">${esc(tone[id].title)}</a>` : '';

  const roles = [
    { when: 'May 2025 – Present', title: 'UI/UX Product Specialist', org: 'SimPencil', place: 'Bengaluru', current: true,
      points: [
        'Redesigned simulation creation for SimCanvas.ai, replacing a complex Unity workflow with five web-based steps. Users can define actions and reactions in plain English without writing code.',
        'Built the frontend with Claude Code and handed working HTML to developers for backend integration, helping the team deliver a working web product in 2–3 months.',
        'Worked directly with the Managing Director as sole product designer to launch Mix3D.ai. Organizations purchased simulation access for approximately 1,000 end users. Designed workflows for five roles (Consumer, Creator, Instructor, Enterprise and Super Admin) and reduced discovery-to-delivery to 3–4 clicks.',
        'Designed Mix3D Studio and Streamer so non-technical users could create and experience 3D simulations. After simplifying the training workflow, Streamer achieved a 100% completion rate.',
        'Designed Gameplay.ai to help users plan simulation stories and track production. Wrote application-level LLM prompts that turn user requirements into story and asset suggestions or generated content.',
        'Updated the existing Mix3D design system for SimCanvas. Wrote software requirements specifications (SRS), user stories and epics, ran feature walkthroughs with developers, and carried out usability, feature and end-to-end testing.',
      ],
      work: ['simcanvas', 'mix3d', 'ecosystem', 'studio', 'gameplay'] },
    { when: 'Jan 2023 – Jul 2024', title: 'UI/UX Designer', org: 'The Metromax Group', place: 'Bengaluru',
      points: [
        'Designed logistics dashboards for FleetDrive 360, Metro LMD Ops Assist and Drew’s 3PL Worldwide, helping logistics teams work consistently across client platforms.',
        'Designed mobile experiences for the KLM Loyalty App, including its rewards and loyalty program flows.',
        'Worked on gaming UI and website experiences for Scopely’s Bingo Bash and GSN Casino, contributing to increased website visits.',
      ],
      work: ['fleetdrive', 'metromax', 'scopely'] },
    { when: 'Sep 2022 – Dec 2022', title: 'UI/UX Design Intern', org: 'The Metromax Group', place: 'Bengaluru',
      points: ['Worked with senior designers on wireframes, prototypes, responsive UI and developer handoff for client and internal products.'] },
    { when: 'Feb 2021 – Apr 2021', title: 'Graphic Design Intern', org: 'EarlyVentions', place: 'Bengaluru',
      points: ['Designed social media creatives, banners and digital marketing assets for brand communication.'] },
  ];

  const skills = [
    ['Product & UX', 'Product Design, UX Design, UI Design, Interaction Design, Visual Design, Design Systems, Product Thinking, Design Strategy, Problem Framing, Information Architecture, User Flows, Wireframing, Prototyping, Responsive Design, Accessibility, User-Centered Design'],
    ['Research & delivery', 'User Research, Competitive Analysis, Usability Testing, Developer Handoff, Design Documentation, SRS, User Stories, Epics, Cross-functional Collaboration'],
  ];
  const tools = [
    ['Design & prototyping', 'Figma, Adobe XD, Framer, Adobe Photoshop, Adobe Illustrator'],
    ['Collaboration & documentation', 'FigJam, Miro, Jira, Notion'],
    ['AI-assisted development', 'Claude Code, LLM prompt design for application-level model calls'],
    ['Technical', 'HTML/CSS familiarity, APIs and LLM API calls (familiarity)'],
  ];
  const tags = (label, list) => `<div class="rs-group"><h3>${esc(label)}</h3><ul class="rs-tags">${list.split(', ').map(t => `<li>${esc(t)}</li>`).join('')}</ul></div>`;

  return `<main id="main" class="chapter rs">
<header class="rs-hero2" aria-labelledby="rs-name">
<div class="rs-scene" aria-hidden="true"><img class="rs-ridge" src="{{assets/ink-ridge.png}}" alt="" width="1536" height="337"><img class="rs-canopy" src="{{assets/ink-canopy.png}}" alt="" width="1536" height="338"></div>
<div class="rs-hero-copy">
<p class="rs-kicker"><span class="rs-live" aria-hidden="true"></span>Résumé · UI/UX Product Specialist at SimPencil</p>
<h1 id="rs-name" class="rs-statement">Product designer with <span data-exp>3 years 6 months</span> of experience in B2B and B2C products, from logistics and simulation tools to mobile apps and games.</h1>
<p class="lead">Experienced in taking products from research and early concepts through design, developer handoff and testing. Recent work includes AI-powered simulation tools, LLM prompt design and building functional frontends with Claude Code.</p>
</div>
<div class="rs-hero-reach">
<div class="rs-actions"><a class="rs-btn rs-primary" href="{{assets/Md_Azhanuddin.pdf}}" download="Md_Azhanuddin.pdf">Download PDF <span aria-hidden="true">↓</span></a><a class="rs-btn" href="mailto:mdazhanuddin@gmail.com">Email <span aria-hidden="true">↗</span></a><a class="rs-btn" href="https://www.linkedin.com/in/mdazhanuddin_31">LinkedIn <span aria-hidden="true">↗</span></a></div>
<p class="rs-contact"><a href="tel:+919540899323">+91 9540 899 323</a> · <a href="mailto:mdazhanuddin@gmail.com">mdazhanuddin@gmail.com</a></p>
</div>
<dl class="rs-hero-facts"><div><dt>Experience</dt><dd><span data-exp>3 years 6 months</span></dd></div><div><dt>Products designed</dt><dd>${cases.length} case studies</dd></div><div><dt>Based in</dt><dd>Bengaluru, India</dd></div><div><dt>Education</dt><dd>BSc. Animation and Filmmaking</dd></div></dl>
</header>
<section id="experience"><h2>Experience</h2><ol class="rs-timeline">
${roles.map(r => `<li class="rs-role${r.current ? ' rs-now' : ''}"><div class="rs-when"><span>${r.when}</span>${r.current ? '<em>Current</em>' : ''}</div><div class="rs-body"><h3>${r.title}</h3><p class="rs-org">${esc(r.org)} · ${r.place}</p><ul class="rs-points">${r.points.map(p => `<li>${p}</li>`).join('')}</ul>${r.work ? `<div class="rs-related"><span>Case studies</span>${r.work.map(chip).join('')}</div>` : ''}</div></li>`).join('\n')}
</ol></section>
<section id="skills" class="rs-cols"><div><h2>Core skills</h2>${skills.map(([l, s]) => tags(l, s)).join('')}</div><div><h2>Tools</h2>${tools.map(([l, s]) => tags(l, s)).join('')}</div></section>
<section id="education"><h2>Education</h2><div class="rs-edu"><div class="rs-when"><span>2021</span></div><div><h3>BSc. Animation and Filmmaking</h3><p class="rs-org">Picasso Animation College · Bengaluru</p></div></div></section>
<a class="text-link" href="?view=index#contents">See the selected work ↗</a>
</main><script>(()=>{/* product-design roles: Sep 2022 – Jul 2024 and May 2025 – today, completed months */
const now=new Date(),m=(y,mo)=>y*12+mo,cur=m(now.getFullYear(),now.getMonth())-m(2025,4)+(now.getDate()>=1?0:0);
const total=(m(2024,6)-m(2022,8)+1)+Math.max(0,cur),y=Math.floor(total/12),r=total%12;
const t=y+' year'+(y===1?'':'s')+(r?' '+r+' month'+(r===1?'':'s'):'');document.querySelectorAll('[data-exp]').forEach(e=>e.textContent=t)})();</script><script>(()=>{const h=document.querySelector('.rs-hero2');if(!h||matchMedia('(prefers-reduced-motion: reduce)').matches||!matchMedia('(hover: hover)').matches)return;
let x=0,y=0,tx=0,ty=0,raf=0;const step=()=>{x+=(tx-x)*.08;y+=(ty-y)*.08;h.style.setProperty('--hx',x.toFixed(4));h.style.setProperty('--hy',y.toFixed(4));raf=Math.abs(tx-x)+Math.abs(ty-y)>.001?requestAnimationFrame(step):0};
h.addEventListener('pointermove',e=>{const r=h.getBoundingClientRect();tx=(e.clientX-r.left)/r.width-.5;ty=(e.clientY-r.top)/r.height-.5;raf||(raf=requestAnimationFrame(step))});
h.addEventListener('pointerleave',()=>{tx=0;ty=0;raf||(raf=requestAnimationFrame(step))})})();</script>`;
};
