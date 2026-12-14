module.exports = h => ({
  id: 'simcanvas', theme: 'case-bank', title: 'SimCanvas.ai',
  label: 'SimPencil · Hiring simulations',
  lead: 'Building a hiring simulation from a job description in a few guided steps, so employers judge candidates on what they can do, not on what they claim.',
  next: { id: 'gameplay', title: 'Gameplay.ai' },
  hero: { tone: ['#04201a', '#1fa36f'], tag: 'Product design · Hiring simulations', screens: [
    { src: 's-studio-capabilities.webp', alt: 'Capabilities weighted Must, Should or Could' },
    { src: 's-studio-jd.webp', alt: 'Details the studio read from a job description' },
    { src: 's-employer-candidate.webp', alt: 'Employer view of a candidate’s capability evidence' } ] },
  glance: ["Résumés and interviews show claims. Hiring teams spend heavily on screening for skills they can’t measure.","Sole product designer. I also wrote the requirements, stories and epics, and built the HTML frontends.","A studio that turns a job description into a hiring simulation in four guided steps. AI drafts it, and a named person approves the scoring.","Live. The team reached a working web product in 2–3 months from the frontends I handed over."],
  facts: [['Role', 'Sole product designer'], ['Company', 'SimPencil'], ['Platform', 'Web: employer studio, 3D candidate player, passport'], ['Status', 'Live']],
  sections: [
    { h: 'Overview', html: `<p>Most hiring still runs on claims. A résumé lists skills, and an interview tests how well someone talks about their work. Neither shows whether the person can actually do the job, so companies spend heavily on screening, interview rounds and replacing hires that didn’t work out.</p>
<p>SimCanvas.ai lets an employer test the work itself. They start from the job description they already have, and the product turns it into a short, playable simulation of the role. Candidates complete it, and the employer sees evidence for each capability the role needs, instead of a list of keywords.</p>
<p>As sole product designer, I designed the employer workflow from job description to published simulation, the candidate experience, and how evidence reaches the recruiter. I updated the Mix3D design system for SimCanvas, wrote the requirements, user stories and epics, and built working HTML frontends with Claude Code that I handed to developers for backend integration.</p>` },
    { h: 'The question', html: `<p class="question">How easy can we make it for an employer to build a simulation that shows what a candidate can actually do?</p>
<p>Simulations already exist, but building one usually takes a design team, a budget and weeks of work, which puts them out of reach for most hiring teams. The product had to make that effort feel like filling in a form. It also had to keep the employer in charge of what “good” looks like, and make every result traceable to what the candidate did.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'Start from the job description', h: 'Start from the document employers already have', html: h.why(
      'Asking employers to design a simulation from scratch would stop most of them at the first screen.',
      'A blank builder with templates, or reading the job description they already wrote and asking only about the gaps.',
      'Read the job description first. The studio shows what it found, asks only for what’s missing, and then proposes capabilities that the employer weighs as Must, Should or Could.') +
      h.pair(h.fig('s-studio-jd.webp', 'Studio step showing nine details read from a job description and three questions about what could not be found', 'Here’s what we read: 9 of 12 details found, 3 left to answer'),
             h.fig('s-studio-capabilities.webp', 'Capability step with Human, Technical and Professional columns, each capability marked Must, Should or Could with its share of the score', 'Capabilities weighted Must, Should or Could; the share of score follows')) +
      h.fig('s-studio-plan.webp', 'Plan step with three stories, the first episode open showing its mission, what the candidate will do and the capability it tests', 'The plan: stories made of episodes, each tied to one capability and approved one by one') },
    { kicker: 'Decision 02', decision: true, nav: 'AI drafts, people decide', h: 'Let AI do the drafting and the employer do the judging', html: h.why(
      'Writing scenarios and scoring rules is the slow, expensive part of any assessment. But a hiring test that no one at the employer had checked would be hard to defend.',
      'Asking employers to write everything themselves, publishing whatever the AI generated, or splitting the work between the two.',
      'Split it. AI drafts the stories, episodes and scoring, so the employer reviews instead of writes. Before a version goes live, a named person checks each decision’s options on a five-step scale, from Poor to Outstanding, and approves the scoring.') +
      h.fig('s-studio-review.webp', 'Scoring review asking Is this how you would judge it?, with decision cards whose options are rated from Poor to Outstanding', 'Is this how you would judge it? The employer checks every option before publishing') },
    { kicker: 'Decision 03', decision: true, nav: 'Capabilities, not claims', h: 'Report capabilities, not claims', html: h.why(
      'Recruiters were comparing candidates on keywords and impressions, which are hard to measure and easy to overstate.',
      'A single overall score, or one result per capability the role needs, each traced back to what the candidate did.',
      'One result per capability, backed by recorded evidence. A capability is only stamped when the evidence is recorded, the episode is completed, the outcome is achieved and the score reaches 60. Quality, accuracy and outcome set the score; completeness, efficiency and time can only lower it.') +
      `<p>Stamps expire by kind of capability: human capabilities after five years, professional after two and technical after one. The candidate owns the passport and decides what is public; the employer sees it read-only, next to their own threshold and a reminder that a person makes the decision.</p>` +
      h.pair(h.fig('s-employer-candidate.webp', 'Employer candidate view with hiring stages, capability match, simulation score, stamps earned and verification score', 'Employer view: the score, the threshold and “A person decides”'),
             h.fig('s-seeker-passport.webp', 'Candidate’s own Capability Passport with stamps, validity periods, sharing controls and a stamp hidden from public view', 'Candidate view: a passport they own, share and control')) +
      h.fig('s-employer-passport.webp', 'Employer’s read-only view of a candidate’s Capability Passport, listing stamps with scores, dates and View Stamping links', 'The employer’s read-only passport view: every stamp links back to how it was earned') },
    { h: 'From job description to published simulation', nav: 'Workflow', html: h.story([
        ['Upload', 'Add the job description the team already has. The studio reads it and asks only about the gaps.'],
        ['Choose capabilities', 'Keep or add the capabilities to test, and mark each Must, Should or Could.'],
        ['Approve the plan', 'Review the AI-drafted stories and episodes, one capability per episode.'],
        ['Approve and publish', 'Sign off the scoring, publish, and invite candidates.'],
      ], 'four') + `<p>Each step is a review of something already drafted, so an employer never faces a blank page. The candidate side mirrors it: a short simulation of the role, and a Capability Passport that keeps the stamps they earn for future applications.</p>` },
    { h: 'Running it at scale', nav: 'Operations', html: h.fig('s-employer-dashboard.webp', 'Employer dashboard with live hiring campaigns, each card showing the role, location, salary, simulation and candidate counts', 'Employer dashboard: live hiring campaigns and how many candidates have taken each simulation') + `<p>Behind the employer and candidate views, a SimCanvas admin panel lists every hiring simulation with its employer, size, candidates, average score, who approved the scoring and whether it is live.</p>` +
      h.pair(h.fig('s-superadmin.webp', 'Admin table of hiring simulations with employer, episodes, candidates, average score, scoring approver and status', 'Admin: every simulation, its scoring approver and status'),
             h.fig('s-website-hero.webp', 'SimCanvas website hero reading Before you hire, or get hired, let the work speak, with entry points for employers and job seekers', 'The website: separate front doors for employers and job seekers')) },
    { h: 'Outcome', html: h.results([
      ['Live', 'employer studio, 3D candidate player and Capability Passport'],
      ['2–3 months', 'for the team to reach a working web product from the HTML frontends I handed over'],
    ]) + `<p><strong>What it makes possible:</strong> an employer can go from a job description to a published, person-approved hiring simulation in four guided steps, and every capability result can be traced back to recorded actions instead of claims.</p>` },
  ],
});
