module.exports = h => ({
  id: 'mix3d', theme: 'case-acacia', title: 'Mix3D.ai',
  label: 'SimPencil · Browser authoring',
  lead: 'Creating and publishing an interactive 3D training simulation in the browser, without code and without the desktop Studio.',
  next: { id: 'metromax', title: 'Metro LMD Ops Assist' },
  hero: { tone: ['#0a1533', '#2f5bff'], tag: 'Product design · Browser authoring', screens: [
    { src: 'm-hitl.webp', alt: 'Render and Publish progress for the 3D objects' },
    { src: 'm-vision.webp', alt: 'Director’s Vision step with a 3D room preview and question chat' },
    { src: 'm-arc-card.webp', alt: 'A finished ARC card in plain English' } ] },
  glance: ["Trainers and subject experts know the content, but they can’t script 3D interactions.","Sole product designer, working directly with the Managing Director.","A five-step browser flow where every interaction is written as Action, Reaction and Consequence, in plain English.","Live. A plain-English vision becomes a published 3D simulation in five steps, with no code."],
  facts: [['Role', 'Sole product designer'], ['Company', 'SimPencil'], ['Platform', 'Web authoring · desktop and VR playback'], ['Status', 'Live']],
  sections: [
    { h: 'Overview', html: `<p>Mix3D.ai lets a training team build a 3D simulation in the browser. The creator, called the Director, describes what learners should experience; an AI Assistant Director proposes a structure; the Director refines each Room, wires up how learners move through it, and publishes to desktop and VR headsets. Behind the scenes, SimPencil’s project managers and 3D artists produce the objects the simulation needs.</p>
<p>It is the browser successor to <a href="?view=studio">Mix3D Studio</a>, the Unity-based desktop app. As SimPencil’s sole product designer I designed the five-step authoring flow, the ARC cards for interactions, the logic step, publishing, and the Projects and Artist panels that handle production. I also built working HTML frontends with Claude Code for the developers to connect to the backend.</p>` +
      h.fig('m-dashboard.webp', 'Creator dashboard asking What simulation are we building today?, with a Create New Simulation button and lists of published and in-progress simulations', 'The creator dashboard: every simulation starts here') },
    { h: 'The question', html: `<p class="question">How might someone create and publish an interactive 3D simulation in a browser, without code and without opening the desktop Studio?</p>
<p>The people with the knowledge, trainers and subject experts, are rarely the people who can script 3D interactions. The browser version had to let them say what a learner does, what happens in response and what that means for the learner, in terms they already use.</p>` },
    { h: 'Every Room, shaped by the Director', nav: 'Room by room', html: `<p>Step 3, Production, is where the plan becomes the experience. Each Room opens on its own canvas, and the Director decides exactly what a learner sees, hears and handles when they walk in.</p>
<ul class="rs-points"><li><strong>Start from a layout, or a blank canvas.</strong> Pick a template such as heading and body beside a video, then change the starting layout at any time.</li>
<li><strong>Real content, placed where it will land.</strong> mix3D Ai fills each slot with a suggestion. Click any element to see it, and edit text directly in place.</li>
<li><strong>Ten kinds of element.</strong> Heading 1, 2 and 3, Body, Image, Video, Audio, Instructional Audio, 3D Objects &amp; Slices, and Data, added wherever the Room needs them.</li>
<li><strong>Settings for each element.</strong> Switch its type, see where it sits in the Room, rewrite the generation prompt, upload your own file for free with no credits, or remove it.</li>
<li><strong>Sub Rooms for more depth.</strong> A Room can hold up to four Sub Rooms, each customised the same way. Interaction Rooms use ARC cards in their place.</li></ul>
<p>Nothing is fixed by the template: every Room can be rebuilt element by element until it plays the way the Director wants the learner to experience it.</p>` +
      h.fig('m-room-element.webp', 'Production step with the Content Introduction Room open: a 3D room with a welcome heading, a body block and a video slot, and the video element selected showing its type, placement, description, an editable generation prompt, Upload my own and Remove this element', 'Click any element to see its suggestion and change its settings') +
      h.fig('m-add-element.webp', 'Add Element dialog listing Heading 1, Heading 2, Heading 3, Body, Image, Video, Audio, Instructional Audio, 3D Objects and Slices, and Data', 'Ten kinds of element to add to any Room') },
    { kicker: 'Decision 01', decision: true, nav: 'ARC cards', h: 'Write every interaction as Action, Reaction, Consequence', html: h.why(
      'An interaction has three separate questions: what the learner does, how the object responds, and what that means for the learner’s progress. Mixing them in one form made each hard to reason about.',
      'A free-form logic graph that experts could wire however they liked, or a guided card that asks the three questions in order.',
      'A guided ARC card in four steps: choose the object, write the action, set the correct and incorrect reactions, then decide the consequences. The result reads back as plain English.') +
      `<p>The object comes first. A Director picks one from the store, where its parts are already defined, or uploads an image and marks the areas themselves, then scales it against a human figure. Actions are written as a sentence: <em>User performs Turn on Handwheel using Hand</em>. Verbs are grouped by kind: camera, touch, rotational, movement, tool and connection.</p>` +
      h.fig('m-arc-action.webp', 'Sim ARC Card on the Actions step: a sentence builder reading User performs Turn on Handwheel using Hand, beside a human figure for scale', 'Actions: the learner’s move, written as a sentence') +
      h.fig('m-arc-reactions.webp', 'Sim ARC Card on the Reactions step with correct and incorrect reactions, each with a trigger, an effect on the object and a timing option', 'Reactions: what the object does for a right or wrong move') +
      h.fig('m-arc-consequences.webp', 'Sim ARC Card on the Consequences step: if correct, next step enabled, score 10 and feedback; if incorrect, stay on the same step, score 5, a 10-second timer and feedback', 'Consequences: navigation, score, timer and feedback for each outcome.') +
      h.fig('m-arc-card.webp', 'Generated ARC card in the Hazard Response Room summarising the actions, reactions and consequences in plain English, with an Add to Room button', 'The finished card, read back in plain English before it joins the Room') },
    { kicker: 'Decision 02', decision: true, nav: 'Logic, separately', h: 'Keep object behaviour apart from how learners move between Rooms', html: h.why(
      'Navigation rules, messages and calculations are about the journey, not about any one object, and putting them inside ARC cards would bury them.',
      'One editor for every rule, or a separate step for what happens when a learner moves forward or back.',
      'A separate Logic step. For each Room, the Director sets where Forward and Backward lead, then adds rules to navigate, communicate or calculate, with or without conditions. Every rule is written back in plain English and can be downloaded as a PDF.') +
      h.pair(h.fig('m-logic.webp', 'Logic step with a Room carousel, a Forward trigger set to the Survey Overview Room and Navigate, Communicate and Calculate rule cards', 'Rules attach to a Room’s Forward and Backward triggers'),
             h.fig('m-logic-readout.webp', 'View Logic dialog listing the Forward rules in plain English and noting no Backward destination yet', 'The plain-English readout of a Room’s logic')) },
    { kicker: 'Decision 03', decision: true, nav: 'Production paths', h: 'Let the Director choose how 3D objects get made', html: h.why(
      'Every interactive object needs a 3D model, and teams differ in what they have: no assets, their own CAD files, or a need for exact realism.',
      'Generating everything automatically, or offering paths that trade speed against accuracy, with the trade-off stated plainly.',
      'Three paths with their realism stated: full AI generation, Human in the loop (each object built and reviewed by a 3D artist and a quality analyst), or uploading your own models. Publishing stays locked until every object is resolved.') +
      h.fig('m-production-choice.webp', 'Choose a generation type dialog with Full AI generation, Human in the loop marked most recommended, and Upload manually, each with a realism score', 'Three ways to produce the 3D objects, with the cost shown before continuing') +
      h.fig('m-hitl.webp', 'Render and Publish page with a rendering countdown, overall rendering progress at 44 percent and completed 3D objects below', 'Human in the loop: progress driven by artists’ and QA completion marks') +
      h.fig('m-production-hitl-objects.webp', 'Grid of 3D objects from the Interaction and Assessment Rooms, each with its source room, parts marked, a Human in the loop label and generation status', 'Every object the simulation needs, traced back to the Room and ARC card it came from') },
    { h: 'The production panels', nav: 'Production panels', html: `<p>Human in the loop needs people on SimPencil’s side, so I designed two panels for them. The <strong>Projects panel</strong> gives a project manager each project’s brief, assignments, status and blockers, and a review queue to approve models or request changes. The <strong>Artist panel</strong> gives each 3D artist their assigned models, references, upload guidelines and a status for every part: assigned, in progress, pushed, accepted.</p>` +
      h.fig('m-projects-panel.webp', 'Projects panel grid with totals for active, blocked and overdue projects and a card per project showing client, stage, progress and deadline', 'Projects panel: every project’s stage, owner and deadline, with blockers called out') +
      h.pair(h.fig('m-projects-panel-brief.webp', 'Project brief tab with scope and requirements and the story cards and 3D parts each card uses', 'The brief: story cards and the 3D parts each one needs'),
             h.fig('m-projects-review.webp', 'Review stage of a project with counts of models awaiting review, approved and returned, and a queue of submitted models', 'Review: approve a model or ask for changes')) +
      h.pair(h.fig('m-artist.webp', 'Artist panel showing assigned projects, capacity, progress and quick actions to upload models and download references', 'Artist panel: assigned work and quick actions'),
             h.fig('m-artist-panel-project.webp', 'Artist view of a project with its 3D models, the parts in each model and upload guidelines for texture formats and resolution', 'An artist’s project: models, parts and upload rules')) +
      h.fig('m-artist-task.webp', 'Model dialog with a status track of Assigned, WIP, Pushed and Accepted, and the parts that make up the model', 'Each model’s status, part by part') },
    { h: 'The five steps', nav: 'Workflow', html: h.story([
      ['Director’s Vision', 'Answer a few plain-English questions; the Room preview takes shape as you go.'],
      ['AD’s Proposal', 'Pick one of three AI-proposed SimFlows, or write your own.'],
      ['Production', 'Refine each Room: layouts for content, ARC cards for interactions.'],
      ['Logic', 'Set how learners move between Rooms, in plain English.'],
      ['Final Cut & Publish', 'Prefilled product page, 3D production and publishing.'],
    ]) +
      h.pair(h.fig('m-vision.webp', 'Director’s Vision with a 3D room preview containing a learner figure and a chat of questions about audience and goals', 'Director’s Vision: the Room fills in as you answer'),
             h.fig('m-simflow.webp', 'Three SimFlow options, Lean with 5 Rooms, Standard with 10 and Thorough with 12, and a panel explaining the five kinds of Room', 'AD’s Proposal: three structures to choose from')) +
      h.pair(h.fig('m-room-template.webp', 'Layout template picker for a Display Room with a blank canvas and heading, body and video templates', 'Production: a layout to start each content Room'),
             h.fig('m-details.webp', 'Final Cut product page with simulation name, poster and trailer generation and a simulation description', 'Final Cut: the product page, prefilled where possible')) +
      h.fig('m-step5-details-devices.webp', 'Final Cut details with What you will do, Who it is for, and the devices the experience runs on, from desktop to VR headsets', 'Final Cut: choose where the simulation runs, from desktop to VR headsets') +
      `<p>AI proposes at each step, and the Director decides. Every AI action shows its credit cost before anything is spent.</p>` },
    { h: 'Outcome', html: h.results([
      ['Live', 'browser authoring alongside the desktop Studio workflow'],
      ['5 steps', 'from a plain-English vision to a published simulation, with no code'],
    ]) },
  ],
});
