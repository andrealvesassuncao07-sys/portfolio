// ===== Edit everything on the page here. =====
// Text formatting: `backticks` = code style, *asterisks* = cyan gradient highlight.
const PORTFOLIO_DATA = {
  handle: "andrewneworld",
  role: "Full-Stack Roblox Systems Engineer",
  headline: "Systems that *scale*. For games of *any genre*.",
  pitch: "Building scalable gameplay loops, economies, UI systems, AI, and real-time netcode for Roblox games of any genre.",
  discord: "andrewneworld",
  skills: ["Luau", "Rojo", "DataStores & Economies", "UI & Minigames", "Monetization", "Netcode & Combat", "AI & Math", "Optimization"],

  // Section headings (the "01 / Reel" numbers stay in index.html).
  sections: {
    reel: "Showcase reel",
    capabilities: "What I build (any genre)",
    systems: "Selected systems",
    rates: "How we'll work",
  },

  // icon: one of database, coin, layout, users, spline, bolt
  capabilities: [
    { icon: "database", title: "DataStores & Player Economies", text: "Session-locked saving, inventories, trading, rebirths, leaderboards, and progression loops." },
    { icon: "coin", title: "Monetization & Live-Ops", text: "Idempotent `ProcessReceipt` dev products, gamepasses, RNG crates/gacha reels, and daily rewards." },
    { icon: "layout", title: "UI/UX & Custom Minigames", text: "Responsive data-driven menus, interactive maps, timing/lockpick minigames, and smooth tweened HUDs." },
    { icon: "users", title: "Multiplayer & Matchmaking", text: "`ReserveServer` lobbies, party/squad scaling, cross-server flows, and anti-exploit validation." },
    { icon: "spline", title: "AI, Math & Procedural Systems", text: "Custom state machines, pathfinding, spline/CFrame math, and performance-safe entity scaling." },
    { icon: "bolt", title: "Real-Time Combat & VFX", text: "Server-authoritative hitboxes, ping compensation, state cancels, and layered client-side VFX." },
  ],

  showcaseNote: "Featured footage is from my flagship action project. The underlying architecture transfers cleanly to simulators, tycoons, horror, lobby games, and custom frameworks.",

  available: true, // true = pulsing "Available for commissions", false = "Currently booked"
  clock: { label: "Porto / WET", timeZone: "Europe/Lisbon" }, // IANA time zone name

  // Showcase reel (vertical 9:16). Plays the local file until reelUrl is filled in.
  // To host it on YouTube instead: paste any link (watch, youtu.be, embed, shorts) into reelUrl. Nothing else to change.
  reelUrl: "",
  reel: {
    video: "assets/clips/reel_web.mp4", // "" (with no reelUrl) shows the placeholder
    poster: "assets/clips/reel_poster.jpg",
    length: "1:33", // typed by hand; also used in the hero button
    text: "Worlds, combat, UI and boss fights from my flagship project, in one vertical cut.",
    stats: [
      { value: "5", label: "Distinct zones" },
      { value: "2", label: "Custom bosses" },
      { value: "26+", label: "Cybernetic items" },
    ],
    // Click-to-jump list. at = seconds into the reel.
    chapters: [
      { at: 8.5, label: "Worlds & Lighting" },
      { at: 16, label: "Systems & UI" },
      { at: 23.3, label: "Combat & Stealth" },
      { at: 35.5, label: "Boss AI & VFX" },
      { at: 52.8, label: "Highlights" },
    ],
  },

  // Set true once your .mp4s are in assets/clips/. While false, no clip is requested (no 404s), all show placeholders.
  // Any clip still missing after that falls back to its placeholder too.
  clipsAdded: true,

  // Card previews play their own audio, louder the closer a card is to the screen centre and the mouse.
  // 0 = silent cards, 1 = full volume. The navbar 🔊/🔇 button mutes everything.
  cardVolume: 0.45,

  // categories drive the filter tabs (tab order = order of first appearance below).
  // poster = still shown until the clip loads (also behind the full video).
  // clip = short card preview (audio optional, see cardVolume). fullVideo = long version with audio, loaded only when the card is clicked
  // (empty = modal plays the preview). fullLength is the badge text, typed by hand so the page never preloads the full file.
  // Card face shows title, hook and pills only. tag, bullets, stack and code appear in the click-to-open modal.
  // featured: true = wide bento card. code: optional Luau shown in the modal ("" hides the tab).
  projects: [
    {
      clip: "assets/clips/01-combat-framework.mp4",
      poster: "assets/clips/01-combat-framework_poster.jpg",
      fullVideo: "assets/clips/01-combat-framework_full.mp4",
      fullLength: "0:40",
      tag: "Flagship · CyberFight / AniVerse",
      title: "Combat & Stealth Systems",
      hook: "Tight melee, parries and silent takedowns that feel instant and fair for every player.",
      pills: ["Parries & Dodges", "Stealth Takedowns", "Lag-Fair Hits"],
      categories: ["Netcode & Gameplay"],
      featured: true,
      bullets: [
        "Server-authoritative validation for every action: hits, dodges, cooldowns and state cancels",
        "Client prediction with server reconciliation so input feels instant",
        "Ping compensation that registers hits where the player saw them",
        "Stealth takedowns, parry and dodge windows run through the same validated combat state machine",
      ],
      stack: ["Luau", "Server Authority", "Client Prediction", "State Machines"],
      code: `
-- Server: validate a client's hit claim against the target's rewound position
local MAX_RANGE = 7
local MAX_REWIND = 0.25

local function validateHit(attacker: Player, target: Model, sentAt: number): boolean
    local root = attacker.Character and attacker.Character.PrimaryPart
    if not root then
        return false
    end

    local rewind = math.clamp(workspace:GetServerTimeNow() - sentAt, 0, MAX_REWIND)
    local pastPosition = PositionHistory.sample(target, rewind)
    return pastPosition ~= nil and (root.Position - pastPosition).Magnitude <= MAX_RANGE
end`,
    },
    {
      clip: "assets/clips/02-boss-ai.mp4",
      poster: "assets/clips/02-boss-ai_poster.jpg",
      fullVideo: "assets/clips/02-boss-ai_full.mp4",
      fullLength: "0:54",
      tag: "Crimson Centipede · BASTION · Enemy AI",
      title: "Custom Boss Fights & AI",
      hook: "Two cinematic bosses plus regular enemies that fight back, with attacks players learn to read.",
      pills: ["2 Unique Bosses", "Enemy NPC AI", "Telegraphed Attacks"],
      categories: ["AI & Math"],
      featured: true,
      bullets: [
        "14-segment spline body moved in one `BulkMoveTo` call per frame, with surface wall-crawling",
        "Multi-phase state-machine AI with posture, stagger and attack tokens",
        "Velocity-predicted projectiles that lead moving targets",
        "BASTION mech boss with ground-zone telegraphs before every slam and charge",
        "Regular enemy NPCs run their own combat AI: they close distance, swing and react to hits",
      ],
      stack: ["Luau", "CFrame Math", "BulkMoveTo", "State Machines"],
      code: `
-- Each segment trails the one ahead; the whole body moves in one BulkMoveTo call
local SPACING, FOLLOW = 4, 0.35
local cframes = table.create(#segments)

RunService.Heartbeat:Connect(function()
    local lead = head.CFrame
    for i, segment in segments do
        local goal = lead * CFrame.new(0, 0, SPACING)
        cframes[i] = segment.CFrame:Lerp(CFrame.lookAt(goal.Position, lead.Position), FOLLOW)
        lead = cframes[i]
    end
    workspace:BulkMoveTo(segments, cframes, Enum.BulkMoveMode.FireCFrameChanged)
end)`,
    },
    {
      clip: "assets/clips/03-cybernetics-vfx.mp4",
      poster: "assets/clips/03-cybernetics-vfx_poster.jpg",
      fullVideo: "assets/clips/03-cybernetics-vfx_full.mp4",
      fullLength: "0:32",
      tag: "Abilities & VFX",
      title: "VFX & Abilities",
      hook: "Flashy, readable abilities with layered effects that stay smooth on any device.",
      pills: ["Ability Kits", "Impact Frames", "Smooth VFX"],
      categories: ["Netcode & Gameplay"],
      bullets: [
        "Layered client-side VFX (afterimages, bursts, slash trails) driven by one replicated cast event",
        "Impact frames and hit-stop timed on the client at 60 fps, kept off the server",
        "Ability kits defined as data, so new skills ship without new code",
      ],
      stack: ["Luau", "Client VFX", "RemoteEvents", "Config Registries"],
      code: "",
    },
    {
      clip: "assets/clips/04-multiplayer-liveops.mp4",
      poster: "assets/clips/04-multiplayer-liveops_poster.jpg",
      fullVideo: "assets/clips/04-multiplayer-liveops_full.mp4",
      fullLength: "0:45",
      tag: "Hub, Economy & Cybernetics",
      title: "UI, Upgrades, Models & Game Systems",
      hook: "Upgrades you can see on your character, boss loot, shops and minigames that keep players coming back.",
      pills: ["Upgrades & 3D Models", "Boss Loot & Crates", "Shops & Minigames"],
      categories: ["UI & Economy"],
      bullets: [
        "Modular cybernetics registry: 26+ items across 5 slots, previewed and equipped as 3D models on the character",
        "Saved loadouts with dynamic `CyberColor` and priority/conflict rules",
        "Boss loot drops with rarity-coloured crates granted server-side",
        "RNG crate spins, idempotent `ProcessReceipt` dev products and gamepasses",
        "Interactive map UI and timing/lockpick/gym minigames with tweened HUDs",
        "`ReserveServer` lobbies and session-locked DataStore profiles with Rank C–SSS progression",
      ],
      stack: ["Luau", "MarketplaceService", "DataStores", "TeleportService", "UI"],
      code: `
-- Idempotent receipts: a retried purchase never grants twice
MarketplaceService.ProcessReceipt = function(receipt)
    local profile = Profiles.get(receipt.PlayerId)
    if not profile then
        return Enum.ProductPurchaseDecision.NotProcessedYet
    end

    if not profile.Data.Receipts[receipt.PurchaseId] then
        Products[receipt.ProductId](profile)
        profile.Data.Receipts[receipt.PurchaseId] = true
    end
    return Enum.ProductPurchaseDecision.PurchaseGranted
end`,
    },
    {
      clip: "assets/clips/05-architecture-pipeline.mp4",
      poster: "assets/clips/05-architecture-pipeline_poster.jpg",
      fullVideo: "assets/clips/05-architecture-pipeline_full.mp4",
      fullLength: "0:46",
      tag: "Worlds & Lighting",
      title: "Worlds, Interiors & Lighting",
      hook: "Distinct districts and lit interiors, each with its own mood, built to run smoothly.",
      pills: ["Per-Zone Lighting", "Level Design", "Optimized Worlds"],
      categories: ["Architecture"],
      bullets: [
        "Dynamic per-zone lighting & atmosphere: fog, colour and ambience shift as players cross between districts",
        "Lit interiors (neon lobbies, warehouses, the arena pit) with hand-placed light sources",
        "Level design across a neon city, desert, sunken ruins, snow district and fight colosseum",
        "World optimization: Blender-to-Roblox assets, streaming-friendly layouts and MicroProfiler audits",
        "Rojo + Rokit + Git workflow in VS Code with modular Luau",
      ],
      stack: ["Lighting & Atmosphere", "StreamingEnabled", "Blender", "Rojo", "MicroProfiler"],
      code: "",
    },
  ],

  services: ["Full Game Systems & Loops", "UI, Economy & Monetization", "Custom Gameplay, AI & Combat"],
  process: [
    { title: "Scope & Quote", text: "Send the brief on Discord. You get scope, milestones, price and ETA before anything starts." },
    { title: "Milestone Build & Video Proof", text: "Each milestone ships with an in-game video of it working before it's paid." },
    { title: "Delivery & Support", text: "Clean Rojo project or place file, setup notes, and a bug-fix window." },
  ],
  payment: "EUR (PayPal) · Per feature list, milestones for long-term",
  timezone: "WET / GMT+0 (Portugal)",
  tos: [
    { title: "Payment split", text: "50% upfront, 50% on delivery. Larger jobs are split into milestones, each paid before the next starts." },
    { title: "Revisions", text: "Up to 2 revision rounds per milestone within the agreed scope. New features are quoted separately." },
    { title: "Bug-fix window", text: "14 days of free fixes for bugs in delivered code after final delivery." },
    { title: "Ownership", text: "Full rights transfer on final payment. Work may be shown in my portfolio unless you ask for an NDA." },
  ],

  ctaHeadline: "Have a game that needs its systems *built right*?",
  // Leave any link "" to hide it.
  links: {
    "Roblox Profile": "",
    "DevForum": "",
    "Talent Hub": "",
    "GitHub": "",
    "YouTube": "",
  },
};

// ===== Rendering =====
const D = PORTFOLIO_DATA;
const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
const fmt = (s) => esc(s).replace(/`([^`]+)`/g, "<code>$1</code>").replace(/\*([^*]+)\*/g, '<em class="grad">$1</em>');
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover) and (pointer: fine)").matches && !reduceMotion;
const EASE = "cubic-bezier(.22, 1, .36, 1)";

// Minimal Luau highlighter: comments, strings, keywords, numbers, Capitalized names (types/services).
const LUAU = /(--.*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(local|function|end|if|then|else|elseif|for|in|do|while|repeat|until|return|break|continue|not|and|or|nil|true|false|type|export)\b|\b(\d+(?:\.\d+)?)\b|\b([A-Z]\w*)\b/g;
const luau = (src) =>
  // named entities (not &#60;) so the number pattern can't match inside them; quotes stay raw for the string pattern
  src.replace(/[&<>]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[c])
     .replace(LUAU, (m, c, s, k, n) => `<span class="tk-${c ? "c" : s ? "s" : k ? "k" : n ? "n" : "t"}">${m}</span>`);
console.assert(
  luau('local x = "a<b" < 2 -- hi') ===
    '<span class="tk-k">local</span> x = <span class="tk-s">"a&lt;b"</span> &lt; <span class="tk-n">2</span> <span class="tk-c">-- hi</span>',
  "luau highlighter"
);

$$("[data-bind]").forEach((el) => (el.textContent = D[el.dataset.bind]));
$("#headline").innerHTML = fmt(D.headline);
$("#cta-headline").innerHTML = fmt(D.ctaHeadline);
document.title = `${D.handle} — Roblox Systems Engineer`;
$('meta[name="description"]').content = D.pitch;
$("#year").textContent = new Date().getFullYear();
$("#skills").innerHTML = D.skills.map((s) => `<li>${esc(s)}</li>`).join("");
$$("[data-section]").forEach((el) => (el.textContent = D.sections[el.dataset.section]));
$("#showcase-note").textContent = D.showcaseNote;

// Capabilities (24px stroke icons)
const ICONS = {
  database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  coin: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2s1.3 1.7 3 2 3 .9 3 2-1.3 2-3 2c-1.3 0-2.4-.5-3-1.5M12 6v2m0 8v2"/>',
  layout: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  users: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.5 3.4-5.5 6.5-5.5s5.7 2 6.5 5.5"/><circle cx="17" cy="9" r="2.5"/><path d="M17.5 14.5c2.3.3 3.6 2 4 4.5"/>',
  spline: '<path d="M4 19C8 5 16 19 20 5"/><circle cx="4" cy="19" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="20" cy="5" r="1.8"/>',
  bolt: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
};
$("#capabilities-grid").innerHTML = D.capabilities.map((c, i) => `
  <article class="cap reveal" style="--d:${(i % 3) * 90}ms">
    <span class="cap-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[c.icon] || ""}</svg></span>
    <h3>${esc(c.title)}</h3>
    <p>${fmt(c.text)}</p>
  </article>`).join("");

// Status + live clock
const statusText = D.available ? "Available for commissions" : "Currently booked";
$("#status").textContent = statusText;
$("#status").classList.toggle("open", D.available);
let timeFmt;
try {
  timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit", timeZone: D.clock.timeZone });
} catch {
  timeFmt = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" }); // bad timeZone: fall back to visitor's local time
}
const tick = () => ($("#clock").textContent = `${D.clock.label} • ${timeFmt.format(new Date())}`);
tick();
setInterval(tick, 10_000);

// Reel: YouTube embed if reelUrl is set, otherwise the local 9:16 file (nothing but the poster loads until play)
const R = D.reel;
const ytId = (D.reelUrl.match(/(?:youtu\.be\/|v=|embed\/|shorts\/)([\w-]{11})/) || [])[1];
const placeholder = (title, sub) => `<div class="placeholder"><span class="scan"></span><strong>${title}</strong>${esc(sub)}</div>`;
const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, "0")}`;
const reelFrame = $("#reel-frame");
const ytEmbed = (at) => `<iframe src="https://www.youtube-nocookie.com/embed/${ytId}?rel=0${at === undefined ? "" : `&autoplay=1&start=${Math.floor(at)}`}" title="Showcase reel" loading="lazy"
  allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
const reelPlaceholder = () => (reelFrame.innerHTML = placeholder("REEL COMING SOON", "set reel.video or reelUrl in PORTFOLIO_DATA"));
$("#reel-cta").textContent = `Watch ${R.length} Reel`;
$("#reel-text").textContent = R.text;
$("#reel-stats").innerHTML = R.stats.map((s) => `<div><dd>${esc(s.value)}</dd><dt>${esc(s.label)}</dt></div>`).join("");
$("#reel-chapters").innerHTML = R.chapters.map((c) =>
  `<li><button type="button" data-at="${+c.at}"><time>${clock(c.at)}</time>${esc(c.label)}</button></li>`).join("");
if (R.poster) $("#reel-stage").style.setProperty("--poster", `url("${R.poster}")`);

let reelVideo = null;
let playReel = (at) => ytId && (reelFrame.innerHTML = ytEmbed(at));
if (ytId) reelFrame.innerHTML = ytEmbed();
else if (!R.video) reelPlaceholder();
else {
  reelFrame.innerHTML = `
    <video src="${esc(R.video)}" poster="${esc(R.poster)}" preload="none" playsinline></video>
    <button class="reel-play" type="button" aria-label="Play showcase reel, ${esc(R.length)}">
      <span class="reel-play-icon"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg></span>
      <span class="reel-play-meta">Play reel · ${esc(R.length)}</span>
    </button>`;
  reelVideo = $("video", reelFrame);
  const chapterBtns = $$("#reel-chapters button");
  playReel = (at) => {
    if (!reelVideo) return;
    const seek = () => at !== undefined && (reelVideo.currentTime = at);
    if (!reelVideo.controls) reelVideo.muted = !Sound.on; // first play follows the navbar toggle, then the player's own controls
    reelVideo.controls = true;
    reelFrame.classList.add("started");
    reelVideo.readyState ? seek() : reelVideo.addEventListener("loadedmetadata", seek, { once: true });
    reelVideo.play().catch(() => {});
  };
  $(".reel-play", reelFrame).addEventListener("click", () => { playReel(); reelVideo.focus(); });
  reelVideo.addEventListener("timeupdate", () => {
    const now = R.chapters.findLastIndex((c) => reelVideo.currentTime >= c.at - 0.05);
    chapterBtns.forEach((b, i) => b.toggleAttribute("aria-current", i === now));
  });
  // Finished: back to the poster and play button instead of a black last frame.
  reelVideo.addEventListener("ended", () => {
    if (document.fullscreenElement) document.exitFullscreen();
    reelVideo.controls = false;
    reelVideo.load();
    reelFrame.classList.remove("started");
    chapterBtns.forEach((b) => b.removeAttribute("aria-current"));
  });
  reelVideo.addEventListener("error", () => { reelVideo = null; reelPlaceholder(); });
  // Scrolled well away: pause, so it never plays over the card previews.
  new IntersectionObserver(([e]) => !e.isIntersecting && document.pictureInPictureElement !== reelVideo && reelVideo?.pause()).observe(reelFrame);
}
$("#reel-chapters").addEventListener("click", (e) => {
  const b = e.target.closest("[data-at]");
  if (!b) return;
  playReel(+b.dataset.at);
  if (innerWidth <= 920) reelFrame.scrollIntoView({ block: "center", behavior: reduceMotion ? "auto" : "smooth" });
});

// Bento cards
const clipName = (p) => p.clip.split("/").pop();
$("#projects").innerHTML = D.projects.map((p, i) => `
  <article class="card frame reveal${p.featured ? " featured" : ""}" style="--d:${(i % 3) * 90}ms" data-i="${i}"
           data-cats="${esc(p.categories.join("|"))}" tabindex="0" role="button" aria-label="View ${esc(p.title)} details">
    <span class="glow"></span><span class="sheen"></span>
    <div class="media${D.clipsAdded ? "" : " missing"}">
      <video ${D.clipsAdded ? `src="${esc(p.clip)}"` : ""} poster="${esc(p.poster || "")}" muted loop playsinline preload="none"></video>
      ${placeholder("CLIP PENDING", clipName(p))}
      <span class="badge">${p.fullVideo && p.fullLength ? `Full clip: ${esc(p.fullLength)}` : "Preview"}</span>
    </div>
    <div class="card-body">
      <h3>${esc(p.title)}</h3>
      <p class="hook">${fmt(p.hook)}</p>
      <ul class="tags">${(p.pills || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      <span class="more">${p.fullVideo ? "View full showcase" : "View details"}</span>
    </div>
  </article>`).join("");

const cards = $$(".card");
const videos = cards.map((c) => $("video", c));
videos.forEach((v) => {
  const missing = () => v.parentElement.classList.add("missing");
  v.addEventListener("error", missing);
  if (v.error) missing();
});
// Only play clips that are on screen.
if (D.clipsAdded && !reduceMotion) {
  const playIO = new IntersectionObserver((entries) =>
    entries.forEach((e) => (e.isIntersecting ? e.target.play().catch(() => {}) : e.target.pause())));
  videos.forEach((v) => playIO.observe(v));
}

// Sliding pill shared by nav + filter tabs
const movePill = (pill, el) => {
  pill.style.opacity = el ? 1 : 0;
  if (el) {
    pill.style.width = `${el.offsetWidth}px`;
    pill.style.transform = `translateX(${el.offsetLeft}px)`;
  }
};

// Filter tabs (FLIP so remaining cards glide into place)
const cats = ["All", ...new Set(D.projects.flatMap((p) => p.categories))];
const filters = $("#filters");
filters.innerHTML = `<span class="pill" aria-hidden="true"></span>` +
  cats.map((c, i) => `<button type="button" aria-pressed="${i === 0}">${esc(c)}</button>`).join("");
const filterPill = $(".pill", filters);
const grid = $("#projects");

const applyFilter = (cat) => {
  const before = new Map(cards.map((c) => [c, c.getBoundingClientRect()]));
  grid.classList.toggle("filtered", cat !== "All");
  cards.forEach((c) => (c.hidden = cat !== "All" && !c.dataset.cats.split("|").includes(cat)));
  if (reduceMotion) return;
  cards.forEach((c) => {
    if (c.hidden) return;
    const a = before.get(c), b = c.getBoundingClientRect();
    if (!a.width) return c.animate([{ opacity: 0, transform: "scale(.96)" }, { opacity: 1, transform: "none" }], { duration: 450, easing: EASE });
    c.animate([
      { transformOrigin: "top left", transform: `translate(${a.left - b.left}px, ${a.top - b.top}px) scale(${a.width / b.width}, ${a.height / b.height})` },
      { transformOrigin: "top left", transform: "none" },
    ], { duration: 550, easing: EASE });
  });
};
filters.addEventListener("click", (e) => {
  const btn = e.target.closest("button");
  if (!btn) return;
  $$("button", filters).forEach((b) => b.setAttribute("aria-pressed", b === btn));
  movePill(filterPill, btn);
  applyFilter(btn.textContent);
});

// Card hover: cursor-tracked border glow + subtle 3D tilt
if (finePointer) {
  cards.forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left, y = e.clientY - r.top;
      card.style.setProperty("--x", `${x}px`);
      card.style.setProperty("--y", `${y}px`);
      card.style.transform = `perspective(1100px) rotateX(${(0.5 - y / r.height) * 4}deg) rotateY(${(x / r.width - 0.5) * 4}deg)`;
    });
    card.addEventListener("pointerleave", () => (card.style.transform = ""));
  });
  $$(".magnetic").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.2}px, ${(e.clientY - r.top - r.height / 2) * 0.3}px)`;
    });
    b.addEventListener("pointerleave", () => (b.style.transform = ""));
  });
  const spot = $(".spotlight");
  addEventListener("pointermove", (e) => (spot.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`), { passive: true });
}

// Modal: video + breakdown + optional Luau peek
const modal = $("#modal");
const openProject = (i) => {
  const p = D.projects[i];
  const hasClip = D.clipsAdded && !$(".media", cards[i]).classList.contains("missing");
  modal.innerHTML = `
    <button class="modal-close" data-close aria-label="Close">&times;</button>
    <div class="modal-media loading">${hasClip
      ? `<video src="${esc(p.fullVideo || p.clip)}" poster="${esc(p.poster || "")}" controls autoplay playsinline></video>`
      : placeholder("CLIP PENDING", clipName(p))}</div>
    <div class="modal-body">
      <p class="label">${esc(p.tag)}</p>
      <h3>${esc(p.title)}</h3>
      <p class="hook">${fmt(p.hook)}</p>
      ${p.code ? `<div class="tabs"><button type="button" data-tab="0" aria-pressed="true">Breakdown</button><button type="button" data-tab="1" aria-pressed="false">Code / Architecture Peek</button></div>` : ""}
      <div class="panel">
        <ul class="bullets">${p.bullets.map((b) => `<li>${fmt(b)}</li>`).join("")}</ul>
        <ul class="tags">${(p.stack || []).map((s) => `<li>${esc(s)}</li>`).join("")}</ul>
      </div>
      ${p.code ? `<div class="panel" hidden><pre class="code"><code>${luau(p.code.trim())}</code></pre></div>` : ""}
    </div>`;
  const v = $("video", modal);
  if (v) {
    v.muted = !Sound.on;
    const box = v.parentElement;
    const busy = (on) => () => box.classList.toggle("loading", on);
    ["waiting", "loadstart"].forEach((ev) => v.addEventListener(ev, busy(true)));
    ["playing", "canplay", "pause", "error"].forEach((ev) => v.addEventListener(ev, busy(false)));
  } else $(".modal-media", modal).classList.remove("loading");
  reelVideo?.pause();
  modal.showModal();
  modal.scrollTop = 0;
};
cards.forEach((c, i) => {
  c.addEventListener("click", () => openProject(i));
  c.addEventListener("keydown", (e) => (e.key === "Enter" || e.key === " ") && (e.preventDefault(), openProject(i)));
});
// <dialog> closes on Esc natively; a click landing on the dialog element itself is a backdrop click.
modal.addEventListener("click", (e) => {
  if (e.target === modal || e.target.closest("[data-close]")) return modal.close();
  const tab = e.target.closest("[data-tab]");
  if (!tab) return;
  $$("[data-tab]", modal).forEach((t) => t.setAttribute("aria-pressed", t === tab));
  $$(".panel", modal).forEach((panel, n) => (panel.hidden = n !== +tab.dataset.tab));
});
modal.addEventListener("close", () => {
  Sound.close();
  const v = $("video", modal);
  if (v) { v.pause(); v.removeAttribute("src"); v.load(); } // stop audio and cancel the download
  modal.innerHTML = "";
});

// Services, process, info bar, TOS
$("#services").innerHTML = D.services.map((s) => `<li>${esc(s)}</li>`).join("");
$("#process").innerHTML = D.process.map((s, i) => `
  <li class="step frame reveal" style="--d:${i * 120}ms">
    <span class="step-num">0${i + 1}</span>
    <h3>${esc(s.title)}</h3>
    <p>${fmt(s.text)}</p>
  </li>`).join("");
$("#infobar").innerHTML = `
  <div><dt>Payment</dt><dd>${esc(D.payment)}</dd></div>
  <div><dt>Timezone</dt><dd>${esc(D.timezone)}</dd></div>
  <div><dt>Status</dt><dd class="status${D.available ? " open" : ""}">${statusText}</dd></div>`;
$("#tos").innerHTML = D.tos.map((t, i) => `
  <details class="reveal" style="--d:${i * 70}ms"><summary>${esc(t.title)}</summary><p>${fmt(t.text)}</p></details>`).join("");

// Footer links (blank ones hidden)
$("#links").innerHTML = Object.entries(D.links)
  .filter(([, url]) => url.trim())
  .map(([label, url]) => `<li><a href="${esc(url)}" target="_blank" rel="noopener">${esc(label)} ↗</a></li>`)
  .join("");

// Nav: active-section pill
const navLinks = $$(".nav-links a");
const navPill = $(".nav-links .pill");
const sectionIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  const active = navLinks.find((a) => a.hash === `#${e.target.id}`);
  navLinks.forEach((a) => a.classList.toggle("active", a === active));
  movePill(navPill, active);
}), { rootMargin: "-45% 0px -50% 0px" });
["home", "reel", "capabilities", "systems", "rates", "contact"].forEach((id) => sectionIO.observe(document.getElementById(id)));

// Re-measure pills once fonts swap in or the layout resizes.
const refreshPills = () => {
  movePill(filterPill, $('[aria-pressed="true"]', filters));
  movePill(navPill, $(".nav-links a.active"));
};
document.fonts.ready.then(refreshPills);
addEventListener("resize", refreshPills);

// Scroll reveal
const revealIO = new IntersectionObserver((entries) => entries.forEach((e) => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  revealIO.unobserve(e.target);
}), { rootMargin: "0px 0px -8% 0px" });
$$(".reveal").forEach((el) => revealIO.observe(el));

// Copy Discord + toast
const toast = $("#toast");
let toastTimer;
const showToast = (msg) => {
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
};
$$("[data-copy-discord]").forEach((btn) =>
  btn.addEventListener("click", () =>
    navigator.clipboard
      .writeText(D.discord)
      .then(() => showToast(`Copied: ${D.discord}`))
      .catch(() => showToast(`Discord: ${D.discord}`)) // clipboard blocked (e.g. insecure context): still show the tag
  )
);

// ===== Sound: tiny Web Audio UI synth + proximity-mixed card audio =====
// Everything stays muted until the first click/tap/key (browser autoplay rules), then follows the 🔊/🔇 toggle.
const Sound = {
  on: (() => { try { return localStorage.getItem("sound") !== "off"; } catch { return true; } })(),
  unlocked: false, // card audio needs only this; ctx is just for the UI blips
  ctx: null,
  lastHover: 0,
  unlock() {
    if (this.unlocked) return;
    this.unlocked = true;
    try { this.ctx = new (window.AudioContext || window.webkitAudioContext)(); } catch { this.ctx = false; }
  },
  // One short filtered blip: freq (Hz) gliding by `glide`x over `dur` s, starting `at` s from now.
  blip(freq, dur, vol, type = "triangle", glide = 1, at = 0) {
    const c = this.ctx;
    if (!c || !this.on) return;
    if (c.state === "suspended") c.resume();
    const t = c.currentTime + at, o = c.createOscillator(), f = c.createBiquadFilter(), g = c.createGain();
    o.type = type;
    o.frequency.setValueAtTime(freq, t);
    if (glide !== 1) o.frequency.exponentialRampToValueAtTime(freq * glide, t + dur);
    f.type = "lowpass";
    f.frequency.value = 4000;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.connect(f).connect(g).connect(c.destination);
    o.start(t);
    o.stop(t + dur + 0.02);
  },
  hover() {
    const now = performance.now();
    if (now - this.lastHover < 80) return; // fast mouse sweeps don't machine-gun ticks
    this.lastHover = now;
    this.blip(2600, 0.03, 0.02);
  },
  click() {
    this.blip(900, 0.05, 0.05, "square", 0.6);
    this.blip(1800, 0.06, 0.03, "triangle", 1, 0.035);
  },
  close() { this.blip(1100, 0.08, 0.04, "square", 0.45); },
};

const soundBtn = $("[data-sound]");
const paintSound = () => {
  soundBtn.textContent = Sound.on ? "🔊" : "🔇";
  soundBtn.setAttribute("aria-pressed", Sound.on);
  soundBtn.setAttribute("aria-label", Sound.on ? "Mute sound" : "Unmute sound");
};
paintSound();
soundBtn.addEventListener("click", () => {
  Sound.on = !Sound.on;
  try { localStorage.setItem("sound", Sound.on ? "on" : "off"); } catch {}
  paintSound();
});

// First user gesture unlocks audio (these events grant the browser's user activation).
const unlock = () => {
  Sound.unlock();
  ["pointerdown", "keydown", "touchend"].forEach((ev) => removeEventListener(ev, unlock, true));
};
["pointerdown", "keydown", "touchend"].forEach((ev) => addEventListener(ev, unlock, true));

const SOUND_TARGETS = "button, a, summary, .card";
document.addEventListener("pointerover", (e) => {
  const el = e.pointerType === "mouse" && e.target.closest(SOUND_TARGETS);
  if (el && !el.contains(e.relatedTarget)) Sound.hover();
});
document.addEventListener("click", (e) => {
  if (e.target.closest(SOUND_TARGETS) && !e.target.closest("[data-close]")) Sound.click(); // close plays on the dialog's close event
});

// Proximity mix: each card's score = closeness to viewport centre + mouse closeness.
// The leading card keeps its level; the others drop to a faint bed so neighbours never talk over it.
let mouse = null;
addEventListener("pointermove", (e) => (mouse = e.pointerType === "mouse" ? [e.clientX, e.clientY] : null), { passive: true });
document.documentElement.addEventListener("pointerleave", () => (mouse = null));
const levels = videos.map(() => 0);
const proximity = (r) => {
  const centre = Math.max(0, 1 - Math.abs(r.top + r.height / 2 - innerHeight / 2) / (innerHeight * 0.6));
  let near = 0;
  if (mouse) {
    const dx = Math.max(r.left - mouse[0], 0, mouse[0] - r.right), dy = Math.max(r.top - mouse[1], 0, mouse[1] - r.bottom);
    near = Math.max(0, 1 - Math.hypot(dx, dy) / 300);
  }
  return Math.min(1, centre * 0.6 + near * 0.6);
};
console.assert(proximity({ top: innerHeight / 2 - 50, height: 100, left: 0, right: 100 }) === 0.6 && proximity({ top: -5000, height: 10, left: 0, right: 0 }) === 0, "proximity");
const mixCards = () => {
  const live = Sound.on && Sound.unlocked && !modal.open && (!reelVideo || reelVideo.paused);
  const scores = videos.map((v, i) => (live && !v.paused && !cards[i].hidden ? proximity(cards[i].getBoundingClientRect()) : 0));
  const top = Math.max(...scores) || 1;
  const lead = scores.indexOf(top); // ties (cards side by side, no mouse) go to the first card
  videos.forEach((v, i) => {
    const target = D.cardVolume * scores[i] * (scores[i] / top) ** 2 * (i === lead ? 1 : 0.35);
    levels[i] += (target - levels[i]) * 0.1; // ~0.4 s glide at 60 fps
    v.volume = Math.min(1, Math.max(0, levels[i]));
    v.muted = levels[i] < 0.005;
  });
  requestAnimationFrame(mixCards);
};
if (D.clipsAdded) requestAnimationFrame(mixCards);

document.documentElement.classList.add("ready");
