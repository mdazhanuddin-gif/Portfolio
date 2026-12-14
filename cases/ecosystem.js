module.exports = h => ({
  id: 'ecosystem', theme: 'case-bank', title: 'Mix3D Ecosystem',
  label: 'SimPencil · Platform & business model',
  lead: 'How organisations find, buy and deliver 3D simulations on Mix3D.ai, through a partner or on their own.',
  next: { id: 'fleetdrive', title: 'FleetDrive 360' },
  hero: { tone: ['#150c2e', '#7a45f0'], tag: 'Product design · Platform & business model', screens: [
    { src: 'p-superadmin.webp', alt: 'Super admin dashboard' },
    { src: 'eco-home.webp', alt: 'Mix3D.ai homepage' },
    { src: 'eco-pricing.webp', alt: 'Plans and pricing page' } ] },
  glance: ["One simulation was sold three different ways, and a tiered partner program gated what partners could do.","Sole product designer for the platform and its business model.","A detail page for each way people buy, one Implementation Partner model, and a simple five-plan pricing ladder.","3–4 clicks from discovery to delivery, about 1,000 end users, and five roles on one platform."],
  facts: [['Role', 'Sole product designer'], ['Company', 'SimPencil'], ['Platform', 'Web: catalog, purchase, partners, pricing and admin'], ['Status', 'Live']],
  sections: [
    { h: 'Overview', html: `<p>Mix3D.ai connects five groups of people around a 3D simulation: creators who build it, instructors who teach with it, consumers who complete it, enterprises that buy it for their people, and the super admins who run the platform.</p>
<p>As SimPencil’s sole product designer, working directly with the Managing Director, I designed how those groups meet: the partner model, the public website and catalog, the detail and purchase pages for each way of buying, and the pricing.</p>` },
    { h: 'The question', html: `<p class="question">How could people find and buy the right simulation quickly, and how could partners sell it without a maze of tiers?</p>
<p>The same simulation could be bought self-paced, booked as an instructor-led event, or rolled out by a partner across an enterprise. Each path had different information to show and different decisions to make. Meanwhile, the partner program gated capability behind tiers and badges.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'One partner model', h: 'Replace partner tiers with one Implementation Partner model', html: h.why(
      'Every partner conversation started with “which tier are you?” rather than “what are you trying to build?”.',
      'Refining the tier ladder, or removing it and supporting every partner equally.',
      'One model: full platform access from day one, and the same enablement for every partner. Partners differ by what they do, not by rank.') +
      h.fig('eco-partners.webp', 'Implementation Partners page describing how partners help enterprise clients adopt simulation', 'Implementation Partners program') +
      `<p>Without tiers, the program risked feeling generic, so every partner gets the full enablement package:</p>` +
      h.list(['Full platform access', 'Simulation-creation training', 'Governance and compliance onboarding', 'Enterprise deployment playbooks', 'Co-selling and co-delivery support', 'Joint enterprise demos', 'A partner success team', 'Partner-only templates and assets', 'Early access to new capabilities'], 'cols') +
      h.fig('eco-model.webp', 'Partner engagement model listing nine included benefits under the line No tiers. No badges. Just capability.', 'One engagement model for every partner') },
    { kicker: 'Decision 02', decision: true, nav: 'A page for each way to buy', h: 'Design a detail page for each way people buy', html: h.why(
      'A single generic product page couldn’t serve someone learning alone, an instructor booking a cohort and a content owner running events.',
      'One flexible page with optional sections, or a distinct page shaped around each buyer’s decision.',
      'Distinct pages. Self-paced pages lead with what you’ll learn and a direct purchase; instructor pages handle licence duration and event slots; content-owner pages list the events running a simulation.') +
      h.fig('web-catalog.webp', 'Mix3D catalog of simulations with prices and buttons for each', 'The catalog: where discovery starts') +
      h.pair(h.fig('web-selfpaced.webp', 'Self-paced simulation detail page with overview, details and a purchase action', 'Self-paced detail page', 'tall-crop'),
             h.fig('web-events.webp', 'Content owner detail page listing available events and sessions for a simulation', 'Events running a simulation', 'tall-crop')) +
      h.pair(h.fig('web-instructor-buy.webp', 'Instructor purchase form with licence duration, location and coupon fields', 'Instructor purchase: licence and coupon', 'tall-crop'),
             h.fig('web-event-slot.webp', 'Buy event name slot page with event details and a price breakdown', 'Booking an event slot', 'tall-crop')) },
    { kicker: 'Decision 03', decision: true, nav: 'Pricing on its own track', h: 'Keep direct-customer pricing separate and simple', html: h.why(
      'Organisations buying for themselves needed to compare plans without wading through partner terms.',
      'Mixing partner and customer options on one page, or giving direct customers their own plan ladder.',
      'A separate ladder of five plans: Evaluation, Teams, Team Scale-up, Business and Enterprise. Every paid plan bundles seats, AI credits and licences, so one plan compares easily with the next.') +
      h.fig('eco-pricing.webp', 'Pricing page with five plans from a free Evaluation plan to custom Enterprise pricing', 'Plans and pricing') +
      h.fig('eco-home.webp', 'Mix3D.ai homepage inviting visitors to turn videos and documents into desktop and VR simulations', 'The homepage every partner and customer arrives through') },
    { h: 'Running the platform', nav: 'Admin panels', html: `<p>Two of the five roles run the platform rather than use it, so each got its own panel. An organisation’s <strong>admin</strong> manages its simulations, events, creators and publishing. SimPencil’s <strong>super admin</strong> runs the whole platform: users, the shared simulation library, partners, plans and the AI models behind generation.</p>` +
      h.fig('p-admin-v2.webp', 'Organisation admin panel listing simulations with source, owner, status, modules and access, above publishing and distribution limits', 'Admin: an organisation’s simulations, with publishing and licence limits in view') +
      h.pair(h.fig('p-admin-publishing-queue.webp', 'Publishing queue with a simulation awaiting approval and Approve and Reject actions', 'Admin: approve what creators submit before it goes out'),
             h.fig('p-admin-creators-roles.webp', 'Creators and roles page with creator seats, admins and a list of creators with transfer and admin actions', 'Admin: creator seats and roles')) +
      h.fig('p-superadmin.webp', 'Super admin dashboard with platform users, library items, monthly revenue, open enquiries, a library approval queue and demo bookings', 'Super admin: the platform at a glance') +
      h.pair(h.fig('p-super-partners.webp', 'Partners table with each partner’s contact, deals, actualised and potential revenue and renewal date', 'Partners: one model, tracked by what each partner delivers'),
             h.fig('p-super-pricing-plans.webp', 'Pricing and plans page with currency conversion and a plan table covering monthly and annual prices, seats and credits', 'Pricing and plans: the direct-customer ladder, managed in one place')) +
      h.pair(h.fig('p-super-frameworks-flows.webp', 'Frameworks and flows page listing learning frameworks, each with its sequence of scene types', 'Frameworks and flows behind the AI-proposed structures'),
             h.fig('p-super-tariff-llm.webp', 'Tariff and LLM manager attaching AI models to each conversion, such as video to text and image to 3D, with credit costs', 'Tariff and LLM: which model powers each conversion, and what it costs in credits')) },
    { h: 'From catalog to learner', nav: 'Workflow', html: h.story([
      ['Discover', 'Find a simulation in the catalog.'],
      ['Choose a path', 'Self-paced, an instructor-led event, or through a partner.'],
      ['Buy', 'A purchase page shaped around that path.'],
      ['Deliver', 'The learner completes the simulation in the player.'],
    ], 'four') },
    { h: 'Outcome', html: h.results([
      ['3–4 clicks', 'from discovery to delivery, after simplifying the workflows'],
      ['~1,000', 'end users given simulation access through organisations’ purchases'],
      ['5 roles', 'consumer, creator, instructor, enterprise and super admin, designed as one platform'],
    ]) },
  ],
});
