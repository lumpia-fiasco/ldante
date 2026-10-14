// Case study data — extracted verbatim from portfolio-app.js (the real site).
// Used by landing-redesign-prototype.html to render real case-study content
// in the white-background case-detail view.
const CASES = {
  'vyehealth': {
    layout: 'editorial',
    company: 'Vye Health',
    headline: 'The provider side was in pilot. The patient experience wasn\'t close.',
    intro: 'Twelve disconnected screens, built fast with AI, became five patient areas that fit together. I also built a design system, a shared set of rules and parts, strong enough for an AI tool to build with.',
    metrics: [
      { value: '5',      label: 'patient areas, designed from start to finish' },
      { value: '~60%',   label: 'of the way to the real product in first-draft prototypes, from a Claude Code skill' },
      { value: 'Seed', label: 'round raised, with the product ready to pilot in time for the presentations' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Founding Designer (Contract)</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Product design, how the app is organized, prototyping with AI, design systems</div></div>
        <div><div class="cs-meta-label">Delivered</div><div class="cs-meta-val">Patient experience (5 areas), provider-side messages, task panel and shop, design system, Claude Code skill</div></div>
        <div><div class="cs-meta-label">Tools</div><div class="cs-meta-val">Figma (including its MCP and Code Connect tools), Claude Code, mobile-first design tokens</div></div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/healthtech-mob-home.png" class="cd-hero-img" alt="Patient experience mobile — Home and navigation menu" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">What I walked into</span></div>
        <p class="cd-body">Vye Health is building VyeOS, an AI system for private medical practices. In short, it takes messy health data from labs, devices, electronic health records (EHRs), and notes, organizes it so it can be searched, and puts AI on top to reason about it. When I joined, the provider side, the tools clinicians use, was already in a live pilot. The patient side had a different problem.</p>
        <p class="cd-body">The patient experience had been built fast with AI tools to test ideas. That was a smart use of the tools, and it sped up early exploration. But the result wasn&#39;t ready for anything more. The navigation changed from screen to screen. Parts that should have been identical looked and worked differently. Related features sat on separate screens with no connection between them. The navigation followed the order things were built in, not the order patients needed them. Nothing tied it together.</p>
        <p class="cd-body">Vye was heading into seed fundraising in July 2026. The provider side was in pilot. The patient side needed to get there too, to show that the whole system held together as one product. Investors and design partners needed to see a patient journey that was clear, trustworthy, and connected to the clinical intelligence underneath. The fast-built screens couldn&#39;t show that.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">Constraints</span></div>
        <p class="cd-body">A traditional design process wasn&#39;t on the table. Three things shaped how I worked:</p>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">Timeline</div>
            <div class="finding-body">A short contract at a pre-seed startup working toward its seed round, an early funding round. There was no room for long research phases or slow review cycles.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Live pilot</div>
            <div class="finding-body">The provider side was already being tested with real users. The team was shipping and changing things in real time, and design had to keep up.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Learning already paid for</div>
            <div class="finding-body">The AI-built screens held months of real product thinking. Throwing them out would have meant discarding decisions the team had already paid for.</div>
          </div>
        </div>
        <div class="cs-callout">
          <div class="cs-callout-label">The core design challenge</div>
          <p class="cd-body">How do you turn a pile of disconnected, inconsistent patient screens into one experience that&#39;s ready for a pilot? And how do you do it without slowing the team down, without throwing away what works, and without a traditional design process the timeline couldn&#39;t support?</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">My approach: prototype, refine, get feedback, capture what I learned</span></div>
        <p class="cd-body">My approach was a tight loop. I&#39;d prototype whole patient workflows in Claude Code, full flows rather than single screens. Then I&#39;d bring them into Figma and refine them against the design system. That always turned something up: a stakeholder&#39;s reaction, an engineering constraint, or just the clarity that comes from seeing a flow in a more considered state. Whatever turned up, I fed back into the skill, a set of instructions that teaches Claude Code how our design system works.</p>
        <div class="workflow-block">
          <div class="workflow-row">
            <div class="workflow-step">01 &nbsp;Prototype</div>
            <div class="workflow-body">Move fast in Claude Code to build entire patient workflows from start to finish, not just screens.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">02 &nbsp;Refine</div>
            <div class="workflow-body">Bring the prototypes into Figma and refine them using the design system&#39;s reusable parts and named style values. This is where decisions became explicit.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">03 &nbsp;Feedback</div>
            <div class="workflow-body">Reactions from stakeholders, input from engineers, and the clarity that comes from seeing a flow in a more considered state.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">04 &nbsp;Capture</div>
            <div class="workflow-body">Feed every lesson back into the design system skill, so the next round starts more correct than the last.</div>
          </div>
        </div>
        <p class="cd-body">Each round made the next one faster. The more I captured, the more each new prototype got right on its own. The gap between a first draft and something 60% or more ready for production kept shrinking. Speed and consistency fed each other.</p>
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-mob-booking.png" class="cd-screenshot" alt="Appointment booking — select time slot and enter details" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">The patient experience</span></div>
        <p class="cd-body">The first move was consolidation. About 12 screens covered what should have been 5 areas. Collapsing them is what made the structure of the app easy to follow. Each area got a clear job, and several connected directly to the provider side.</p>
        <div class="workflow-block">
          <div class="workflow-row">
            <div class="workflow-step">Home</div>
            <div class="workflow-body"><span style="font-family:var(--font-ui);font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.4);display:block;margin-bottom:8px">Changes with where the patient is in their care.</span>The AI chatbot (V) responded to where the patient was in their care. Before an appointment, it asked patients for questions and concerns. Those went into the provider&#39;s visit notes and came back up during the appointment as talking-point reminders. After the appointment, it opened with a care plan summary and purchase links for recommended medications. The content followed the moment.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Care Journal</div>
            <div class="workflow-body"><span style="font-family:var(--font-ui);font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.4);display:block;margin-bottom:8px">The full record in one place.</span>Appointments, medications, care notes, and messages from the care team. What a provider documented or ordered showed up automatically in the patient&#39;s journal, and what a patient raised showed up in the provider&#39;s notes. Supplement and medication recommendations came with purchase links straight to the shop. Information moved both ways with no one copying it over by hand.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Shop</div>
            <div class="workflow-body"><span style="font-family:var(--font-ui);font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.4);display:block;margin-bottom:8px">From recommendation to purchase, in one path.</span>Purchases started from provider recommendations. A medication order or supplement suggestion became a direct path to buy it, right in the patient&#39;s context. A full browse-and-discover shop is the future version. Tying version one to the care workflow meant shipping something complete and purposeful, not an open store with no connection to the patient&#39;s care.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Profile</div>
            <div class="workflow-body"><span style="font-family:var(--font-ui);font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.4);display:block;margin-bottom:8px">Complete at your own pace.</span>Personal details, contacts, and health history: the basics the rest of the experience and the care team relied on. It was designed to fill in gradually as patients use the product, so it never blocks access to care.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Integrations</div>
            <div class="workflow-body"><span style="font-family:var(--font-ui);font-size:11px;font-weight:500;text-transform:uppercase;letter-spacing:.07em;color:rgba(255,255,255,.4);display:block;margin-bottom:8px">Never ask twice.</span>Wearables, health platforms, and EHRs. Data the patient had already given elsewhere followed them in, so they never had to repeat it. Relevant device data showed up on Home with guidance on what to ask the provider.</div>
          </div>
        </div>
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-dt-home-postonboarding.png" class="cd-screenshot" alt="Home — pre-appointment: V asks the patient to share questions and concerns before the visit" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-dt-home-apptday.png" class="cd-screenshot" alt="Home — appointment day: submitted concerns surface as talking points with 16 minutes to go, and a Join button" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-dt-telehealth.png" class="cd-screenshot" alt="Telehealth call — the patient's Questions &amp; Concerns panel stays visible during the video appointment" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-dt-home-postappt.png" class="cd-screenshot" alt="Home — post-appointment: V surfaces the care plan with purchase CTAs for recommended medications" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-dt-carejournal.png" class="cd-screenshot" alt="Care Journal — full record of medication changes, labs ordered, next steps, and appointment notes" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-mob-join.png" class="cd-screenshot" alt="Join the visit — mobile appointment reminder and video call" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-mob-after.png" class="cd-screenshot" alt="After the visit — mobile care plan from V, medication changes, labs ordered" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/healthtech-mob-journal.png" class="cd-screenshot" alt="Care Journal — mobile view of appointments, care plans, and provider notes" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">Decisions worth explaining</span></div>
        <div style="display:flex;flex-direction:column;gap:1.5rem">

          <div>
            <p class="cd-body" style="margin-bottom:0.5rem"><strong>Consolidate before adding</strong></p>
            <p class="cd-body">The AI-built flows used about 12 screens for what should have been 5 areas. My first instinct was to redesign each one. The better move was to consolidate first and work out what belonged together before designing anything. That consolidation is what made the structure of the app easy to follow.</p>
            <div class="cs-callout" style="margin-top:0.75rem;margin-bottom:0"><div class="cs-callout-label">Tradeoff</div><p class="cd-body">I had to convince stakeholders to step back from specific screens they were attached to.</p></div>
          </div>

          <div>
            <p class="cd-body" style="margin-bottom:0.5rem"><strong>A Home that responds to the patient&#39;s moment</strong></p>
            <p class="cd-body">The original home screen was a blank chat window: a text box with a row of suggested prompts under it. It put the burden on the patient to know what to ask. The AI already had the context, including the upcoming appointment, the care history, and where the patient was in their journey. I redesigned Home around that. V&#39;s content and framing change with the care moment, so patients get what they need without having to ask for it.</p>
            <div class="cs-callout" style="margin-top:0.75rem;margin-bottom:0"><div class="cs-callout-label">Tradeoff</div><p class="cd-body">More complexity in the content logic, for a much clearer experience at any given moment.</p></div>
          </div>

          <div>
            <p class="cd-body" style="margin-bottom:0.5rem"><strong>Connect the patient and provider sides directly</strong></p>
            <p class="cd-body">The patient&#39;s questions and concerns panel didn&#39;t just need to exist. It had to feed into the provider&#39;s visit notes and come back up during the appointment. That meant designing across both sides, not just the patient&#39;s.</p>
            <div class="cs-callout" style="margin-top:0.75rem;margin-bottom:0"><div class="cs-callout-label">Tradeoff</div><p class="cd-body">More coordination with the contractor designing the provider side, but information moved in the right direction without anyone reconciling it by hand.</p></div>
          </div>

          <div>
            <p class="cd-body" style="margin-bottom:0.5rem"><strong>Design for mobile first, not shrink down from desktop</strong></p>
            <p class="cd-body">Patients would mostly use the product on their phones. I decided to design for mobile from day one rather than design for desktop and squeeze it down.</p>
            <div class="cs-callout" style="margin-top:0.75rem;margin-bottom:0"><div class="cs-callout-label">Tradeoff</div><p class="cd-body">More constraint up front, but components that felt right in the setting patients actually use them.</p></div>
          </div>

          <div>
            <p class="cd-body" style="margin-bottom:0.5rem"><strong>Fix it in the system, not just on the screen</strong></p>
            <p class="cd-body">Every time I resolved an inconsistency, I had a choice: fix it on that screen, or write it into the design system skill. Writing it into the skill was slower in the moment, but every later prototype started from a more correct place.</p>
            <div class="cs-callout" style="margin-top:0.75rem;margin-bottom:0"><div class="cs-callout-label">Tradeoff</div><p class="cd-body">Counterintuitive on a short contract, but it multiplied my output instead of just adding to it.</p></div>
          </div>

        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">Where the patient and provider sides met</span></div>
        <p class="cd-body">A different contractor designed the provider experience. But the places where the two sides had to connect were mine. That&#39;s where the real flow lives: visit notes, orders, and recommendations moving the right way without anyone stitching them together by hand.</p>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">Messages</div>
            <div class="finding-body">Patient and provider messages flowing both ways. What a patient raised in Care Journal showed up in the provider&#39;s thread, and provider replies flowed back into the patient&#39;s journal automatically.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Task panel</div>
            <div class="finding-body">Action items for providers that came out of patient interactions: documentation requests, follow-up reminders, lab orders. I designed it so providers could act without leaving what they were doing.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Shop (provider side)</div>
            <div class="finding-body">A medication, supplement, or device recommended in a provider&#39;s visit notes created a purchase option in the patient&#39;s shop automatically. A clinical recommendation turned into something the patient could act on.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">Outcome</span></div>
        <p class="cd-body">The outcome is a patient experience with a real structure: five areas that hold together as one product. The loop of prototype, refine, feedback, and capture meant every workflow I built made the next one easier. Information flows between provider and patient across messages, tasks, and shop without anyone stitching it together by hand.</p>
        <p class="cd-body">The result was a successful seed round. This was pre-revenue work, so the outcomes I can point to are pilot-readiness and investor confidence, which is what the timeline called for. Usage numbers will follow once the platform has paying customers to measure.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">Reflection</div>
          <p class="cd-body"><strong>Fast AI-built screens show you exactly what the system is missing.</strong> The inherited screens showed what happens when speed outruns structure: fast, disconnected, and more expensive to untangle than to have built right. The tool moved fast. What was missing was a system to move fast inside.</p>
          <p class="cd-body"><strong>What surprised me most was the naming, not the prototyping.</strong> Getting components and style values to match by name, by meaning, and by what each one is for is tedious work. But it decided whether the Claude Code skill produced fast, consistent output or fast drift. The tool is only as good as the system it reads from. That&#39;s what turned the skill from a demo into something the team relied on.</p>
          <p class="cd-body"><strong>Every shortcut around the foundation created problems that cost more than the time it saved.</strong> That held every time we tested it. Speed and consistency fed each other on this project, but only because the system came first.</p>
          <p class="cd-body"><strong>On a platform like this, the real design work is in the handoffs.</strong> Designing a good screen is manageable. The hard part is deciding what information moves from the patient&#39;s journal to the provider&#39;s notes, at the right moment and in the right direction. Getting those connections right is the difference between one product and two separate apps.</p>
        </div>
      </div>
    `,
  },

  'vyehealth-ds': {
    layout: 'editorial',
    company: 'Vye Health',
    headline: 'A design system built to be read by a machine as well as a human.',
    intro: 'The team wanted speed: the ability to put any idea in front of the room fast. Prototyping with AI, often called vibecoding, made that possible in theory. But AI output is only as good as the system underneath it. Without a rigorous design system, the shared rules and reusable parts a product is built from, written so a machine can read them, AI-generated screens would drift from the product&#39;s look and feel right away, and nobody could trust them for real decisions. My job was to build a system that made vibecoding actually work.',
    metrics: [
      { value: '~60%',     label: 'of the way to the real product in first-draft prototypes, reached reliably' },
      { value: '2',        label: 'component tracks, one for machines and one for designers' },
      { value: '1',        label: 'set of design tokens (named style values) powering both' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Founding Designer (Contract)</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Design systems, prototyping with AI, design engineering (where design meets code), mobile</div></div>
        <div><div class="cs-meta-label">Tools</div><div class="cs-meta-val">Figma (including its MCP and Code Connect tools), Claude Code, mobile-first design tokens</div></div>
      </div>

      <img src="assets/healthtech-ds-foundations.png" class="cd-hero-img" alt="Design system foundations — color scales, the Geist type scale, corner radius and shadow styles" />

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">The situation</span></div>
        <p class="cd-body">I joined as founding designer when the company had a product vision but no real design system to support it. Components lived in scattered Figma files. Naming was inconsistent. Design and engineering had no shared language, so every new feature started from a blank page instead of a foundation.</p>
        <p class="cd-body">The team wanted to lean into AI-assisted prototyping, where anyone can describe an idea and get a working interface. But vibecoded output is only as good as the system underneath it. Without a rigorous design system, one where names mean the same thing everywhere, AI-generated screens drift from the product&#39;s look and feel immediately and can&#39;t be trusted for real decision-making.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">The approach</span></div>
        <p class="cd-body">I worked in Figma and Claude Code at the same time. The Figma MCP, a connection that lets AI tools read Figma files, kept design and code in sync. I didn&#39;t build the design system and the AI workflow as separate efforts. I treated them as one problem: every design token (a named style value, like a color or a spacing size) and every component (a reusable piece of the interface, like a button) had to be built so a machine could read it from day one.</p>
        <div class="workflow-block">
          <div class="workflow-row">
            <div class="workflow-step">Token architecture</div>
            <div class="workflow-body">Audited and restructured color, spacing, and type tokens so decisions in Figma matched the codebase one to one, by name and by meaning. A &#8220;primary-action&#8221; token in Figma had to mean exactly the same thing in code, not just look similar.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Unified naming</div>
            <div class="workflow-body">Closed the gap between what a designer calls something and what an engineer calls it. That consistency is what lets an AI system reason about the design system at all.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Two component tracks</div>
            <div class="workflow-body">One track was built for machines. Components were exposed through Code Connect (a Figma feature that links design components to real code) via the Figma MCP, so the vibecoding skill could map Figma components to production code without guesswork. The other track was built for people: components tailored to the growing design team and tuned for speed as the team scaled. Both drew from the same token foundation.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Claude Code skill</div>
            <div class="workflow-body">A custom skill, a set of written instructions for Claude Code, that could take a rough idea from anyone in the organization and generate a prototype at least 60% polished on the first try. That was close enough to production quality to be useful for early decisions, not just a proof of concept.</div>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Mobile-first foundation</div>
            <div class="workflow-body">Extended the mobile side of the design system so the same token and component logic behind the vibecoding skill also worked for mobile layouts and interactions. It was built for mobile first, not for the web with mobile bolted on.</div>
          </div>
        </div>
        <img src="assets/healthtech-ds-codeconnect.png" class="cd-screenshot" alt="Code Connect pilot — button, badge, input, dialog, and card components with decision notes" />
        <p class="cd-body">Throughout, I worked directly with engineers and tested the system in real code, not just in Figma. It was a continuous feedback loop. I adjusted tokens and component structure based on what broke or drifted when engineers built with them.</p>
        <img src="assets/healthtech-ds-mobile.png" class="cd-screenshot" alt="Mobile-first patterns — booking flow, consent, confirmation, profile, care plan, and product screens" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">Outcome</span></div>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">~60% of the way there</div>
            <div class="finding-body">The vibecoding skill reliably reached this on the first try. It was polished enough that engineers, product managers, and non-designers could generate credible prototypes without waiting on a designer.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Less of a bottleneck</div>
            <div class="finding-body">Design&#39;s time moved toward refining and directing good concepts instead of producing every one from scratch.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Tokens you can trust</div>
            <div class="finding-body">A shared naming convention that eliminated translation errors between design and engineering and gave the AI tools something they could actually reason about.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Two tracks, one foundation</div>
            <div class="finding-body">A set of components ready for Code Connect, for machines, and a separate, faster-moving set for the design team. Speed gains on one side never cost consistency on the other.</div>
          </div>
        </div>
        <img src="assets/healthtech-ds-patterns.png" class="cd-screenshot" alt="Shared patterns — alerts, key-number cards, chart, and navigation components" />
        <div class="cs-reflection">
          <div class="cs-reflection-title">Reflection</div>
          <p class="cd-body">The most valuable part of this work, more than the skill itself, was the discipline of building a design system that a machine can read as well as a human. Getting components and tokens to match by name and by meaning is tedious, unglamorous work. It&#39;s also the precondition for AI-assisted design tools being trustworthy rather than just fast. At this company, that discipline turned vibecoding from a novelty into a real part of how the team builds product.</p>
        </div>
      </div>
    `,
  },

  'teamshares-payroll': {
    layout: 'editorial',
    company: 'Teamshares',
    headline: 'The ask was a data display. The problem was three hours of work nobody should have been doing.',
    intro: 'Industry leads, the people who advise the presidents of Teamshares companies, were spending half their day on manual prep before they could have a single useful conversation with a president. The brief said "one place to view payroll data." The real job was getting that prep time down to zero.',
    metrics: [
      { value: '1.5 hrs', label: 'for the end-to-end workflow, down from 3' },
      { value: '135 hrs', label: 'saved per cycle across six leads' },
      { value: '$3.1M',   label: 'in annual efficiency gains' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Solo Design Lead</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Discovery (research), product design, integration architecture (how the systems connect)</div></div>
        <div><div class="cs-meta-label">Partners</div><div class="cs-meta-val">Product manager, finance leadership, data engineering, 2 engineers</div></div>
        <div><div class="cs-meta-label">Pilot users</div><div class="cs-meta-val">6 industry leads across 90+ network companies</div></div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/teamshares%20payroll.png" class="cd-hero-img" alt="Teamshares Payroll Dashboard" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">What industry leads actually do</span></div>
        <p class="cd-body">Teamshares buys small businesses, then hands the reins to new presidents, often first-time operators with no MBA or operations background. Each president gets a company. Teamshares expects industry leads to make sure the operations underneath that company don&#39;t fail.</p>
        <p class="cd-body">The ask made sense on paper: give industry leads a place to view payroll data and generate reports. But it assumed the problem was display. It wasn&#39;t.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">What I found in discovery</span></div>
        <p class="cd-body">Before opening Figma, I spent time with the leads. I shadowed their workflow, watched how they built the payroll lists they already used, and learned their vocabulary. What I found was three hours of manual prep before every conversation that mattered.</p>
        <div class="workflow-block">
          <div class="workflow-row">
            <div class="workflow-step">Export</div>
            <div class="workflow-body">Pull a CSV (a spreadsheet file) from the payroll system. Which system depended on the company: Gusto, ADP, Paychex, or BambooHR.</div>
            <span class="workflow-tag tag-gone">eliminated</span>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Import</div>
            <div class="workflow-body">Bring it into a spreadsheet, match up the columns, and clean the format. Every system exports slightly differently.</div>
            <span class="workflow-tag tag-gone">eliminated</span>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Calculate</div>
            <div class="workflow-body">Run formulas. Build waterfall charts (charts that show how a total changes step by step) by hand. Compare one pay period to the next. Track changes in overtime, PTO, headcount, and bonuses.</div>
            <span class="workflow-tag tag-gone">eliminated</span>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">Import again</div>
            <div class="workflow-body">Pull it into Metabase, a charting tool, to visualize it. Then analyze.</div>
            <span class="workflow-tag tag-gone">eliminated</span>
          </div>
          <div class="workflow-row">
            <div class="workflow-step">The conversation</div>
            <div class="workflow-body">Finally, sit down with the president and share the insight.</div>
            <span class="workflow-tag tag-kept">the actual job</span>
          </div>
        </div>
        <div class="cs-callout">
          <div class="cs-callout-label">The reframe that changed the brief</div>
          <p class="cd-body">&#34;How do we display payroll data?&#34; became &#34;How do we get leads straight to analysis, and straight to the conversation?&#34; That&#39;s a different product. The second one is a workflow that happens to show data. Every decision came from that distinction.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">What the leads actually needed to see</span></div>
        <p class="cd-body">I did a full walkthrough of how leads did their analysis in spreadsheets before the dashboard existed. They compared one pay period to the next. They tracked changes in overtime, PTO, and headcount, laid out so they could spot the story at a glance, without doing math first.</p>
        <p class="cd-body">The key insight: leads needed comparisons, the prior period against the current one. The change mattered more than the number. A payroll run with $180K in overtime means nothing in isolation. A payroll run with overtime up 40% from the prior period starts a conversation.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">Why this shaped every decision after it</div>
          <p class="cd-body">Once I understood the job was spotting change, the information hierarchy was clear. Changes go at the top. Raw figures support them, not the other way around. That carried all the way down to Metabase and the component design.</p>
        </div>
        <p class="cd-body">I found a charting library that could recreate the waterfall and period-over-period views leads were already building by hand. Meeting them in the way they already thought about the data meant nothing new to learn, and faster adoption from a pilot group with no time for a learning curve.</p>
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/teamshares-industry-lead-workflow.png" class="cd-screenshot" alt="Industry Lead workflow" />
      </div>

      <div class="cd-screenshot-wrap">
        <img src="assets/teamshares-payroll-home.png" class="cd-screenshot" alt="Payroll home dashboard" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">Connecting to every payroll system</span></div>
        <p class="cd-body">Payroll data at Teamshares doesn&#39;t live in one place. Ninety-plus companies in the network run everything from Gusto to ADP to Paychex to BambooHR. The systems differ, their export formats differ, and a lot of manual work stitched them together.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">Option A</div>
            <div class="cs-tc-title">Manual import flow</div>
            <div class="cs-tc-body">Leads upload CSVs. The dashboard handles display and calculation. It was faster to build and simpler to connect. But leads would still own the export-and-import loop, which was most of the three hours we were trying to eliminate.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Option B <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Live integrations via Merge</div>
            <div class="cs-tc-body">Connect directly to each payroll system, so leads open the dashboard and the data is already there. It took more engineering up front, but it&#39;s the only version that actually eliminates the prep work instead of just organizing it.</div>
          </div>
        </div>
        <p class="cd-body">We used Merge, a service that connects to many payroll systems through one interface, to build it. It let us move fast against a scattered vendor landscape without building a custom connector for every payroll system. The tradeoff was depending on a third-party service. The alternative was more internal engineering work every time a new payroll system joined the network. Teamshares was acquiring companies constantly, so the Merge dependency was the right bet.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">Designing for the platform</span></div>
        <p class="cd-body">Once the integrations were in place, payroll data was live and structured inside Teamshares for the first time. I pushed hard to design the integration layer to serve the whole platform, not just the industry leads&#39; workflow.</p>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">Roster sync</div>
            <div class="finding-body">Once connected, payroll became the source of truth for employee rosters. A hire in BambooHR would show up automatically in TeamsharesOS, the company&#39;s own platform. A departure would trigger a deactivation flow.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Cap table updates</div>
            <div class="finding-body">Roster changes flowed into cap table updates automatically. (A cap table is the record of who owns what.) New hires entering the equity program and departures leaving it all came straight from the payroll integration, with no manual reconciliation.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Platform foundation</div>
            <div class="finding-body">The payroll section set a new pattern in TeamsharesOS for how financial data shows up across the platform. Every later financial-data feature had a template to build from instead of starting from scratch.</div>
          </div>
        </div>
        <p class="cd-body">The argument I made internally: the integration work is the expensive part. Building it for one workflow and rebuilding it for three more is three times the cost for the same result. Do it once, do it right, and let the whole platform inherit it.</p>
      </div>

      <div class="cd-screenshots-row">
        <div class="cd-screenshot-frame">
          <img src="assets/teamshares-system-effect.png" alt="System effect" />
          <span>Platform-wide cascade</span>
        </div>
        <div class="cd-screenshot-frame">
          <img src="assets/teamshares-integration.png" alt="Integration hub" />
          <span>Integration hub</span>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">The concession: flagging unusual patterns vs. highlighting changes</span></div>
        <p class="cd-body">The version I wanted to ship was anomaly detection: a dashboard that flags unusual patterns automatically before a lead even opens the screen. The problem was data maturity. The integrations were brand new, so there was no history to define what &#34;normal&#34; looked like for any given company.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">What I wanted</div>
            <div class="cs-tc-title">Anomaly detection</div>
            <div class="cs-tc-body">Automatic flagging of unusual patterns against a company&#39;s history, so leads open the dashboard and the outliers are already surfaced. It needs enough historical data to know what normal looks like.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">What we shipped <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Change highlighting</div>
            <div class="cs-tc-body">Make change clear. Show movement between pay periods at a glance. A deliberate foothold that starts collecting the signals needed for smarter detection later.</div>
          </div>
        </div>
        <p class="cd-body">Highlighting changes was the right call given the constraint. But I made a mistake in how I reasoned about it: I let the ideal version crowd out a good-enough middle step. A simple threshold alert, flagging any payroll run that&#39;s 20% or more above the prior period, doesn&#39;t need historical patterns, just a rule. It was buildable from day one and I didn&#39;t push for it. The lesson I&#39;ve carried since: ask &#34;what&#39;s the best version of this we can ship now, given what we actually have?&#34; before asking &#34;can we ship the full vision?&#34;</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">What the outcomes mean</span></div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">1.5 hrs</div>
          <div class="outcome-detail">
            <div class="cs-od-title">End-to-end workflow, down from 3</div>
            <div class="cs-od-body">The 1.5 hours that remained after the dashboard shipped was the actual job: analysis, drafting advice, and talking with the president. The prep was gone entirely, so &#34;50% less&#34; undersells it. Measured by observing the pilot leads&#39; workflow before and after launch.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">135 hrs</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Saved per cycle across six leads</div>
            <div class="cs-od-body">Six leads, 1.5 hours saved per company per cycle, across 90+ companies. The math adds up fast at network scale. This is freed capacity, and nobody was cut. Leads used the time for more companies, deeper analysis, and higher-value conversations, which was the point.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">$3.1M</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Annual efficiency gains</div>
            <div class="cs-od-body">Finance leadership calculated this by comparing fully loaded lead costs against the hours recovered. I didn&#39;t generate this number; they did, using the workflow time data from the pilot. It&#39;s the clearest sign the reframe from &#34;display problem&#34; to &#34;workflow problem&#34; was right. A better dashboard wouldn&#39;t have gotten there. Eliminating the prep did.</div>
          </div>
        </div>
      </div>

      <div class="cd-video-wrap">
        <iframe src="https://www.youtube.com/embed/g3VFUV3jO3c?si=waezLVp14mnNbrpc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">08</span><span class="cs-section-title">What I&#39;d do differently</span></div>
        <p class="cd-body">The threshold alert is the obvious one. Letting the full anomaly-detection vision crowd out a simpler version we could ship was a failure of prioritization, and it was mine.</p>
        <p class="cd-body">The other: I&#39;d push earlier and harder on platform scope. The argument that the integration layer should serve the whole platform, not just the leads&#39; workflow, landed eventually. But it landed mid-build instead of at the start of scoping, and some architecture decisions had already been made around a narrower surface. That conversation needed to happen before the first design review.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">What this project was really testing</div>
          <p class="cd-body">Every Teamshares company is a small business with real employees who took a bet on employee ownership. The industry lead&#39;s job is to make sure that bet pays off. If they&#39;re spending half their day on spreadsheet prep, they&#39;re not doing that job, and the companies they&#39;re responsible for get less of what they need. The dashboard was about more than productivity. It was a lever on a model that matters. Getting the framing right at the start is what made everything else possible.</p>
        </div>
      </div>

      <div class="cd-block cd-closer">
        <p class="cd-body">Teamshares is a private company. Screens shown are representative of shipped work.</p>
      </div>
    `,
  },

  'teamshares-ats': {
    layout: 'editorial',
    company: 'Teamshares',
    headline: 'Twenty-plus companies were hiring off the same broken spreadsheet.',
    intro: 'Teamshares was acquiring small businesses faster than it could place leaders to run them. The tool holding the whole operation together was a spreadsheet. The real problem was how the hiring process was set up. Nobody had designed a pipeline, only a tracker.',
    metrics: [
      { value: '20+', label: 'leaders placed through the platform' },
      { value: '10+', label: 'qualified leaders kept on the bench for future roles' },
      { value: '1',   label: 'source of truth, replacing Lever (hiring software) and spreadsheets entirely' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Solo Design Lead</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Discovery (research), system design, product design</div></div>
        <div><div class="cs-meta-label">Partners</div><div class="cs-meta-val">Product manager, recruiting team, engineering</div></div>
        <div><div class="cs-meta-label">Constraint</div><div class="cs-meta-val">80+ acquired companies, growing fast</div></div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/teamshares%20ats.png" class="cd-hero-img" alt="Teamshares ATS" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">Why this wasn&#39;t really an applicant tracking problem</span></div>
        <p class="cd-body">The brief was straightforward: build an applicant tracking system (ATS), the software recruiters use to follow candidates, to replace the spreadsheet the recruiting team ran on. But a few conversations in, it was clear a better tracker wasn&#39;t going to fix what was actually broken.</p>
        <p class="cd-body">Teamshares&#39; business model is specific. They buy small businesses, transition them to employee ownership, and install a President to run each one. Putting the right President in place is the unlock. Without the right person, the whole model stalls. And executive hiring takes 2 to 6 months on average, so every open President slot meant a company sitting in limbo.</p>
        <p class="cd-body">They had 80+ companies acquired. Some Presidents were running two companies at once to cover gaps. The spreadsheet failed because nobody had designed for what recruiting at this volume, and with these stakes, actually required.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The reframe that changed the project</div>
          <p class="cd-body">The team was asking, &#34;How do we track candidates better?&#34; The right question was, &#34;How do we build a talent pipeline that makes sure Teamshares always has qualified leaders ready to place?&#34; A candidate tracker improves individual hires. A talent pipeline is infrastructure that builds on itself over time. I pushed for the second framing before a single screen was designed.</p>
        </div>
        <div class="cs-pull-quote">
          <p class="cs-pull-quote-text">"A knack for turning complex problems into clear, user-friendly solutions, always keeping the user's needs at the forefront."</p>
          <p class="cs-pull-quote-attr"><strong>Kevin Rikio Shiiba</strong> · Co-founder &amp; CTO, Teamshares</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">What discovery looked like</span></div>
        <p class="cd-body">Discovery here wasn&#39;t just recruiter interviews. I mapped the entire operating model: how acquisitions flowed, how President slots opened, how candidates moved through the process, and what happened to the ones who didn&#39;t get placed. That last part mattered more than anyone had thought to document.</p>
        <div class="finding-block--padded">
          <div class="finding-row">
            <span class="finding-tag">No shared language</span>
            <span class="finding-body">Each recruiter tracked candidates differently. What one called a &#34;phone screen&#34; another called an &#34;intro call.&#34; Nobody had agreed on how to describe where someone stood, which made pipeline visibility across the team close to impossible.</span>
          </div>
          <div class="finding-row">
            <span class="finding-tag">No bench</span>
            <span class="finding-body">Qualified candidates who weren&#39;t placed fell out of the system completely. Every new opening started from zero. The team did a lot of work to find and evaluate candidates, then threw it away when a hire didn&#39;t close.</span>
          </div>
          <div class="finding-row">
            <span class="finding-tag">No visibility</span>
            <span class="finding-body">Executives had no way to see pipeline health: how many Presidents-in-waiting were in the system, how close they were to ready for placement, or where bottlenecks were forming. They were flying blind on a metric central to the business model.</span>
          </div>
          <div class="finding-row">
            <span class="finding-tag">One hire at a time</span>
            <span class="finding-body">The team treated each hire as a one-time event: find, evaluate, place, done. What the business needed was a pipeline that stayed warm all the time. That&#39;s a different operating model, and no amount of interface improvement would get there without changing the underlying system.</span>
          </div>
        </div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/ats-brads.jpg" class="cd-hero-img" alt="Teamshares candidates" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">The hardest design work happened before Figma opened</span></div>
        <p class="cd-body">Before I touched any interface, I mapped every state a candidate could be in across the full lifecycle. That meant the happy path, where everything goes right, and every edge case I could find. What happens when someone is placed but the company folds six months later? What happens to a finalist who didn&#39;t get the offer? What happens when a placed President leaves?</p>
        <p class="cd-body">Those edge cases defined the data model, the way the system stores and connects its information. The data model defined the product. Getting that wrong would have meant building something that looked right but broke the moment it met real operational load.</p>
        <div class="cs-callout cs-callout--problem">
          <div class="cs-callout-label">The stage vocabulary problem</div>
          <p class="cd-body">Before designing any screens, I spent significant time getting the recruiting team aligned on a shared vocabulary for stages, recruiter by recruiter. What does &#34;screening&#34; mean? What moves someone from &#34;interested&#34; to &#34;qualified&#34;? When is someone on the bench, and when are they out of consideration? That alignment work was unglamorous, and it was the most important design work on the project. Every workflow after it depended on the vocabulary being consistent.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">The core decision: build something purpose-made, or adapt what we had</span></div>
        <p class="cd-body">Teamshares already used Lever, a standard enterprise ATS. The obvious path was to configure Lever more carefully and build tools around it. I pushed back on that early.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">Option A</div>
            <div class="cs-tc-title">Extend Lever</div>
            <div class="cs-tc-body">Lean on the existing ATS. Add structure through custom fields, stages, and integrations. Less to build, faster to ship, familiar to the team. The tradeoff: Lever was built for general hiring at volume, and the Teamshares model didn&#39;t fit its assumptions.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Option B <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Purpose-built internal tool</div>
            <div class="cs-tc-body">Design an ATS from scratch around the specific operating model. Slower to ship, with more engineering investment. But it could model the bench, support placement-based workflows, give leadership visibility into the pipeline, and be built with a two-sided future in mind.</div>
          </div>
        </div>
        <p class="cd-body">Lever&#39;s data model treated every candidate as moving toward a single job opening. Teamshares needed candidates to exist independently of any one opening, and to be matchable to future placements. That&#39;s a different architecture, beyond what any configuration of Lever could support.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">Shipping in small pieces, learning under real use</span></div>
        <p class="cd-body">The product shipped in sprints (short build cycles) with the recruiting team using it in production throughout. That wasn&#39;t just a process choice. It&#39;s how I found the problems that don&#39;t show up in research.</p>
        <div class="sprint-block">
          <div class="sprint-row">
            <div class="sprint-label">Sprint 3</div>
            <div class="sprint-body">Candidate scoring rubric. Without a structured rubric, evaluation came down to each recruiter&#39;s judgment, so there was no consistent signal for who belonged on the bench and who was out. The rubric made &#34;qualified&#34; mean the same thing across the team.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Post-pilot</div>
            <div class="sprint-body">Admin tools for managing assignments. A gap that only showed up once real volume hit. Recruiters needed to reassign candidates across openings without losing history. It didn&#39;t come up in research. It came up immediately in production.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Later</div>
            <div class="sprint-body">Bulk actions. Volume grew faster than anyone projected. What worked at 20 candidates per recruiter was painful at 60. Bulk status updates and batch communication became necessary, not nice to have.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Ongoing</div>
            <div class="sprint-body">Email hooks to cut the manual status-update loop. Recruiters were spending a lot of time on outbound messages the system could handle. Automating status notifications freed up capacity for real relationship work.</div>
          </div>
        </div>
        <div class="cd-screenshots-row cd-screenshots-row--full">
          <div class="cd-screenshot-frame">
            <img src="assets/ats-candidate-detail.png" alt="Candidate detail" />
            <span>Candidate detail</span>
          </div>
        </div>
        <div class="cd-screenshots-row cd-screenshots-row--full">
          <div class="cd-screenshot-frame">
            <img src="assets/ats-scoring.png" alt="Scoring rubric" />
            <span>Scoring rubric</span>
          </div>
        </div>
        <div class="cd-screenshots-row cd-screenshots-row--full">
          <div class="cd-screenshot-frame">
            <img src="assets/ats-archiving.png" alt="Archiving" />
            <span>Bench &amp; archiving</span>
          </div>
        </div>
        <div class="cd-screenshots-row cd-screenshots-row--full">
          <div class="cd-screenshot-frame">
            <img src="assets/ats-bulk-edits.png" alt="Bulk edits" />
            <span>Bulk actions</span>
          </div>
        </div>
      </div>

      <div class="cs-pull-quote">
        <p class="cs-pull-quote-text">"He's quick to step up and guide the team, especially in challenging situations."</p>
        <p class="cs-pull-quote-attr"><strong>Kevin Rikio Shiiba</strong> · Co-founder &amp; CTO, Teamshares</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">Candidate experience as a design constraint</span></div>
        <p class="cd-body">Most internal tools treat the candidate as a data object. But the people Teamshares was recruiting, experienced operators who were often leaving stable roles, had real leverage. They could walk away.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The design decision that came out of this</div>
          <p class="cd-body">I built purpose-made status messages for each stage change. Candidates knew what stage they were in, what came next, and roughly how long it would take. This was a deliberate way to keep high-value candidates engaged through a long process. Losing a finalist at week eight meant restarting a months-long search. The messaging investment paid for itself once.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">The future the data architecture was built for</span></div>
        <p class="cd-body">Late in the project I started talking to Network Presidents, the candidates who had been through the process. What I heard shaped a direction nobody had formally proposed: a two-sided platform where candidates keep profiles between application cycles, and Teamshares proactively matches upcoming openings to warm candidates already in the system.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">What we shipped</div>
            <div class="cs-tc-title">One-sided ATS</div>
            <div class="cs-tc-body">A tool for recruiters to manage the President placement pipeline. Candidates are tracked but passive. Teamshares staff run the whole system.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">What the architecture enables <span class="cs-chosen-badge">future state</span></div>
            <div class="cs-tc-title">Two-sided talent platform</div>
            <div class="cs-tc-body">Candidates keep profiles, signal when they&#39;re available, and get matched to openings proactively. Teamshares stops starting from zero on every search. The bench becomes a living network.</div>
          </div>
        </div>
        <p class="cd-body">The resourcing wasn&#39;t there to build it at the time, and the company reorganized before it could be pursued. But designing toward a future state, even one that doesn&#39;t ship on your watch, is part of the job at a senior level. You&#39;re not just designing for the current sprint. You&#39;re making decisions that open or close future possibilities.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">08</span><span class="cs-section-title">What the outcomes measured</span></div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">20+</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Leaders placed</div>
            <div class="cs-od-body">Presidents hired and placed into acquired companies through the platform. Executive placements at this level typically take 2 to 6 months each. Placing 20+ through a purpose-built system with a small recruiting team is a serious improvement in throughput over the spreadsheet baseline.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">10+</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Leaders benched</div>
            <div class="cs-od-body">Qualified candidates found, evaluated, and kept in the system for future placement. Under the old model these people would have dropped out entirely. This number shows the bench strategy working: recruiting effort that builds on itself instead of disappearing. It&#39;s the number I&#39;m most proud of, because it proves the pipeline model over the one-hire-at-a-time model.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">1</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Source of truth</div>
            <div class="cs-od-body">All applicant management moved into the platform, replacing Lever and the spreadsheets entirely. With one system, leadership could see pipeline health for the first time. Recruiters stopped duplicating work across tools. Stage data became consistent enough to actually analyze. The product became core infrastructure, used daily until the team was dissolved in a company-wide reorganization.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">09</span><span class="cs-section-title">What I&#39;d do differently</span></div>
        <p class="cd-body">The stage vocabulary alignment was the right call, but I&#39;d do it faster. I worked recruiter by recruiter to get buy-in on shared language when I could have run a structured workshop up front, written down the decisions, and moved on.</p>
        <p class="cd-body">On candidate experience, I&#39;d push for it earlier. I raised it as a constraint mid-project, when it should have been in scope from the start. If I&#39;d framed candidate retention as a business risk in the first scoping conversation, it would have been in scope from day one.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">What this project was really about</div>
          <p class="cd-body">Getting the right President into an acquired small business is the unlock for employee ownership to actually work. It matters far more than an HR milestone. Every hire placed through this system represented a business moving from a retiring owner&#39;s legacy to something owned by the people who run it. The spreadsheet couldn&#39;t hold that weight. The platform could. The job is designing systems that hold serious weight and don&#39;t break when the business grows past what anyone planned for.</p>
        </div>
      </div>

      <div class="cd-block cd-closer">
        <p class="cd-body">Teamshares is a private company. Screens shown are representative of shipped work.</p>
      </div>
    `,
  },

  'marketo-sky': {
    layout: 'editorial',
    company: 'Marketo / Adobe',
    headline: 'I pitched a fix to how we worked before touching a single component.',
    intro: 'Marketo was in the middle of a platform redesign. Its component library, the set of reusable interface parts every team builds from, was maintained by one person, with no governance holding it together. The patterns were drifting apart. The instinct would have been to clean up the components. I went after how the organization was set up instead, and built what became Sky, Marketo&#39;s design system.',
    metrics: [
      { value: '50+',   label: 'components audited and standardized' },
      { value: '100%',  label: 'adoption across product teams' },
      { value: '2.5 yrs', label: 'running before and after the acquisition' },
      { value: '3',     label: 'team alumni now leading at LinkedIn, TikTok, and AWS' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Design Systems Lead</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Governance (who decides what), system design, team building</div></div>
        <div><div class="cs-meta-label">Timeline</div><div class="cs-meta-val">2.5 years, before and after the acquisition</div></div>
        <div><div class="cs-meta-label">Team</div><div class="cs-meta-val">2 junior designers, a front-end tech lead, rotating product managers</div></div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">What was actually broken</span></div>
        <p class="cd-body">The redesign was significant, and the component library underneath it was fragile. A single person maintained it, with no governance process and no real authority over what went in. Patterns were drifting apart across the product. Teams were making local decisions that made sense for their own screens and created inconsistency everywhere else.</p>
        <p class="cd-body">The standard response is a design audit: clean up the components, write a style guide, ship an updated library. I didn't think that would work. It treated the symptom without touching the cause.</p>
        <div class="cs-callout cs-callout--problem">
          <div class="cs-callout-label">The actual diagnosis</div>
          <p class="cd-body">A design system maintained by one person with no governance will drift apart. One person can't be everywhere. Without authority over what enters the system, every team becomes an exception. The way the components were being produced had to change first. Fixing that was the only way to make sure the work didn't need to be redone in two years.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">Selling the fix before touching anything</span></div>
        <p class="cd-body">Before any design work started, I got buy-in from my director and the VP of Product on a different model entirely. I didn't pitch better components. I pitched shared ownership, accountability built into each team, and governance that gives the design org real authority over what enters the system.</p>
        <p class="cd-body">That conversation happened before I had a single artifact to show, on purpose. If you bring a governance proposal with a component library attached, people react to the components. If you bring the proposal alone, they react to the argument. The argument needed to land first.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tradeoff-label">Option A</div>
            <div class="cs-tradeoff-title">Centralized ownership</div>
            <div class="cs-tradeoff-body">One team owns the system and all contributions go through them. Consistency is high, but speed bottlenecks on that team. It was the model that was already failing, just with more people in the seat.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tradeoff-label">Option B <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tradeoff-title">Federated (shared) ownership with governance</div>
            <div class="cs-tradeoff-body">Every product team has a contributor with a stake in the system. A central group sets standards and reviews contributions. Ownership is spread out and quality control is centralized. Adoption comes built in.</div>
          </div>
        </div>
        <p class="cd-body">The tradeoff with federated ownership is that it&#39;s harder to manage. Contributors have other jobs. They&#39;re not full-time on the system, so uneven quality is a real risk. The governance layer was the answer: not bureaucracy, but a review process that gave contributors a clear bar and gave the central team real authority to hold it.</p>
        <p class="cd-body">What I argued most directly: if you want 100% adoption, 100% of teams need to feel the system belongs to them. You can&#39;t mandate that. You have to design for it.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">Building the team deliberately</span></div>
        <p class="cd-body">I was assigned two junior designers. I added a front-end tech lead and set up a rotating PM model: product managers rotated in based on which component areas were in scope for their pods (small cross-functional product teams). That kept the work connected to real product needs instead of becoming a design-org-only exercise that shipped into a vacuum.</p>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">Junior designers</div>
            <div class="finding-body">The right call for execution work, and a chance to develop people through real systems-level work. I was responsible for vetting the designers who joined later. I looked for people who could think in patterns, which is a different skill from strong visual design.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Front-end tech lead</div>
            <div class="finding-body">Non-negotiable. A design system engineering can&#39;t implement consistently is just a reference document. With a technical lead embedded from the start, components were designed with implementation in mind from day one, not retrofitted later.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Rotating PMs</div>
            <div class="finding-body">The part most people skip. Product managers rotated in based on which component areas were in scope for their pods. This kept the system tied to actual product work. It also gave PMs direct accountability for the components their teams would use, which made adoption a product goal too.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">Solving adoption before it was a problem</span></div>
        <p class="cd-body">Most design systems fight for adoption after they ship. Teams have already built things their own way, and migrating is work. The system turns into a political negotiation instead of a shared resource.</p>
        <p class="cd-body">I didn&#39;t want that fight. The federated model was partly a governance decision and partly an adoption strategy. When every team has a contributor with skin in the game, every team has a reason to use what comes out of it. The 100% adoption number was built into the structure from the start.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The specific mechanism that made it work</div>
          <p class="cd-body">Embedded advocates. Each product pod had someone who had contributed to the system and understood it from the inside. When new components shipped, that person could answer questions, explain decisions, and reduce the friction of adopting them at the team level. You can&#39;t document your way to that. You have to build it into how the org works.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">The audit and the new color system</span></div>
        <p class="cd-body">Once the governance model was in place, the component work started. We audited, rationalized, and standardized 50+ components. The audit surfaced decisions that had never been made explicitly and were producing inconsistency across the product.</p>
        <p class="cd-body">Color was the clearest example. The existing palette had grown by accretion: colors got added whenever someone needed one, with no system behind the choices. The audit produced a new color system built around a coherent semantic model, meaning rules for what each color means and when to use it, not just a palette. That made it defensible in review and teachable to contributors who weren&#39;t color specialists.</p>

        <div class="cd-screenshot-wrap">
          <img src="assets/sky-brandcolor.jpeg" class="cd-screenshot" alt="App framework colors and brand color integration" />
        </div>

        <div class="cd-screenshot-wrap">
          <img src="assets/sky-primitivecolor.jpeg" class="cd-screenshot" alt="Color system — red, orange, green, and blue scales with usage definitions" />
        </div>

        <div class="cs-callout">
          <div class="cs-callout-label">Why the semantic layer mattered</div>
          <p class="cd-body">A color system tells you which color to use in which context and why. Without that, every new component becomes a judgment call, and judgment calls at scale produce drift. The rules gave contributors a framework to make consistent decisions without escalating every choice to the central team. That&#39;s what made the governance scalable.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">Building on industry standards, which mattered more than we expected</span></div>
        <p class="cd-body">In building Sky, we drew heavily from the leading design systems of the time: Predix, Polaris, Lightning, and Spectrum. Nobody knew an acquisition was coming. We did it because building to industry-standard patterns was the right call for a platform at Marketo&#39;s scale. Enterprise B2B software has established conventions for a reason. Working against them costs you in onboarding, in accessibility, and in credibility with technical stakeholders.</p>
        <p class="cd-body">That decision turned out to matter a lot when Adobe acquired Marketo. The move to Adobe&#39;s design language was less disruptive than it could have been, because Sky already used patterns Adobe&#39;s Spectrum system recognized. It&#39;s a case of doing the right thing for a plain-sounding reason, &#34;it&#39;s just good practice,&#34; and finding out later that it had real strategic value.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tradeoff-label">The path not taken</div>
            <div class="cs-tradeoff-title">Marketo-native patterns</div>
            <div class="cs-tradeoff-body">Build a system tailored entirely to Marketo&#39;s product. Higher coherence within the product in the short term, but cut off from broader industry conventions and harder to migrate when the acquisition happened.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tradeoff-label">What we built <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tradeoff-title">Industry-grounded patterns</div>
            <div class="cs-tradeoff-body">Sky drew from Predix, Polaris, Lightning, and Spectrum. It took more onboarding investment up front to align contributors, but the system spoke a language the broader industry understood, including Adobe&#39;s design org.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">The acquisition: Sky&#39;s patterns flowing back into Spectrum</span></div>
        <p class="cd-body">Adobe acquired Marketo. The usual expectation is that the acquired company&#39;s design system gets absorbed into the acquirer&#39;s. That&#39;s mostly what happened. But not entirely.</p>
        <p class="cd-body">Several Sky patterns, including approaches to data visualization and card designs, made their way upstream into Spectrum, Adobe&#39;s own design language. An acquired company left fingerprints on the acquirer&#39;s system. That&#39;s not a common outcome. It happened because Sky was built to a standard Adobe&#39;s design org could recognize and judge on its merits, instead of dismissing it as a leftover from an acquired product.</p>

        <div class="cd-screenshot-wrap">
          <img src="assets/sky-colorpalette.jpeg" class="cd-screenshot" alt="Data visualization color system — Midnight and Twilight palettes" />
        </div>

        <div class="cd-screenshot-wrap">
          <img src="assets/sky-dataviz.jpeg" class="cd-screenshot" alt="Data visualization examples — trend reports and radar charts" />
        </div>

        <div class="cd-screenshot-wrap">
          <img src="assets/sky-dataviz2.jpeg" class="cd-screenshot" alt="Data visualization examples — cluster analysis and segmentation" />
        </div>

        <div class="cs-callout">
          <div class="cs-callout-label">What this means in practice</div>
          <p class="cd-body">The upstream contribution is evidence that the system was built with enough rigor that one of the largest design organizations in tech looked at it and said: this is better than what we have in this area. That happens when a system has a real point of view, documented decisions, and patterns that work beyond the product they were built for.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">08</span><span class="cs-section-title">What the team became</span></div>
        <p class="cd-body">The designers I developed through this work went on to lead design systems and design functions at some of the most design-mature organizations in the industry. That&#39;s a result of the project, not a coincidence. Working on a real system, with real governance, real contributors, and real stakes, develops people differently than working on a product feature does.</p>
        <div class="alumni-row">
          <div class="alumni-card"><div class="alumni-co">LinkedIn</div><div class="alumni-role">Design systems lead</div></div>
          <div class="alumni-card"><div class="alumni-co">TikTok</div><div class="alumni-role">Design systems lead</div></div>
          <div class="alumni-card"><div class="alumni-co">AWS</div><div class="alumni-role">Design lead</div></div>
        </div>
        <p class="cd-body">I take that seriously as a measure of the work. A design system that produced three alumni at that level means the people who worked on it learned something real. That&#39;s only possible if the work had depth: hard decisions to make, real tradeoffs to navigate, and a governance model that required people to think in systems rather than in screens.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">09</span><span class="cs-section-title">What the numbers mean</span></div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">100%</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Adoption</div>
            <div class="cs-od-body">Every product team using Sky. The 100% came from a structural decision made before the system launched. When every team has a contributor with skin in the game, adoption follows. It&#39;s the federated model working as intended.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">50+</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Components audited and standardized</div>
            <div class="cs-od-body">The audit was the mechanism. What it produced: a shared vocabulary across the design org, a semantic color system, a governance process with real teeth, and a component library contributors could extend without breaking it. The 50+ is the size of the problem that existed before the governance model was in place.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">2.5 yrs</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Before and after the acquisition</div>
            <div class="cs-od-body">Sky ran for 2.5 years, spanning the Adobe acquisition. A design system that survives an acquisition without being deprecated right away was built with enough rigor to be recognized on its merits. Most acquired systems don&#39;t make it. Sky survived and contributed patterns upstream. The 2.5 years matters because it includes the period when Adobe could have simply replaced it, and chose not to, at least not right away.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">3</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Alumni at LinkedIn, TikTok, and AWS</div>
            <div class="cs-od-body">This is the outcome I didn&#39;t know to measure while the work was happening. You can&#39;t predict where the people you develop will go. But three of them ended up leading design systems and design functions at organizations that take design seriously, which says something about the quality of the work they did and the environment that produced it.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">10</span><span class="cs-section-title">What I&#39;d do differently</span></div>
        <p class="cd-body">The governance model worked, but it took longer to fully put into practice than it should have. The federated ownership idea was sound. But the documentation of what it meant in practice (how contributions got reviewed, what the bar was, who had final authority on edge cases) lagged behind the system itself. That created ambiguity in the early months, and I resolved it one conversation at a time instead of pointing to a process.</p>
        <p class="cd-body">I&#39;d write the governance playbook first, before the first contributor joined. Not a long document, a one-pager that answers the three questions every contributor needs answered: what&#39;s my responsibility, how does my work get reviewed, and who has final say. That clarity would have shortened the ramp-up considerably.</p>
        <p class="cd-body">On the contribution to Spectrum, I&#39;d document the pattern decisions more rigorously as we made them. Some of what we contributed made its way into Spectrum through conversations and informal knowledge transfer instead of clean handoffs. The patterns landed, but the reasoning behind them was harder to pass along than it would have been if we&#39;d written decision records (short notes on why each choice was made) at the time. That habit would have made the contribution more durable.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">What this was really about</div>
          <p class="cd-body">A design system is a bet on how a team will make decisions over time. The components are almost beside the point. What matters is whether the governance model produces consistent decisions at scale without a central authority weighing in on everything. Sky worked because the model worked, and the model worked because it was designed before the components were. That sequencing is the lesson. Get the org right, then build the thing.</p>
        </div>
      </div>

    `,
  },

  'meroxa': {
    layout: 'editorial',
    company: 'Meroxa',
    headline: 'We built the right product for the wrong person.',
    intro: 'Growth stalled. The team\'s first instinct was better onboarding. My instinct was that the assumption underneath the whole product, about who it was for, was off.',
    metrics: [
      { value: '10x', label: 'larger market we could serve' },
      { value: '4x',  label: 'increase in user engagement' },
      { value: '33%', label: 'less time to create a resource' },
      { value: '3',   label: 'enterprise contracts tied directly to the change in direction' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Principal Product Designer</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Research, strategy, information architecture (how the product is organized), design system</div></div>
        <div><div class="cs-meta-label">Partners</div><div class="cs-meta-val">VP of Product, Engineering, executives</div></div>
        <div><div class="cs-meta-label">Duration</div><div class="cs-meta-val">~9 months (the pivot and the rebuild)</div></div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/meroxa-observability.png" class="cd-hero-img" alt="Meroxa observability platform" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">What was actually going on</span></div>
        <p class="cd-body">Meroxa had a working product: a visual pipeline builder for moving data between systems. You connect a source, connect a destination, and watch data flow. It was a clean concept, it demoed well, and it had early traction. Then the growth curve went flat.</p>
        <p class="cd-body">The instinct in the room was that something was wrong with the experience. Better onboarding. A cleaner interface. A smoother first run. After the first few research sessions I read it differently. We weren&#39;t talking to the person we thought we were building for, and that wasn&#39;t a usability problem.</p>
        <div class="cs-callout cs-callout--problem">
          <div class="cs-callout-label">The uncomfortable part</div>
          <p class="cd-body">We&#39;d built the product for data engineers. The people actually using it, and hitting its limits, were software engineers on production teams. Those aren&#39;t the same role. They think about the work differently, expect different tools, and worry about completely different things. We&#39;d accidentally found a different market. The question was whether we had the nerve to admit it and go there on purpose.</p>
        </div>
      </div>

      <div class="cd-screenshots-row">
        <div class="cd-screenshot-frame">
          <img src="assets/meroxa-pipelines.png" alt="Meroxa original pipeline builder" />
          <span>Pipeline builder — the original product</span>
        </div>
        <div class="cd-screenshot-frame">
          <img src="assets/meroxa-og-builder.png" alt="Meroxa connector view" />
          <span>Connector view</span>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">How I ran the research</span></div>
        <p class="cd-body">The VP of Product had started noticing this in customer calls. I took ownership of making it rigorous: 14 sessions across active users, churned users (people who had stopped using it), and prospects we re-recruited specifically to stress-test the assumption about who the user was. I wasn&#39;t looking for feature requests. I was looking for three things.</p>
        <p class="cd-body">Who is actually reaching for this product, and why. Not what they say in intake surveys, but what prompted them to show up. What workarounds they&#39;d built that the product couldn&#39;t support. And what a bad Tuesday looks like for them operationally, because that&#39;s where the real job they need done lives.</p>
        <div class="cs-hypothesis-block">
          <div class="cs-hyp-row">
            <span class="cs-hyp-tag assumed">Assumed</span>
            <span class="cs-hyp-body">Data engineers building pipelines. Their job is construction. They want a visual, no-code tool so they can move faster without writing infrastructure code from scratch.</span>
          </div>
          <div class="cs-hyp-row">
            <span class="cs-hyp-tag actual">Actual</span>
            <span class="cs-hyp-body">Software engineers on production teams. Their job is reliability. They already write code, so that&#39;s not the problem. What they don&#39;t have is visibility into what&#39;s happening inside their data streams when something breaks at 2am.</span>
          </div>
          <div class="cs-hyp-row">
            <span class="cs-hyp-tag implication">Implication</span>
            <span class="cs-hyp-body">This wasn&#39;t just a different audience. The job was different: &#34;diagnose faster&#34; instead of &#34;build faster.&#34; That one distinction changed how the product worked, how it was organized, the vocabulary, and the onboarding. Everything.</span>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">Taking it to leadership</span></div>
        <p class="cd-body">Research findings are only worth something if they move decisions. The VP of Product and I didn&#39;t bring this to exec leadership as a design presentation. We brought it as a business case.</p>
        <p class="cd-body">The framing was deliberate. We didn&#39;t lead with &#34;our users aren&#39;t who we thought.&#34; We led with &#34;here&#39;s the market we&#39;re currently walking past.&#34; Production engineering teams are a 10x larger addressable market (the total pool of potential customers) than the data engineer segment we&#39;d been targeting. We&#39;d accidentally landed in that market with a product that couldn&#39;t serve it. A focused pivot, a change of direction, toward a code-first developer experience, real-time observability (seeing what&#39;s happening inside running systems), and support for multiple environments would turn a lucky accident into a real position.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">Why the framing mattered</div>
          <p class="cd-body">Leadership was already worried about growth. The hard part wasn&#39;t convincing them something was wrong. It was giving them a path forward that felt like opportunity rather than retreat. &#34;There&#39;s a 10x market one pivot away&#34; turns the same facts into an opportunity. That framing was intentional, and it&#39;s what got us a yes.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">The call that unlocked everything else: code first, or visual first</span></div>
        <p class="cd-body">The original product was built around drag and drop. The new audience didn&#39;t want that. Software engineers are skeptical of tools that hide what&#39;s actually happening. They want to write code, track changes to their infrastructure in version control, and know exactly what&#39;s running where. The first big design decision was whether to evolve the visual approach for the new user or walk away from it entirely.</p>
        <p class="cd-body">We ran two weeks of concept testing. The answer wasn&#39;t close.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">Option A</div>
            <div class="cs-tc-title">Evolve the visual builder</div>
            <div class="cs-tc-body">Add code views alongside the visual interface. Let engineers switch between visual and code versions of the same pipeline. Keep the existing approach alive for anyone still using it.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Option B <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Code first, visual second</div>
            <div class="cs-tc-body">Lead with the Turbine SDK (a toolkit for writing pipelines in code). Engineers write real code, push to environments, and use the interface for observability: seeing what&#39;s running, reading logs, managing access. The visual interface serves monitoring.</div>
          </div>
        </div>
        <p class="cd-body">Option A felt safer. It preserved more of what we&#39;d built. But engineers in testing kept asking the same question: &#34;which one is the source of truth?&#34; A hybrid that doesn&#39;t fully commit to either approach serves nobody well. The visual builder wasn&#39;t wrong. It was solving the wrong problem. Keeping it on life support would have weakened both experiences.</p>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/stream-to-dag.jpg" class="cd-hero-img" alt="Data flow diagram — a graph of how data moves between steps (a directed acyclic graph)" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">Rethinking how the product is organized</span></div>
        <p class="cd-body">The original structure was built around pipelines. Pipelines were the top-level object and everything nested under them. That made sense when the interface was a construction tool. It made no sense when the interface was the observability layer.</p>
        <p class="cd-body">For production engineers, the main things are environments (where things run), apps (what&#39;s running), and logs (what&#39;s happening right now). Pipelines become an implementation detail inside an app.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The principle that shaped every structure decision</div>
          <p class="cd-body">Navigate by operational concern. &#34;What&#39;s running in production, and is anything wrong?&#34; should be answerable from the home screen with no drilling down. That pushed environment health, app status, and recent log activity to the top level instead of burying them three screens deep inside a pipeline detail view.</p>
        </div>
        <p class="cd-body">The DAG view was the most debated call internally. A DAG (directed acyclic graph) is a diagram of how data flows from step to step. The concern: DAGs are harder to scan at a glance than a simple linear flow. My position: the complexity was already there, and we were just hiding it. Showing the real structure honestly, with good visual hierarchy and details revealed gradually, was better than a simplified metaphor that would break down the first time an engineer saw a real production setup. Engineers don&#39;t want you to lie to them about how their system works.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">Observability: the feature that wasn&#39;t really a feature</span></div>
        <p class="cd-body">Early in research I asked every production engineer the same question: what do you do when something breaks in a data stream? Same answer every time. Open a terminal, pull logs, search for errors, cross-reference another service, and hope the relevant event is still in the window. It was fragmented, slow, and often needed elevated permissions just to see anything useful.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">What we almost built</div>
            <div class="cs-tc-title">Metrics-first observability</div>
            <div class="cs-tc-body">Aggregate charts of throughput, latency, and error rates over time. Familiar to anyone who&#39;s used Datadog or Grafana, two popular monitoring tools. It would have looked complete on a roadmap slide.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">What we built instead <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Log-first observability</div>
            <div class="cs-tc-body">Real-time log streaming as the main surface. Metrics exist, but they&#39;re secondary. The job was diagnosis, and logs are where diagnosis actually happens.</div>
          </div>
        </div>
        <p class="cd-body">Charts tell you something broke. Logs tell you what broke and why. When you&#39;re in an incident, you don&#39;t pull up a graph to understand it. You go straight to the logs. Building metrics-first would have looked complete on a roadmap and been useless under pressure.</p>
        <div class="cd-screenshots-row">
          <div class="cd-screenshot-frame">
            <img src="assets/meroxa-iteration.png" alt="Meroxa Iteration" />
            <span>Observability dashboard, an iteration</span>
          </div>
          <div class="cd-screenshot-frame">
            <img src="assets/meroxa-log.png" alt="Meroxa log explorer" />
            <span>Log explorer</span>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">The enterprise problem nobody told us about</span></div>
        <p class="cd-body">The first enterprise deals surfaced a requirement we hadn&#39;t designed for: real organizational structure. A solo developer can share one environment. A team of 20 engineers with development, staging, and production environments can&#39;t. They need isolation, role-based access (different people can do different things), and a way for team leads to see across all environments without drowning in noise.</p>
        <p class="cd-body">We&#39;d built assuming one environment per user. Enterprise reality was three to five environments per team with overlapping ownership. The hard design problem was not the technical model, which engineering had mostly figured out. It was knowing, at a glance, which environment you&#39;re in before you touch anything. A mistaken deploy to production instead of staging isn&#39;t recoverable.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The specific call that mattered most</div>
          <p class="cd-body">Keep the environment visible in the top navigation at all times. A pop-up (modal) approach was cleaner and kept less visual clutter in the main interface. But it put the environment one click away instead of always in view. For a mistake that severe, one click away isn&#39;t good enough. The navigation stays slightly noisier. The user always knows where they are. Right tradeoff.</p>
        </div>
        <div class="cd-screenshots-row">
          <div class="cd-screenshot-frame">
            <img src="assets/meroxa-environments.png" alt="Meroxa Environments" />
            <span>Environment selection</span>
          </div>
          <div class="cd-screenshot-frame">
            <img src="assets/meroxa-common-env.png" alt="Meroxa Common Environment" />
            <span>Common environment selected</span>
          </div>
        </div>
      </div>

      <div class="cd-hero-img-wrap">
        <img src="assets/meroxa-app-detail.png" class="cd-hero-img" alt="App Detail Screen" />
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">08</span><span class="cs-section-title">How the design system kept us from falling apart</span></div>
        <p class="cd-body">The change of direction compressed everything. We were redesigning the core structure, building new interaction patterns, and supporting a completely different type of user, all at once, with a small team, on a startup timeline.</p>
        <p class="cd-body">The Yoshi design system, our shared set of interface parts and rules, wasn&#39;t a separate track. It&#39;s what kept the pace from collapsing into chaos. Component patterns for log display, environment switching, and DAG visualization were built once and reused across every new surface. Without those building blocks, every screen would have meant starting from scratch on decisions about density, type size, and how to organize information.</p>
        <p class="cd-body">The tradeoff I navigated: speed versus consistency. Under pressure the temptation is to make one-off components, shipping something that works for this screen right now and reconciling later. I pushed against that every time. &#34;Later&#34; almost never comes at an early-stage startup, and a fragmented component library racks up design debt (shortcuts you pay for later) faster than anything else. A bit more time on each component up front meant every later screen moved faster. That math is always right.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">09</span><span class="cs-section-title">What the numbers mean</span></div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">10x</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Addressable market</div>
            <div class="cs-od-body">This was a projection made before the pivot, not a measurement taken after it. We sized the production engineering segment against our original data engineer market using analyst data and our own customer data. The 10x figure shaped the business case. I include it because I helped produce it, and because there&#39;s a real difference between &#34;design produced good outcomes&#34; and &#34;design helped identify a strategic opportunity.&#34; This was the second one.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">4x</div>
          <div class="outcome-detail">
            <div class="cs-od-title">User engagement</div>
            <div class="cs-od-body">Sessions per active user per week, 90 days after the pivot versus 90 days before it. The idea was that a better fit between product and market shows up as more frequent, longer sessions. It did. What I can&#39;t cleanly separate is how much came from the new type of user and how much from the new features. The honest answer is both, and the data doesn&#39;t let me split them.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">33%</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Time to create a resource</div>
            <div class="cs-od-body">Task-based usability tests with the same scenario (deploy an app, check its logs, add a collaborator), before and after the redesign, with 12 participants. The old flow took 4 screens. The redesign took 2. That&#39;s 33% faster on average. Controlled group, controlled scenario. This is the number that holds up.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">3</div>
          <div class="outcome-detail">
            <div class="cs-od-title">Enterprise contracts</div>
            <div class="cs-od-body">Three enterprise deals in the first two quarters after the pivot where the account team named multi-environment support as a deciding factor. Sales attribution is always imprecise. I include it because it sits where the strategic repositioning meets the organizational account model I designed. It closed deals. That counts.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">10</span><span class="cs-section-title">What I&#39;d do differently</span></div>
        <p class="cd-body">The pivot worked. We were slower to it than we should have been.</p>
        <p class="cd-body">The signal that the assumed market was wrong was in the early research. It showed up in how users described their workflows and in the workarounds they&#39;d already built. We spent several months improving the existing product before stepping back to ask whether we were building for the right person at all. That question belongs in the research routine from day one. Not just &#34;are users happy?&#34; but &#34;does the person using this match the person we designed for?&#34; It&#39;s a different question and it has to be asked on purpose.</p>
        <p class="cd-body">On observability specifically: I made the right call going log-first, but I made it two weeks too late. The metrics-first direction got design work before we killed it. If I&#39;d done the job-level research before any scoping conversation started, I would have landed on log-first from the beginning. The lesson is simple and I&#39;ve carried it since: understand the job before you touch the scope. Not during. Before.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">The real job</div>
          <p class="cd-body">The real work of this project was catching the moment a research finding becomes a business decision, and being ready to hand it off clearly. That takes being willing to say something uncomfortable and having enough strategic context to turn it into a path forward. The design that followed was only possible because that framing happened first. When research changes the direction of a company, that&#39;s the job at its highest level.</p>
        </div>
      </div>

    `,
  },

  'marketo-migration': {
    layout: 'editorial',
    company: 'Marketo / Adobe',
    headline: 'Sky had been rebuilt for months. Almost nobody had opted in. Nobody had designed the transition.',
    intro: 'Sky, Marketo&#39;s rebuilt platform, had been in development for years. It was better. The investment was massive. And fewer than 600 users had opted in. The VP of Product and the CPO assembled a task force. The product was ready. Nobody had designed the transition from the old version, Classic.',
    metrics: [
      { value: '733%', label: 'increase in user adoption' },
      { value: '600 to 5K+', label: 'opt-ins before and after' },
      { value: 'Q1 2020', label: 'shipped on schedule' },
    ],
    content: `
      <div class="cs-meta-row">
        <div><div class="cs-meta-label">Role</div><div class="cs-meta-val">Lead Product Designer, Group Lead</div></div>
        <div><div class="cs-meta-label">Scope</div><div class="cs-meta-val">Research, strategy, migration design (how users move from old to new), workshop facilitation</div></div>
        <div><div class="cs-meta-label">Team</div><div class="cs-meta-val">2 designers, 2 PMs, 1 researcher</div></div>
        <div><div class="cs-meta-label">Timeline</div><div class="cs-meta-val">3 months</div></div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">01</span><span class="cs-section-title">Why a better product wasn&#39;t enough</span></div>
        <p class="cd-body">Sky had been in development for years. It was a full rewrite of Marketo&#39;s technology and user experience, built while the team grew from six to twelve people. The investment was enormous. And fewer than 600 users had opted in, meaning chosen to switch from Classic.</p>
        <p class="cd-body">Leadership&#39;s instinct was to push harder on awareness, maybe even force the migration. After the first round of research I read it differently: users weren&#39;t resisting Sky. They were resisting disruption to workflows running on five-plus years of business-critical data. That&#39;s rational, not stubborn, and it needed a different solution than better marketing.</p>
        <div class="cs-callout cs-callout--problem">
          <div class="cs-callout-label">The real risk on the table</div>
          <p class="cd-body">Low adoption wasn&#39;t just a usability metric. The ROI case (the return on the investment) for the entire Sky project depended on users actually moving over. If adoption stayed under 600, years of engineering and design work would lose their value against a user base that never showed up. That&#39;s why the CPO was in the room. This was a company-level problem dressed up as a product-design one.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">02</span><span class="cs-section-title">What research surfaced</span></div>
        <p class="cd-body">We interviewed 13 users, a mix of power users (&#8220;Champions&#8221;) and typical users. We also analyzed how Salesforce, Asana, Pendo, and Amplitude had handled similar transitions.</p>
        <p class="cd-body">The biggest finding was a trust problem, more than a feature gap, though that existed too.</p>
        <div class="finding-block">
          <div class="finding-row">
            <div class="finding-tag">Trust damage</div>
            <div class="finding-body">Early Sky testers who hit bugs had gone back to Classic and stayed skeptical. They weren&#39;t neutral anymore. They were actively resistant. Rebuilding that trust required transparency and user control.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Workflow anxiety</div>
            <div class="finding-body">Campaign automation and lead management leave no room for mistakes while you&#39;re still learning. Users worried less about the new interface than about making errors with business-critical data.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Parity gaps</div>
            <div class="finding-body">Users couldn&#39;t commit fully to Sky without Classic as a fallback. (Parity means the new version does everything the old one does.) Any migration strategy had to account for an incomplete product instead of waiting for it to be finished.</div>
          </div>
          <div class="finding-row">
            <div class="finding-tag">Familiarity</div>
            <div class="finding-body">Preferring Classic navigation wasn&#39;t nostalgia. It was five years of muscle memory. Users acknowledged Sky&#39;s improvements and still reached for what they knew.</div>
          </div>
        </div>
        <div class="cs-callout">
          <div class="cs-callout-label">The competitive pattern that shaped the strategy</div>
          <p class="cd-body">Salesforce&#39;s forced move from its Classic interface to Lightning is the textbook example of backlash that takes years to recover from. Pendo and Amplitude&#39;s phased, modular approaches produced steadier adoption with less resistance. Giving users control over timing, paired with improving the product step by step, beat forced migration every time.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">03</span><span class="cs-section-title">Four options, one winner</span></div>
        <p class="cd-body">I led workshops to evaluate four distinct migration approaches before any design work started. The point was to stress-test each option against the research findings and force the tradeoffs into the open before we committed to a direction.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card rejected">
            <div class="cs-tc-label">Option 1 <span class="cs-reject-badge">rejected</span></div>
            <div class="cs-tc-title">Complete migration</div>
            <div class="cs-tc-body">Finish Sky entirely before moving any users. Clean from a product standpoint, but it required full feature parity first. The timeline was unacceptable. The adoption crisis couldn&#39;t wait for complete parity.</div>
          </div>
          <div class="cs-tradeoff-card rejected">
            <div class="cs-tc-label">Option 2 <span class="cs-partial-badge">partial</span></div>
            <div class="cs-tc-title">Switching by functional area</div>
            <div class="cs-tc-body">Let users switch between complete functional areas (email, campaigns, reporting). Viable in concept, but it required a lot of resource reallocation to finish enough areas.</div>
          </div>
          <div class="cs-tradeoff-card rejected">
            <div class="cs-tc-label">Option 3 <span class="cs-partial-badge">partial</span></div>
            <div class="cs-tc-title">Switching by feature</div>
            <div class="cs-tc-body">Let users switch on individual features that were ready while keeping Classic access. More granular than Option 2. The risk: so granular that the experience becomes confusing and fragmented, with no coherent story for users.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Option 4 <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Merge and blend</div>
            <div class="cs-tc-body">A phased hybrid: keep Classic navigation while introducing ready Sky features into the main interface. Gradually align the visuals, then switch the navigation once parity is reached. Users experience improvement without disruption.</div>
          </div>
        </div>
        <p class="cd-body">Merge and blend won, but not because it was the most elegant solution. It wasn&#39;t. Running two systems in parallel is expensive to maintain and complex to explain. It won because it was the only option that addressed the real barrier: trust. Users needed to see Sky improving their work before they would commit to it.</p>
        <p class="cd-body">The tradeoff we accepted was engineering and design complexity. Keeping Classic navigation while gradually introducing Sky meant more states to manage, more edge cases, and a longer period of supporting two systems. I made the case that this complexity was the cost of solving a trust problem correctly instead of solving a technical problem incorrectly.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">04</span><span class="cs-section-title">The four-phase rollout</span></div>
        <p class="cd-body">Merge and blend wasn&#39;t a single design decision. It was a sequenced strategy with distinct phases, each with a specific job. The order mattered as much as the phases themselves.</p>
        <div class="sprint-block">
          <div class="sprint-row">
            <div class="sprint-label">Phase 1: Hybrid interface</div>
            <div class="sprint-body">Classic navigation stays. Ready Sky features appear in the main interface. Users get improvements without any navigation disruption. This is where trust starts to rebuild, with Sky proving its value inside a familiar environment.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Phase 2: Visual alignment</div>
            <div class="sprint-body">Sky&#39;s visual design is introduced gradually into Classic navigation. Users start to link the new look with familiar patterns. This prepares them for the navigation change without triggering it yet.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Phase 3: Navigation switch</div>
            <div class="sprint-body">Classic navigation is replaced with Sky navigation once feature parity is reached. By then users have worked with Sky features for weeks or months. The navigation change lands on a foundation of trust.</div>
          </div>
          <div class="sprint-row">
            <div class="sprint-label">Phase 4: Full Sky</div>
            <div class="sprint-body">The complete Sky experience is delivered and Classic is retired. The transition is complete, and users got here by choice and through growing familiarity, with every step earned.</div>
          </div>
        </div>
        <div class="cs-callout">
          <div class="cs-callout-label">The sequencing principle that everything depended on</div>
          <p class="cd-body">Each phase had to earn the next one. Users needed to experience Sky as better before they would accept Sky&#39;s navigation. They needed to accept its navigation before they would accept full Sky as their home. The order wasn&#39;t arbitrary. It followed the order in which trust actually rebuilds.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">05</span><span class="cs-section-title">The key design decisions inside the strategy</span></div>
        <p class="cd-body">The strategy was the hard part. The implementation had its own tradeoffs worth documenting.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">Considered</div>
            <div class="cs-tc-title">Forced migration with rollback</div>
            <div class="cs-tc-body">Move all users to Sky by default, with Classic available to switch back to. A faster path to full adoption on paper. In practice, users who had already lost trust in Sky would switch back immediately and never return.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Chosen <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Opt-in with progressive defaults</div>
            <div class="cs-tc-body">Users choose when to try Sky features. Features become Sky by default as they&#39;re ready. Admin controls let organizations turn on a Sky preview for their teams. Control stays with users throughout.</div>
          </div>
        </div>
        <p class="cd-body">The opt-in model felt slower. It was. The alternative was faster in the short term and would have caused a collapse in trust in the medium term. Users who feel forced onto a platform they don&#39;t trust don&#39;t adapt. They escalate to their admins, file support tickets, and generate noise that slows adoption for everyone else.</p>
        <div class="cs-tradeoff-grid">
          <div class="cs-tradeoff-card">
            <div class="cs-tc-label">Considered</div>
            <div class="cs-tc-title">Single entry point to Sky</div>
            <div class="cs-tc-body">One clear path for users to discover and try Sky. Simpler to design and explain. But it puts all the adoption eggs in one basket. If users miss or ignore that entry point, there&#39;s no way to recover.</div>
          </div>
          <div class="cs-tradeoff-card chosen">
            <div class="cs-tc-label">Chosen <span class="cs-chosen-badge">selected</span></div>
            <div class="cs-tc-title">Multiple ways to discover Sky</div>
            <div class="cs-tc-body">A Sky preview widget in My Marketo. Periodic, gentle nudges for users who opted out. Admin-level enablement. Entry points tied to specific features. Different users find Sky through different paths. We met them where they were instead of making them find a single door.</div>
          </div>
        </div>
        <p class="cd-body">The multiple-pathways decision came directly from the Champions interviews. Power users wanted to discover Sky feature by feature. Typical users wanted a simpler, guided path. A single entry point would have served one of those users and frustrated the other.</p>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">06</span><span class="cs-section-title">Testing before committing</span></div>
        <p class="cd-body">Before anything shipped, I ran validation sessions with 13 users, the same split of Champions and typical users as in discovery. I wasn&#39;t testing whether users liked it. I was testing whether the merge and blend approach actually reduced the anxiety that research had identified as the main barrier.</p>
        <p class="cd-body">Champions were unanimous in preferring merge and blend in the forum session. One finding shaped the final decisions: users wanted their experience toggles to remember their last state. A toggle that resets to default every session adds mental effort every session. Remembering the choice was a prerequisite for the opt-in model to feel like real control instead of a decision they had to make again every day.</p>
        <div class="cs-callout">
          <div class="cs-callout-label">The validation finding I didn&#39;t expect</div>
          <p class="cd-body">Users consistently preferred Classic navigation during the transition even when they admitted Sky looked better. That confirmed the research finding about familiarity, but the strength of the preference surprised me. It changed how aggressively to sequence Phases 2 and 3. We slowed down the visual alignment phase because of it. Users needed more time in Phase 1 than the original timeline assumed.</p>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">07</span><span class="cs-section-title">What the outcomes mean</span></div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">733%</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Adoption increase</div>
            <div class="cs-od-body">From fewer than 600 opt-ins to 5,000+ after launch. Some context: this is opt-in adoption, not the total user base. The 5,000+ are users who actively chose to try Sky. Given the trust problem we started with, that&#39;s a more meaningful signal than forced-migration numbers would have been.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">Q1 2020</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">On-schedule launch</div>
            <div class="cs-od-body">Three months from the task force forming to a shipped switching experience. Merge and blend added engineering complexity. It still shipped on time because the option-evaluation workshops happened early, we committed to a direction quickly, and the phased model meant we weren&#39;t trying to ship everything at once.</div>
          </div>
        </div>
        <div class="cs-outcome-row">
          <div class="cs-outcome-num">1</div>
          <div class="cs-outcome-detail">
            <div class="cs-od-title">Cross-functional process improvement</div>
            <div class="cs-od-body">The work led the organization to formalize Product Requirement Documents (PRDs, written descriptions of what to build and why), a process that outlasted the project. The migration effort exposed communication gaps between design, product, and research that the PRD process was built to address.</div>
          </div>
        </div>
      </div>

      <div class="cs-section">
        <div class="cs-section-header"><span class="cs-section-num">08</span><span class="cs-section-title">What I&#39;d do differently</span></div>
        <p class="cd-body">The phased timeline was adjusted mid-project based on validation feedback. Users needed more time in Phase 1 than planned. That was the right call, but it was reactive. If I&#39;d given the familiarity finding more weight in the initial timeline, the adjustment would have been built in instead of bolted on.</p>
        <p class="cd-body">On measurement: we tracked opt-ins clearly, but we didn&#39;t measure how deeply people used Sky after adopting it. Getting a user to opt in and getting a user to do meaningful work in Sky are different things. I&#39;d track active usage alongside opt-ins from day one.</p>
        <p class="cd-body">The process improvement, formalizing PRDs, happened as a consequence of this project instead of by design. Looking back, the communication gaps we found were visible in the early workshops. I could have raised them with leadership during the project instead of letting the fix emerge on its own afterward.</p>
        <div class="cs-reflection">
          <div class="cs-reflection-title">What this project was really testing</div>
          <p class="cd-body">Enterprise users don&#39;t resist change because they&#39;re stubborn. They resist it because their workflows carry real business risk, and they&#39;ve learned, often through bad experiences, that platform transitions are where things break. Sky was already better. The design challenge was making the path to Sky feel safe enough that users would take it. Trust is a design problem, and it responds to design solutions. That&#39;s what this project proved.</p>
        </div>
      </div>

    `,
  },
};
