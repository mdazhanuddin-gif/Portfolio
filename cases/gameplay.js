module.exports = h => ({
  id: 'gameplay', theme: 'case-alpine', title: 'Gameplay.ai',
  label: 'SimPencil · AI planning',
  lead: 'AI-assisted planning that turns a brief into story suggestions and a production plan for a 3D simulation.',
  next: { id: 'studio', title: 'Mix3D Studio & Streamer' },
  hero: { tone: ['#031a1f', '#13b6c9'], tag: 'Product design · AI-assisted planning', screens: [
    { src: 'gameplay-prototype.png', alt: 'GamePLAY AI home with projects and credit activity' } ] },
  glance: ["Starting a simulation from nothing is slow. AI can draft quickly, but only with context, and the plan must stay editable.","Product designer and writer of the application-level prompts.","Requirement screens paired with my prompts, AI output routed into an editable production plan, and visible credit costs.","Its plan-first, cost-visible approach carried into the AI Assistant Director in Mix3D.ai."],
  facts: [['Role', 'Product designer · prompt writer'], ['Company', 'SimPencil'], ['Platform', 'Web app'], ['Status', 'Live']],
  sections: [
    { h: 'Overview', html: `<p>GamePLAY AI helped training teams plan a 3D simulation before anyone built it. A user described what they wanted, a language model suggested a story and the assets it would need, and the app tracked what production still had to make. Finished projects were pushed on to mix3D Studio for building.</p>
<p>I designed the requirements intake, the AI-assisted interactions and the production workflow, and I wrote the prompts the application sent to the model.</p>` },
    { h: 'The question', html: `<p class="question">How can AI give a training team a useful first plan, without taking the plan out of their hands?</p>
<p>Starting a simulation from nothing is slow: someone has to imagine the story, list every object and decide what gets built. A model can draft that quickly, but only if it knows enough about the goal, and only if the team can still shape what it suggests.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'Structured intake', h: 'Ask for requirements before asking the model', html: h.why(
      'An open prompt box leaves users guessing what to write, and gives the model too little context.',
      'A single free-text prompt, or input screens that collect the details a good plan depends on.',
      'Input screens that capture what the user wants to create, which I paired with the application-level prompts I wrote, so every request reaches the model with the same context.') },
    { kicker: 'Decision 02', decision: true, nav: 'Suggestions feed the plan', h: 'Treat AI output as the start of a plan', html: h.why(
      'Suggestions that sit in a chat log are easy to read and hard to act on.',
      'Showing generated content as a finished result, or routing it into a plan the user keeps editing.',
      'Routing it into the plan. Story and asset suggestions feed the production workflow, where the user organises, edits and tracks what still needs to be made.') +
      h.note('<strong>For example.</strong> A team needs a simulation that teaches a new operator to inspect a machine before use. The AI suggests a short inspection story and the objects involved, which gives the team a starting point for planning scenes and tracking the assets still to build.') },
    { kicker: 'Decision 03', decision: true, nav: 'Visible AI cost', h: 'Show what each generation costs', html: h.why(
      'Every generation used paid model calls, so users needed to know what they were spending.',
      'Hiding usage behind a monthly total, or showing credits wherever generation happens.',
      'Credits in plain sight: a balance in the header and an activity feed that itemises each scene, quest, script or full-project generation.') +
      h.fig('gameplay-prototype.png', 'GamePLAY AI home with a Start a New Simulation Story panel, counts of published projects, drafts and credits, recent projects and a credit activity feed', 'Home: start a story, see recent projects and every credit spent') },
    { h: 'From brief to production', nav: 'Workflow', html: h.story([
      ['Capture the brief', 'Structured input screens collect what the user wants to create.'],
      ['Propose a starting point', 'The model returns story and asset suggestions.'],
      ['Plan and track', 'Suggestions become a production plan, then move to mix3D Studio.'],
    ]) },
    { h: 'Outcome', html: `<p>Gameplay.ai’s ideas also shaped <a href="?view=mix3d">Mix3D.ai</a>: its flow has an AI Assistant Director that proposes a plan for the creator to accept or change, and it shows the credit cost before anything is spent.</p>` },
  ],
});
