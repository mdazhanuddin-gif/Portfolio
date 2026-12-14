module.exports = h => ({
  id: 'studio', theme: 'case-acacia', title: 'Mix3D Studio & Streamer',
  label: 'SimPencil · Desktop authoring',
  lead: 'A no-code desktop app for authoring 3D training simulations, and the separate player where learners completed them.',
  next: { id: 'ecosystem', title: 'Mix3D Ecosystem' },
  hero: { tone: ['#1c0a26', '#c1438f'], tag: 'Product design · Desktop authoring', screens: [
    { src: 'studio-dashboard.webp', alt: 'Studio dashboard with recent projects' },
    { src: 'studio-scene.webp', alt: 'Studio scene editor with a 3D car model' },
    { src: 'streamer-choice.webp', alt: 'A choice interaction in Streamer' } ] },
  glance: ["Subject experts, not 3D artists, had to build reactive simulations that behave the same in a separate player.","Product designer for the desktop authoring and playback apps.","One spine for every module, and interactions described as Doer, Action, Tool, Object and Reaction.","A 100% completion rate in Streamer after I simplified its training workflow."],
  facts: [['Role', 'Product designer'], ['Company', 'SimPencil'], ['Platform', 'Desktop authoring · desktop and VR playback'], ['Status', 'Live']],
  sections: [
    { h: 'Overview', html: `<p>Mix3D Studio let instructors and content owners build an interactive 3D simulation without writing code. Streamer was the separate runtime that played the finished simulation back to learners, on desktop and VR headsets.</p>
<p>I designed both apps and the design system they shared, so that non-technical people could create a simulation in one and experience it, exactly as authored, in the other.</p>` },
    { h: 'The question', html: `<p class="question">How do you make 3D authoring approachable, and keep what was authored identical in a separate player?</p>
<p>The people building simulations were subject experts, not 3D artists or programmers. Simulations are also reactive: an object responds when it is touched, a state changes, the sequence moves on. That logic had to be easy to set up in Studio and then behave the same way in Streamer.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'One authoring spine', h: 'Give every module the same spine, and start from purpose', html: h.why(
      'A blank 3D canvas asks a first-time author to make every decision at once.',
      'A free-form scene editor for power users, or a fixed structure that guides newcomers without limiting experts.',
      'One spine in every module: object library, 3D canvas, inspector and a frame sequence. Before building, the Scene Sketcher asks what each module is for: teaching, demonstrating, onboarding or process flows.') +
      h.fig('studio-scene.webp', 'Studio scene canvas with an object library on the left, a 3D car model in the centre, an inspector on the right and a frame sequence along the bottom', 'The authoring spine: library, canvas, inspector and frames') +
      h.pair(h.fig('studio-sketcher.webp', 'Scene Sketcher listing modules, with a purpose such as Teach or Demonstrate chosen for each', 'Scene Sketcher: a purpose for each module'),
             h.fig('studio-dashboard.webp', 'Studio dashboard with recent projects and releases', 'Studio dashboard')) },
    { kicker: 'Decision 02', decision: true, nav: 'Logic without code', h: 'Describe interactions as who does what to which object', html: h.why(
      'Interaction logic is usually written as conditions, which subject experts don’t write.',
      'A scripting panel, a node graph, or a sentence-like model built from familiar parts.',
      'A visual model built from Doer, Action, Tool, Object and Reaction. Authors add triggers and actions in a structure builder, and ready-made templates such as a rotating 3D choice carousel cover common patterns.') +
      h.pair(h.fig('studio-logic.webp', 'Structure tab with a module list, scene cards and a trigger builder', 'Triggers and actions in the structure tab'),
             h.fig('studio-carousel.webp', 'Interaction template with a rotating 3D choice carousel being configured', 'Interaction template: rotating choice carousel')) },
    { kicker: 'Decision 03', decision: true, nav: 'A separate player', h: 'Keep the player separate, and the design system shared', html: h.why(
      'Learners needed a focused place to complete a simulation, without any of the authoring tools around it.',
      'Playing simulations back inside Studio, or a dedicated runtime that has to match Studio exactly.',
      'A dedicated runtime on the same design system. A brand kit carried an organisation’s colours, fonts and logo into both apps, and an experience summary let authors review every module before publishing.') +
      h.pair(h.fig('studio-brandkit.webp', 'Brand kit panel with colour swatches, font choices and a logo upload', 'Brand kit shared across both apps'),
             h.fig('studio-publish.webp', 'Experience summary listing modules and scenes before publishing', 'Experience summary before publishing')) +
      h.fig('streamer.webp', 'Streamer playing an interactive hydraulic pump simulation with an objective, tools and progress', 'Streamer: the same simulation, played back for the learner') +
      h.pair(h.fig('streamer-start.webp', 'Streamer start screen with module progress and a list of modules', 'Starting a trial'),
             h.fig('streamer-choice.webp', 'Streamer question with a 3D scene and choice cards', 'A choice interaction at runtime')) },
    { h: 'From editor to player', nav: 'Workflow', html: h.story([
      ['Sketch', 'Choose a purpose for each module.'],
      ['Build', 'Place objects on the canvas and sequence the frames.'],
      ['Wire', 'Set what reacts to what, without code.'],
      ['Play', 'Publish to Streamer, where the learner completes it.'],
    ], 'four') },
    { h: 'Outcome', html: h.results([['100%', 'completion rate in Streamer after I simplified its training workflow']]) +
      `<p>Studio and Streamer are the platform’s desktop authoring and playback apps. Their action–reaction idea also carried into the browser-based <a href="?view=mix3d">Mix3D.ai</a> flow as ARC cards.</p>` },
  ],
});
