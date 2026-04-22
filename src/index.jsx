const stats = [
  { value: "12 weeks", label: "career-focused roadmap" },
  { value: "18 projects", label: "portfolio-ready case studies" },
  { value: "92%", label: "students shipping in public" },
];

const outcomes = [
  {
    title: "Learn like a creator",
    text: "Replace passive video bingeing with live workshops, critique circles, and sprint-based assignments.",
  },
  {
    title: "Build a real portfolio",
    text: "Every module ends with a polished deliverable, from landing pages to product strategy decks and user journeys.",
  },
  {
    title: "Get mentor momentum",
    text: "Weekly office hours and async reviews keep the pace supportive, practical, and clear when you get stuck.",
  },
];

const syllabus = [
  {
    week: "Phase 01",
    title: "Creative Foundations",
    text: "Audience research, positioning, AI-assisted ideation, and turning vague ideas into strong product concepts.",
  },
  {
    week: "Phase 02",
    title: "Design Systems That Ship",
    text: "Visual hierarchy, landing-page structure, copywriting, wireframes, and modern UI workflows for solo builders.",
  },
  {
    week: "Phase 03",
    title: "Launch Lab",
    text: "Portfolio polish, mock client work, pricing basics, outreach templates, and demo-day presentation coaching.",
  },
];

const testimonials = [
  {
    quote:
      "I joined to learn design basics and ended up launching my first client-ready portfolio in six weeks.",
    name: "Riya Patel",
    role: "Freelance product designer",
  },
  {
    quote:
      "The structure felt like a startup sprint, not a typical course. Every assignment pushed me to publish real work.",
    name: "Aditya Sen",
    role: "Indie maker",
  },
  {
    quote:
      "Mentor feedback was the difference-maker. I stopped overthinking and finally built a clear body of work.",
    name: "Niharika Bose",
    role: "Career switcher",
  },
];

const perks = [
  "Live cohort sessions every Tuesday and Saturday",
  "Downloadable playbooks, templates, and prompt packs",
  "Private student circle for feedback and accountability",
  "Capstone launch day with mentor review",
];

const trustPills = [
  "Project-led curriculum",
  "Weekly mentor critique",
  "Beginner-friendly structure",
  "Certificate and portfolio launch",
];

const renderItems = (items, markup) => items.map(markup).join("");

const styles = `
  :root {
    --bg: #f8f3ea;
    --panel: rgba(255, 250, 242, 0.86);
    --panel-strong: #fffaf3;
    --ink: #1b1b19;
    --muted: #5d5a54;
    --line: rgba(27, 27, 25, 0.1);
    --gold: #e6a84b;
    --teal: #0f766e;
    --brick: #b85b34;
    --shadow: 0 20px 60px rgba(39, 31, 22, 0.12);
  }

  * {
    box-sizing: border-box;
  }

  html {
    scroll-behavior: smooth;
  }

  body {
    margin: 0;
    color: var(--ink);
    background:
      radial-gradient(circle at top left, rgba(230, 168, 75, 0.24), transparent 30%),
      radial-gradient(circle at top right, rgba(15, 118, 110, 0.16), transparent 28%),
      linear-gradient(180deg, #f9f2e7 0%, #f7f4ee 100%);
    font-family: "Trebuchet MS", "Lucida Sans Unicode", "Segoe UI", sans-serif;
  }

  a {
    color: inherit;
    text-decoration: none;
  }

  .page {
    min-height: 100vh;
  }

  .shell {
    width: min(1140px, calc(100% - 32px));
    margin: 0 auto;
  }

  .topbar {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 16px;
    padding: 24px 0 10px;
  }

  .brand {
    display: inline-flex;
    align-items: center;
    gap: 12px;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .brand-mark {
    width: 42px;
    height: 42px;
    border-radius: 14px;
    display: grid;
    place-items: center;
    background: linear-gradient(135deg, var(--teal), #123c4a);
    color: #fff;
    box-shadow: var(--shadow);
  }

  .nav {
    display: flex;
    align-items: center;
    gap: 18px;
    color: var(--muted);
    font-size: 0.95rem;
  }

  .nav a:hover {
    color: var(--ink);
  }

  .hero {
    display: grid;
    grid-template-columns: 1.2fr 0.9fr;
    gap: 34px;
    align-items: center;
    padding: 34px 0 46px;
  }

  .eyebrow {
    display: inline-flex;
    align-items: center;
    gap: 10px;
    padding: 8px 14px;
    border: 1px solid rgba(15, 118, 110, 0.18);
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.55);
    color: var(--teal);
    font-size: 0.9rem;
    font-weight: 700;
    letter-spacing: 0.02em;
  }

  .hero h1,
  .section-title,
  .price-card h3 {
    font-family: "Palatino Linotype", "Book Antiqua", Georgia, serif;
    line-height: 0.98;
    letter-spacing: -0.03em;
  }

  .hero h1 {
    margin: 18px 0 18px;
    font-size: clamp(3.2rem, 7vw, 6.1rem);
    max-width: 10ch;
  }

  .hero p {
    max-width: 58ch;
    font-size: 1.08rem;
    line-height: 1.75;
    color: var(--muted);
  }

  .hero-actions {
    display: flex;
    flex-wrap: wrap;
    gap: 14px;
    margin: 28px 0 30px;
  }

  .btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    min-height: 50px;
    padding: 0 22px;
    border-radius: 999px;
    border: 1px solid transparent;
    font-weight: 700;
    transition: transform 180ms ease, background 180ms ease, border-color 180ms ease;
  }

  .btn:hover {
    transform: translateY(-2px);
  }

  .btn-primary {
    background: var(--ink);
    color: #fff7ef;
    box-shadow: var(--shadow);
  }

  .btn-secondary {
    border-color: var(--line);
    background: rgba(255, 255, 255, 0.65);
  }

  .stats {
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 14px;
  }

  .stat-card,
  .panel,
  .quote-card,
  .price-card,
  .curriculum-card,
  .outcome-card {
    border: 1px solid var(--line);
    background: var(--panel);
    backdrop-filter: blur(10px);
    box-shadow: var(--shadow);
  }

  .stat-card {
    padding: 18px;
    border-radius: 22px;
  }

  .stat-card strong {
    display: block;
    margin-bottom: 4px;
    font-size: 1.35rem;
  }

  .stat-card span {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .hero-visual {
    position: relative;
  }

  .hero-card {
    position: relative;
    padding: 24px;
    border-radius: 34px;
    background: linear-gradient(180deg, rgba(255, 250, 242, 0.96), rgba(246, 239, 226, 0.92));
    border: 1px solid rgba(27, 27, 25, 0.08);
    box-shadow: 0 30px 80px rgba(38, 28, 18, 0.16);
    overflow: hidden;
    animation: riseIn 620ms ease both;
  }

  .hero-card::before,
  .hero-card::after {
    content: "";
    position: absolute;
    border-radius: 999px;
    filter: blur(2px);
  }

  .hero-card::before {
    width: 180px;
    height: 180px;
    right: -50px;
    top: -40px;
    background: rgba(230, 168, 75, 0.25);
  }

  .hero-card::after {
    width: 130px;
    height: 130px;
    left: -32px;
    bottom: -48px;
    background: rgba(15, 118, 110, 0.18);
  }

  .hero-card-top {
    display: flex;
    align-items: flex-start;
    justify-content: space-between;
    gap: 16px;
    margin-bottom: 26px;
  }

  .hero-card h2 {
    margin: 0 0 8px;
    font-size: 1.6rem;
  }

  .hero-card p {
    margin: 0;
    color: var(--muted);
    line-height: 1.65;
  }

  .seat-badge {
    padding: 10px 12px;
    border-radius: 18px;
    background: #17313b;
    color: #fff;
    font-size: 0.9rem;
    font-weight: 700;
  }

  .stack {
    display: grid;
    gap: 14px;
    position: relative;
    z-index: 1;
  }

  .module-chip {
    display: grid;
    gap: 6px;
    padding: 16px 18px;
    border-radius: 22px;
    background: rgba(255, 255, 255, 0.72);
    border: 1px solid rgba(27, 27, 25, 0.08);
  }

  .module-chip strong {
    font-size: 1rem;
  }

  .module-chip span {
    color: var(--muted);
    font-size: 0.94rem;
  }

  .trust-row {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    padding-bottom: 28px;
  }

  .trust-pill {
    padding: 10px 14px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.56);
    border: 1px solid var(--line);
    color: var(--muted);
    font-size: 0.92rem;
  }

  section {
    padding: 28px 0 36px;
  }

  .section-head {
    display: flex;
    align-items: end;
    justify-content: space-between;
    gap: 20px;
    margin-bottom: 22px;
  }

  .section-title {
    margin: 0;
    font-size: clamp(2.3rem, 4vw, 4rem);
  }

  .section-copy {
    max-width: 52ch;
    color: var(--muted);
    line-height: 1.75;
  }

  .outcomes-grid,
  .curriculum-grid,
  .quotes-grid {
    display: grid;
    gap: 18px;
  }

  .outcomes-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .outcome-card,
  .curriculum-card,
  .quote-card {
    padding: 24px;
    border-radius: 28px;
    animation: riseIn 620ms ease both;
  }

  .outcome-card h3,
  .curriculum-card h3,
  .quote-card strong {
    margin: 0 0 10px;
    font-size: 1.2rem;
  }

  .outcome-card p,
  .curriculum-card p,
  .quote-card p,
  .price-card p,
  .cta-panel p {
    margin: 0;
    color: var(--muted);
    line-height: 1.7;
  }

  .curriculum-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .phase {
    display: inline-flex;
    margin-bottom: 14px;
    padding: 7px 12px;
    border-radius: 999px;
    background: rgba(184, 91, 52, 0.12);
    color: var(--brick);
    font-size: 0.85rem;
    font-weight: 700;
    letter-spacing: 0.04em;
    text-transform: uppercase;
  }

  .mentor-layout {
    display: grid;
    grid-template-columns: 0.9fr 1.1fr;
    gap: 18px;
  }

  .panel {
    padding: 28px;
    border-radius: 30px;
  }

  .mentor-card {
    background:
      linear-gradient(180deg, rgba(18, 60, 74, 0.95), rgba(14, 40, 51, 0.95)),
      linear-gradient(135deg, rgba(230, 168, 75, 0.25), transparent);
    color: #fdf7ef;
  }

  .mentor-card p,
  .mentor-card li {
    color: rgba(253, 247, 239, 0.8);
  }

  .mentor-card ul {
    margin: 22px 0 0;
    padding-left: 18px;
    display: grid;
    gap: 10px;
  }

  .quotes-grid {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .quote-card {
    display: grid;
    gap: 18px;
    background: var(--panel-strong);
  }

  .quote-card footer {
    display: grid;
    gap: 3px;
  }

  .quote-card span {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .pricing-layout {
    display: grid;
    grid-template-columns: 1.1fr 0.9fr;
    gap: 18px;
    align-items: stretch;
  }

  .price-card {
    padding: 28px;
    border-radius: 30px;
    background: linear-gradient(180deg, rgba(255, 251, 246, 0.96), rgba(249, 242, 232, 0.9));
    animation: riseIn 620ms ease both;
  }

  .price-line {
    display: flex;
    align-items: baseline;
    gap: 10px;
    margin: 10px 0 14px;
  }

  .price {
    font-size: clamp(2.8rem, 6vw, 4.5rem);
    line-height: 1;
    font-family: "Palatino Linotype", "Book Antiqua", Georgia, serif;
  }

  .mini-note {
    color: var(--muted);
    font-size: 0.95rem;
  }

  .perk-list {
    margin: 24px 0 0;
    padding: 0;
    list-style: none;
    display: grid;
    gap: 12px;
  }

  .perk-list li {
    padding: 12px 14px;
    border-radius: 18px;
    background: rgba(255, 255, 255, 0.65);
    border: 1px solid rgba(27, 27, 25, 0.08);
  }

  .cta-panel {
    padding: 28px;
    border-radius: 30px;
    background: linear-gradient(135deg, rgba(230, 168, 75, 0.95), rgba(184, 91, 52, 0.88));
    color: #1a130d;
    box-shadow: 0 24px 60px rgba(184, 91, 52, 0.22);
    animation: riseIn 620ms ease both;
  }

  .cta-panel h3 {
    margin: 0 0 12px;
    font-size: 1.7rem;
  }

  .cta-panel p {
    color: rgba(26, 19, 13, 0.78);
  }

  .cta-panel .btn-primary {
    background: #1a130d;
    color: #fff6ef;
    margin-top: 24px;
  }

  .footer {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    gap: 18px;
    padding: 14px 0 36px;
    color: var(--muted);
    font-size: 0.95rem;
  }

  @keyframes riseIn {
    from {
      opacity: 0;
      transform: translateY(18px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  @media (max-width: 960px) {
    .hero,
    .mentor-layout,
    .pricing-layout,
    .outcomes-grid,
    .curriculum-grid,
    .quotes-grid {
      grid-template-columns: 1fr;
    }

    .hero h1 {
      max-width: 12ch;
    }

    .section-head,
    .topbar {
      align-items: start;
      flex-direction: column;
    }
  }

  @media (max-width: 680px) {
    .shell {
      width: min(100% - 20px, 1140px);
    }

    .stats {
      grid-template-columns: 1fr;
    }

    .nav {
      flex-wrap: wrap;
      gap: 12px;
    }

    .hero {
      padding-top: 18px;
    }

    .hero h1 {
      font-size: clamp(2.7rem, 14vw, 4.1rem);
    }

    .hero-actions {
      flex-direction: column;
    }

    .btn {
      width: 100%;
    }

    .hero-card,
    .panel,
    .quote-card,
    .price-card,
    .curriculum-card,
    .outcome-card,
    .cta-panel {
      border-radius: 24px;
    }
  }
`;

const markup = `
  <div class="page">
    <div class="shell">
      <header class="topbar">
        <a class="brand" href="#top">
          <span class="brand-mark">SG</span>
          <span>SkillGuru Sprint School</span>
        </a>

        <nav class="nav" aria-label="Primary">
          <a href="#curriculum">Curriculum</a>
          <a href="#results">Results</a>
          <a href="#pricing">Pricing</a>
          <a class="btn btn-secondary" href="#enroll">Join Cohort</a>
        </nav>
      </header>

      <main id="top">
        <section class="hero">
          <div class="hero-copy">
            <div class="eyebrow">Live online cohort for ambitious beginners</div>
            <h1>Turn curiosity into a creative tech career.</h1>
            <p>
              SkillGuru Sprint School is a fictional online course for people who want to
              learn design, product thinking, and modern digital creation without getting lost
              in endless tutorials. We teach through projects, feedback, and momentum.
            </p>

            <div class="hero-actions">
              <a class="btn btn-primary" href="#pricing">Reserve your seat</a>
              <a class="btn btn-secondary" href="#curriculum">Explore the roadmap</a>
            </div>

            <div class="stats" aria-label="Course stats">
              ${renderItems(
                stats,
                (stat) => `
                  <div class="stat-card">
                    <strong>${stat.value}</strong>
                    <span>${stat.label}</span>
                  </div>
                `,
              )}
            </div>
          </div>

          <div class="hero-visual">
            <div class="hero-card">
              <div class="hero-card-top">
                <div>
                  <h2>April Cohort Blueprint</h2>
                  <p>Structured, mentor-guided, and built for learners who need clarity.</p>
                </div>
                <div class="seat-badge">24 seats</div>
              </div>

              <div class="stack">
                <div class="module-chip">
                  <strong>Week 1-4: Idea to niche</strong>
                  <span>Research your audience, define your offer, and build a sharp direction.</span>
                </div>
                <div class="module-chip">
                  <strong>Week 5-8: Design and storytelling</strong>
                  <span>Create polished pages, simple systems, and persuasive launch copy.</span>
                </div>
                <div class="module-chip">
                  <strong>Week 9-12: Publish your capstone</strong>
                  <span>Ship a public-facing portfolio project with review-ready presentation.</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <div class="trust-row" aria-label="Highlights">
          ${renderItems(trustPills, (pill) => `<div class="trust-pill">${pill}</div>`)}
        </div>

        <section id="results">
          <div class="section-head">
            <div>
              <p class="eyebrow">Why it works</p>
              <h2 class="section-title">A course designed for progress, not overwhelm.</h2>
            </div>
            <p class="section-copy">
              Instead of stuffing everything into one giant syllabus, the experience is broken
              into focused phases that help learners build confidence while producing visible
              work each week.
            </p>
          </div>

          <div class="outcomes-grid">
            ${renderItems(
              outcomes,
              (item) => `
                <article class="outcome-card">
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>
              `,
            )}
          </div>
        </section>

        <section id="curriculum">
          <div class="section-head">
            <div>
              <p class="eyebrow">Curriculum</p>
              <h2 class="section-title">Three phases. One public-ready transformation.</h2>
            </div>
            <p class="section-copy">
              Each phase blends workshops, templates, and practical submissions so learners
              finish with clearer thinking, better craft, and something real to show.
            </p>
          </div>

          <div class="curriculum-grid">
            ${renderItems(
              syllabus,
              (item) => `
                <article class="curriculum-card">
                  <span class="phase">${item.week}</span>
                  <h3>${item.title}</h3>
                  <p>${item.text}</p>
                </article>
              `,
            )}
          </div>
        </section>

        <section>
          <div class="mentor-layout">
            <aside class="panel mentor-card">
              <p class="eyebrow">Support system</p>
              <h2 class="section-title">You learn faster when someone reviews the work.</h2>
              <p>
                Every cohort includes mentor office hours, async feedback, and accountability
                prompts that keep learners moving even during busy weeks.
              </p>
              <ul>
                <li>Twice-weekly feedback windows</li>
                <li>Capstone rehearsal with communication coaching</li>
                <li>Resource vault with copy, UI, and prompt templates</li>
              </ul>
            </aside>

            <div class="quotes-grid">
              ${renderItems(
                testimonials,
                (item) => `
                  <article class="quote-card">
                    <p>${item.quote}</p>
                    <footer>
                      <strong>${item.name}</strong>
                      <span>${item.role}</span>
                    </footer>
                  </article>
                `,
              )}
            </div>
          </div>
        </section>

        <section id="pricing">
          <div class="pricing-layout">
            <article class="price-card">
              <p class="eyebrow">Cohort pricing</p>
              <h3>One guided program. Everything you need to launch confidently.</h3>
              <div class="price-line">
                <span class="price">Rs. 7,499</span>
                <span class="mini-note">one-time for the full 12-week cohort</span>
              </div>
              <p>
                Ideal for students, career switchers, and creators who want structure, mentor
                support, and a finished capstone they can present publicly.
              </p>

              <ul class="perk-list">
                ${renderItems(perks, (perk) => `<li>${perk}</li>`)}
              </ul>
            </article>

            <aside class="cta-panel" id="enroll">
              <h3>Applications close this Friday.</h3>
              <p>
                Claim a spot in the next fictional cohort and start building a body of work
                that looks intentional, modern, and ready to share.
              </p>
              <a class="btn btn-primary" href="#top">Apply for the next batch</a>
            </aside>
          </div>
        </section>
      </main>

      <footer class="footer">
        <span>SkillGuru Sprint School</span>
        <span>Fictional learning brand for your landing page assignment</span>
      </footer>
    </div>
  </div>
`;

document.head.insertAdjacentHTML("beforeend", `<style>${styles}</style>`);
document.getElementById("root").innerHTML = markup;
