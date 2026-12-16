const DEMO_STORAGE_KEY = "doraai_demo_websites";

export const isDemoBackend = () => !import.meta.env.VITE_SERVER_URL;

export const createDemoUser = () => ({
  _id: "demo-user",
  name: "Demo User",
  email: "demo@doraai.app",
  avatar: "",
  credits: 100,
  plan: "free",
});

const readWebsites = () => {
  try {
    const raw = localStorage.getItem(DEMO_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const writeWebsites = (websites) => {
  localStorage.setItem(DEMO_STORAGE_KEY, JSON.stringify(websites));
};

const escapeHtml = (str) =>
  String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const buildDemoHtml = (prompt) => {
  const safePrompt = escapeHtml(prompt.trim() || "Modern AI Startup");
  const shortTitle = escapeHtml(prompt.trim().slice(0, 48) || "Dora AI Site");
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${shortTitle}</title>
  <style>
    * { box-sizing: border-box; margin: 0; padding: 0; }
    body { font-family: system-ui, -apple-system, sans-serif; background: #07070c; color: #f4f4f5; line-height: 1.6; }
    header { display: flex; justify-content: space-between; align-items: center; padding: 1.25rem 6%; border-bottom: 1px solid rgba(255,255,255,0.1); position: sticky; top: 0; background: rgba(7,7,12,0.88); backdrop-filter: blur(12px); }
    .brand { font-weight: 700; font-size: 1.15rem; background: linear-gradient(90deg, #a78bfa, #60a5fa); -webkit-background-clip: text; color: transparent; }
    nav { display: flex; gap: 1rem; flex-wrap: wrap; }
    nav button { background: transparent; border: 0; color: #a1a1aa; cursor: pointer; font-size: 0.95rem; padding: 0.35rem 0.7rem; border-radius: 0.5rem; transition: 0.2s; }
    nav button.active, nav button:hover { color: #fff; background: rgba(255,255,255,0.08); }
    main { max-width: 1100px; margin: 0 auto; padding: 3rem 6%; }
    .page { display: none; }
    .page.active { display: block; animation: fadeIn 0.25s ease; }
    @keyframes fadeIn { from { opacity: 0; transform: translateY(6px); } to { opacity: 1; transform: translateY(0); } }
    .hero { text-align: center; padding: 3rem 0; }
    .hero h1 { font-size: clamp(2rem, 5vw, 3.5rem); line-height: 1.15; margin-bottom: 1rem; }
    .hero p { color: #a1a1aa; max-width: 640px; margin: 0 auto 2rem; }
    .cta { display: inline-block; padding: 0.85rem 1.75rem; border-radius: 0.75rem; background: linear-gradient(90deg, #6366f1, #8b5cf6); color: #fff; border: 0; font-weight: 600; cursor: pointer; }
    .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 1.25rem; margin-top: 2.5rem; }
    .card { padding: 1.5rem; border-radius: 1rem; background: rgba(255,255,255,0.04); border: 1px solid rgba(255,255,255,0.1); }
    .card h3 { margin-bottom: 0.5rem; }
    .card p { color: #a1a1aa; font-size: 0.92rem; }
    form { max-width: 520px; display: grid; gap: 1rem; margin-top: 1.5rem; }
    input, textarea { width: 100%; padding: 0.8rem 1rem; border-radius: 0.75rem; border: 1px solid rgba(255,255,255,0.15); background: rgba(255,255,255,0.05); color: #fff; }
    #formStatus { color: #34d399; font-size: 0.9rem; }
  </style>
</head>
<body>
  <header>
    <div class="brand">${shortTitle}</div>
    <nav>
      <button class="active" data-page="home">Home</button>
      <button data-page="about">About</button>
      <button data-page="services">Services</button>
      <button data-page="contact">Contact</button>
    </nav>
  </header>
  <main>
    <section id="home" class="page active">
      <div class="hero">
        <h1>${safePrompt}</h1>
        <p>Crafted responsively with clean layout, modern typography, and interactive navigation.</p>
        <button class="cta" data-page="contact">Get Started</button>
      </div>
      <div class="grid">
        <div class="card"><h3>Fast Performance</h3><p>Lightweight single-file architecture built for instant loading.</p></div>
        <div class="card"><h3>Responsive Design</h3><p>Adapts seamlessly across mobile, tablet, and desktop screens.</p></div>
        <div class="card"><h3>Interactive UI</h3><p>Smooth transitions and interactive client-side page switching.</p></div>
      </div>
    </section>
    <section id="about" class="page">
      <h2>About This Project</h2>
      <p style="margin-top:1rem;color:#a1a1aa;">Generated for: ${safePrompt}. Edit the HTML directly in the code panel or describe updates in chat.</p>
    </section>
    <section id="services" class="page">
      <h2>Features &amp; Services</h2>
      <div class="grid">
        <div class="card"><h3>Design System</h3><p>Balanced dark theme with high-contrast typography.</p></div>
        <div class="card"><h3>Custom Sections</h3><p>Easily extend sections or customize colors and copy.</p></div>
      </div>
    </section>
    <section id="contact" class="page">
      <h2>Contact Us</h2>
      <form id="contactForm">
        <input type="text" placeholder="Your name" required />
        <input type="email" placeholder="Your email" required />
        <textarea rows="4" placeholder="Tell us about your project" required></textarea>
        <button class="cta" type="submit">Send Message</button>
        <div id="formStatus"></div>
      </form>
    </section>
  </main>
  <script>
    const buttons = document.querySelectorAll('[data-page]');
    const pages = document.querySelectorAll('.page');
    buttons.forEach((btn) => {
      btn.addEventListener('click', () => {
        const target = btn.getAttribute('data-page');
        pages.forEach((p) => p.classList.toggle('active', p.id === target));
        document.querySelectorAll('nav button').forEach((b) => b.classList.toggle('active', b.getAttribute('data-page') === target));
      });
    });
    document.getElementById('contactForm').addEventListener('submit', (e) => {
      e.preventDefault();
      document.getElementById('formStatus').textContent = 'Thanks! Your message was received.';
      e.target.reset();
    });
  </script>
</body>
</html>`;
};

export const demoGenerateWebsite = (prompt, currentCredits = 100) => {
  if (currentCredits < 10) {
    throw new Error("You have not enough credits to generate a website");
  }
  const websites = readWebsites();
  const id = `demo_${Date.now()}`;
  const now = new Date().toISOString();
  const code = buildDemoHtml(prompt);
  const website = {
    _id: id,
    title: prompt.trim().slice(0, 60) || "Untitled Website",
    latestCode: code,
    conversation: [
      { role: "user", content: prompt },
      { role: "ai", content: "Generated a responsive starter website in Demo Mode." },
    ],
    deployed: false,
    deployUrl: "",
    slug: "",
    updatedAt: now,
  };
  writeWebsites([website, ...websites]);
  return { websiteId: id, remainingCredits: currentCredits - 10 };
};

export const demoGetAllWebsites = () => readWebsites();

export const demoGetWebsiteById = (id) => {
  const site = readWebsites().find((w) => w._id === id);
  if (!site) throw new Error("Website not found");
  return site;
};

export const demoGetWebsiteBySlug = (slug) => {
  const site = readWebsites().find((w) => w.slug === slug);
  if (!site) throw new Error("Website not found");
  return site;
};

export const demoUpdateWebsite = (id, prompt, currentCredits = 100) => {
  if (currentCredits < 5) {
    throw new Error("You have not enough credits to update a website");
  }
  const websites = readWebsites();
  const idx = websites.findIndex((w) => w._id === id);
  if (idx === -1) throw new Error("Website not found");

  const safeNote = escapeHtml(prompt.trim());
  const existing = websites[idx];
  const noteBlock = `\n<!-- Updated: ${safeNote} -->`;
  const updatedCode = existing.latestCode.includes("</main>")
    ? existing.latestCode.replace(
        "</main>",
        `  <section style="margin-top:2rem;padding:1.25rem;border-radius:1rem;background:rgba(99,102,241,0.12);border:1px solid rgba(99,102,241,0.35);"><strong>Latest update:</strong> ${safeNote}</section>\n  </main>`
      )
    : `${existing.latestCode}${noteBlock}`;

  const message = `Applied update in Demo Mode: "${prompt.trim()}"`;
  websites[idx] = {
    ...existing,
    latestCode: updatedCode,
    conversation: [
      ...(existing.conversation || []),
      { role: "user", content: prompt },
      { role: "ai", content: message },
    ],
    updatedAt: new Date().toISOString(),
  };
  writeWebsites(websites);
  return { message, code: updatedCode, remainingCredits: currentCredits - 5 };
};

export const demoDeployWebsite = (id) => {
  const websites = readWebsites();
  const idx = websites.findIndex((w) => w._id === id);
  if (idx === -1) throw new Error("Website not found");

  const existing = websites[idx];
  const slug =
    existing.slug ||
    (existing.title.toLowerCase().replace(/[^a-z0-9]/g, "").slice(0, 40) || "site") +
      existing._id.slice(-5);
  const url = `${window.location.origin}/site/${slug}`;

  websites[idx] = {
    ...existing,
    slug,
    deployed: true,
    deployUrl: url,
    updatedAt: new Date().toISOString(),
  };
  writeWebsites(websites);
  return { url };
};
