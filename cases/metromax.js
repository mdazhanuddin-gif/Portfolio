module.exports = h => ({
  id: 'metromax', theme: 'case-breeze', title: 'Metro LMD Ops Assist',
  label: 'The Metromax Group · Operations SaaS',
  lead: 'Making it clear where each request stands, who owns it and what happens next, for a last-mile delivery operations team.',
  next: { id: 'simcanvas', title: 'SimCanvas.ai' },
  hero: { tone: ['#06152c', '#2a6fe0'], tag: 'UI/UX design · Operations dashboard', screens: [
    { src: 'mlo-dashboard.webp', alt: 'Management dashboard for vehicles and spend' },
    { src: 'metromax.webp', alt: 'Rescue request queue with a status for each driver' },
    { src: 'mlo-scorecard.webp', alt: 'Weekly company scorecard' } ] },
  glance: ["SOS calls, timesheets, servicing and audits each kept their status in a different place, so work stalled.","UI/UX designer at The Metromax Group.","One request model for every process (request, review, approve, settle), with status shown on the record itself.","A manager reads status the same way on every screen, from rescue requests to compliance."],
  facts: [['Role', 'UI/UX designer'], ['Company', 'The Metromax Group'], ['Platform', 'Web dashboard'], ['Scope', 'Requests, approvals, fleet and compliance views']],
  sections: [
    { h: 'Overview', html: `<p>Metro LMD Ops Assist is an operations dashboard for a last-mile delivery business. Its users are the managers who keep drivers, vans and paperwork moving through the week: they answer drivers’ rescue requests, approve timesheets, schedule vehicle service and prepare for delivery-partner audits.</p>
<p>I designed the interfaces for request handling, approvals, maintenance and reporting, working on the product with the wider Metromax team.</p>` },
    { h: 'The question', nav: 'The question', html: `<p class="question">How could an operations team see where a request stood, who owned it, and what needed to happen next?</p>
<p>Work reached the team from every direction at once. A driver raised an SOS on the road, a timesheet waited for sign-off, a van was due for service and an audit was coming up. When each kind of request kept its state in a different place, things stalled and nobody was sure who held them.</p>` },
    { kicker: 'Decision 01', decision: true, nav: 'One approval model', h: 'Give every process the same stages', html: h.why(
      'Rescue requests, timesheets and maintenance each followed their own steps, so a manager had to relearn what “pending” meant on every screen.',
      'Designing each workflow on its own terms, against one shared pattern that every process would fit into.',
      'A single model: request, review, approve, settle. The screens still differ by domain, but the stages and status labels mean the same thing everywhere.'),
      },
    { kicker: 'Decision 02', decision: true, nav: 'Status at the point of review', h: 'Show the status where the decision is made', html: h.why(
      'Approvals lived in separate reports, so reviewers had to cross-check a list against the record they were judging.',
      'A separate approvals inbox, or putting each item’s state directly on the record being reviewed.',
      'Status on the record itself. Timesheets show an approval or rejection on each entry, and the rescue queue shows live status beside every driver.') +
      h.pair(h.fig('metromax.webp', 'Rescue request queue listing drivers, contact numbers and a status icon for each request', 'Rescue requests: live status for every driver'),
             h.fig('mlo-timesheet.webp', 'Driver timesheets showing an Approved or Rejected status on each entry', 'Timesheets: a decision on every entry')) },
    { kicker: 'Decision 03', decision: true, nav: 'Live work versus review', h: 'Separate live work from looking back', html: h.why(
      'The same screens were trying to serve the urgent (a stranded driver) and the reflective (last month’s service costs).',
      'One combined view with filters, or distinct places for acting now and for reviewing history.',
      'Distinct places. Queues hold what needs action now. History and oversight views hold the record: maintenance history, the weekly scorecard, audit readiness and the management dashboard.') +
      h.fig('mlo-dashboard.webp', 'Management dashboard showing vehicle status counts, monthly spend, service reminders and top service issues', 'Oversight: vehicle status, spend and service reminders in one view') +
      h.pair(h.fig('mlo-scorecard.webp', 'Weekly company scorecard with an overall score ring and ratings for safety and delivery metrics', 'Weekly scorecard'),
             h.fig('mlo-audit.webp', 'Audit readiness view tracking driver documents and the number of compliant drivers', 'Audit readiness and driver documents')) +
      h.fig('mlo-maintenance.webp', 'Fleet maintenance history table with vehicle, service type and dates', 'Maintenance history across the fleet') },
    { h: 'How a request moves', nav: 'Workflow', html: h.story([
      ['Request', 'A driver raises an SOS, or an entry is submitted for sign-off.'],
      ['Review', 'It lands in a queue with its status and owner visible.'],
      ['Approve', 'The reviewer decides on the record itself, entry by entry.'],
      ['Settle and oversee', 'The outcome feeds history, scorecards and the management view.'],
    ], 'four') },
    { h: 'Outcome', html: `<p>The same request model runs through rescue requests, timesheets, maintenance and compliance, so a manager reads status the same way on every screen. This case study shows the design; it doesn’t include performance figures such as cycle time or throughput.</p>` },
  ],
});
