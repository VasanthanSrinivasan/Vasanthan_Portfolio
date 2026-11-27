let AN = 0;
const G = "https://github.com/VasanthanSrinivasan/";

const $ = (s) => document.querySelector(s),
  $$ = (s) => [...document.querySelectorAll(s)];
const P = [
  ["home", "Home"],
  ["about", "About"],
  ["skills", "Skills"],
  ["projects", "Projects"],
  ["iot", "IoT"],
  ["blog", "Blog"],
  ["resume", "Resume"],
  ["contact", "Contact"],
];
$("#nav").innerHTML = P.map(
  ([i, l]) => `<a href="#${i}" data-p="${i}">${l}</a>`,
).join("");
const roles = [
  "Web Designer",
  "Web Developer",
  "MERN Stack Developer",
  "Software Engineer",
  "IoT Engineer",
  "Freelancer",
];
let ri = 0,
  ci = 0,
  dl = 0;
(function t() {
  const w = roles[ri];
  ci += dl ? -1 : 1;
  $("#ty").textContent = w.slice(0, ci);
  let d = dl ? 35 : 80;
  if (!dl && ci == w.length) {
    dl = 1;
    d = 1300;
  } else if (dl && !ci) {
    dl = 0;
    ri = (ri + 1) % roles.length;
    d = 300;
  }
  setTimeout(t, d);
})();
/* generated art: scene per kind, tinted by title */
const H = (s) => [...s].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 360, 7);
function art(t, k) {
  const h = H(t),
    a = `hsl(${h} 80% 45%)`,
    b = `hsl(${(h + 70) % 360} 85% 55%)`,
    id = "g" + ++AN;
  let s = "";
  if (k == "react")
    s =
      [0, 60, 120]
        .map(
          (r) =>
            `<ellipse cx="160" cy="90" rx="70" ry="26" transform="rotate(${r} 160 90)" fill="none" stroke="#fff" stroke-width="2.5" opacity=".85"/>`,
        )
        .join("") + `<circle cx="160" cy="90" r="10" fill="#fff"/>`;
  else if (k == "iot")
    s = `<rect x="105" y="45" width="110" height="90" rx="10" fill="#0008" stroke="#fff" stroke-width="2"/><rect x="140" y="70" width="40" height="40" rx="4" fill="#fff3" stroke="#fff"/><path d="M105 65H60M105 90H50M105 115H60M215 65h50M215 90h60M215 115h50" stroke="#fff" stroke-width="2" fill="none"/><path d="M240 40q25 15 0 30M250 30q40 25 0 50" stroke="#fff" fill="none" stroke-width="2" opacity=".7"/>`;
  else if (k == "car")
    s = `<path d="M50 118l14-30q6-12 20-14h86q16 0 26 14l24 12q14 4 14 18v6H50z" fill="#fff"/><path d="M96 80h50l16 20H88z" fill="#0006"/><circle cx="96" cy="124" r="15" fill="#111" stroke="#fff" stroke-width="4"/><circle cx="214" cy="124" r="15" fill="#111" stroke="#fff" stroke-width="4"/>`;
  else if (k == "bike")
    s = `<circle cx="90" cy="115" r="30" fill="none" stroke="#fff" stroke-width="5"/><circle cx="235" cy="115" r="30" fill="none" stroke="#fff" stroke-width="5"/><path d="M90 115l42-45h55l48 45M132 70l-12-18h-18M187 70l20-22h22M130 100h70" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>`;
  else if (k == "cafe")
    s = `<path d="M105 80h100l-10 58q-2 12-14 12h-52q-12 0-14-12z" fill="#fff"/><path d="M205 90q30 0 30 22t-34 22" fill="none" stroke="#fff" stroke-width="6"/><path d="M130 66q-8-12 0-24M158 66q-8-12 0-24M186 66q-8-12 0-24" stroke="#fff" stroke-width="4" fill="none" stroke-linecap="round" opacity=".8"/>`;
  else if (k == "cloud")
    s = `<circle cx="215" cy="62" r="26" fill="#ffd36b"/><path d="M92 135q-34 0-34-26t30-26q8-26 38-26 30 0 38 26 40-2 40 26t-34 26z" fill="#fff"/>`;
  else if (k == "wrench")
    s = `<g transform="rotate(-40 160 90)"><rect x="150" y="60" width="20" height="100" rx="8" fill="#fff"/><circle cx="160" cy="55" r="26" fill="#fff"/><rect x="152" y="22" width="16" height="30" fill="url(#${id})"/></g><circle cx="238" cy="52" r="20" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="8 6"/>`;
  else if (k == "learn")
    s = `<path d="M160 52q-44-18-96-8v82q52-10 96 8z" fill="#fff"/><path d="M160 52q44-18 96-8v82q-52-10-96 8z" fill="#fff" opacity=".8"/><path d="M80 70h58M80 86h58M182 70h58M182 86h58" stroke="#0004" stroke-width="4"/><path d="M130 30l30-14 30 14-30 14z" fill="#fff"/>`;
  else if (k == "heart")
    s = `<path d="M160 138S96 100 96 66c0-18 14-30 30-30 14 0 26 8 34 22 8-14 20-22 34-22 16 0 30 12 30 30 0 34-64 72-64 72z" fill="#fff"/><path d="M50 98h62l14-26 22 52 16-26h106" stroke="${a}" stroke-width="5" fill="none" stroke-linejoin="round"/>`;
  else if (k == "api")
    s = `<text x="160" y="110" font-size="76" font-family="monospace" fill="#fff" text-anchor="middle">{ }</text><circle cx="60" cy="40" r="6" fill="#fff"/><circle cx="270" cy="140" r="6" fill="#fff"/><path d="M60 40Q160 10 270 140" stroke="#fff" fill="none" stroke-dasharray="4 5"/>`;
  else if (k == "shop")
    s = `<path d="M120 50l-35 22 12 24 18-8v62h70V88l18 8 12-24-35-22q-12 14-30 14t-30-14z" fill="#fff" opacity=".92"/><path d="M120 50q12 14 40 14t40-14" fill="none" stroke="${a}" stroke-width="3"/>`;
  else
    s = `<rect x="50" y="30" width="220" height="120" rx="10" fill="#0007" stroke="#fff" stroke-width="2"/><circle cx="66" cy="44" r="4" fill="#fff"/><circle cx="80" cy="44" r="4" fill="#fff" opacity=".6"/><rect x="66" y="62" width="100" height="12" rx="3" fill="#fff"/><rect x="66" y="82" width="70" height="7" rx="3" fill="#fff" opacity=".6"/><rect x="66" y="104" width="46" height="16" rx="8" fill="#fff"/><rect x="190" y="60" width="64" height="76" rx="8" fill="#fff3" stroke="#fff"/>`;
  return `<svg viewBox="0 0 320 180"><defs><linearGradient id="${id}" x1="0" y1="0" x2="1" y2="1"><stop stop-color="${a}"/><stop offset="1" stop-color="${b}"/></linearGradient></defs><rect width="320" height="180" fill="url(#${id})"/><circle cx="270" cy="20" r="60" fill="#fff" opacity=".1"/><circle cx="30" cy="170" r="70" fill="#000" opacity=".15"/>${s}</svg>`;
}
const pj = [
  [
    "InternFlow",
    "Full-stack online learning management system with course management, learner engagement, JWT login and role-based access control.",
    ["react", "node", "php"],
    "learn",
    ["https://internflow-omega.vercel.app/", G + "InternFlow"],
    ["React.js", "Node.js", "Express.js", "MySQL", "JWT", "RBAC"],
  ],
  [
    "Life Line Blood Bank",
    "Blood bank management for donors, blood inventory and blood requests, with JWT auth, RBAC and a MongoDB Atlas database.",
    ["react", "node"],
    "heart",
    ["https://lifeline-bb-2026.vercel.app/", G + "BLOOD-BANK"],
    ["React.js", "Node.js", "Express.js", "MongoDB Atlas", "JWT", "RBAC"],
  ],
  [
    "AutoCare Pro",
    "Vehicle service center management: service operations, customer management and service records, with role-based access control.",
    ["react"],
    "wrench",
    [
      "https://vehicle-service-center-six.vercel.app/",
      G + "VehicleServiceCenter",
    ],
    ["React.js", "JavaScript", "JSON data storage", "RBAC"],
  ],
  [
    "WeatherPro",
    "Weather app with real-time data and forecasts from the OpenWeather API, user login, search, and a MySQL-backed Express API.",
    ["node", "php"],
    "cloud",
    ["https://weatherpro-xdk9.onrender.com", G + "WeatherPro"],
    ["Node.js", "Express.js", "MySQL", "JWT", "OpenWeather API"],
  ],
  [
    "OTTO Shirts Store",
    "Customized Shopify fashion storefront with collections, detailed listings, themed layouts and improved navigation.",
    ["shopify"],
    "shop",
    ["https://otto-shirts.myshopify.com/"],
    ["Shopify", "Liquid", "HTML5", "CSS3", "JavaScript"],
  ],
  [
    "Yamaha Bike Showroom",
    "Racing and luxury motorcycle showroom page with smooth scrolling, animations and an immersive layout on desktop and mobile.",
    ["web"],
    "bike",
    ["https://yamaha-bike-showroom.vercel.app/", G + "Yamaha-"],
    ["HTML5", "CSS3", "JavaScript", "Bootstrap 5"],
  ],
  [
    "Rolls-Royce Landing Page",
    "Luxury car landing page with premium typography, modern layouts and interactive hover effects.",
    ["web"],
    "car",
    ["https://rolls-royce-seven.vercel.app/", G + "Rolls-Royce"],
    ["HTML5", "CSS3", "Responsive design"],
  ],
  [
    "BrewHaus Cafe and Cakes",
    "Cafe and bakery landing page with a product showcase, gallery, promotions, CSS animations and Bootstrap components.",
    ["web"],
    "cafe",
    [
      "https://brew-haus-cafetaria-and-cakes.vercel.app/",
      G + "BrewHaus-Cafetaria-and-Cakes",
    ],
    ["HTML5", "CSS3", "Bootstrap 5", "JavaScript"],
  ],
];
const SK = [
  [
    "react",
    "React & MERN",
    88,
    "React.js, RBAC dashboards, JWT auth, MongoDB Atlas and Express back ends.",
  ],
  [
    "node",
    "Node & REST APIs",
    85,
    "Express.js, JWT, REST APIs tested in Postman, third-party APIs.",
  ],
  [
    "web",
    "Web design",
    92,
    "HTML5, CSS3, Bootstrap 5, responsive and animated landing pages.",
  ],
  [
    "shopify",
    "Shopify",
    75,
    "Theme customization, collections and e-commerce storefronts.",
  ],
  [
    "php",
    "MySQL & databases",
    80,
    "MySQL and MongoDB data design behind full-stack apps.",
  ],
  [
    "iot",
    "IoT & embedded",
    88,
    "Arduino, ESP32, NodeMCU, Raspberry Pi, Blynk Cloud, MQTT.",
  ],
];
const card = (p) =>
  `<div class="card"><div class="art">${art(p[0], p[3])}</div><div class="bd"><h3>${p[0]}</h3><p>${p[1]}</p>${p[5].map((x) => `<span class="tag">${x}</span>`).join("")}<br><a class="lk" href="${p[4][0]}" target="_blank" rel="noopener">Live site ↗</a>${p[4][1] ? `<a class="lk" href="${p[4][1]}" target="_blank" rel="noopener">Source code</a>` : ""}</div></div>`;
const draw = (f) =>
  ($("#pj").innerHTML = pj
    .filter((p) => f == "all" || p[2].includes(f))
    .map(card)
    .join(""));
$("#fl").innerHTML = [
  ["all", "All"],
  ...SK.filter((s) => s[0] != "php" && s[0] != "iot").map((s) => [s[0], s[1]]),
]
  .map(
    ([i, l], n) =>
      `<button data-f="${i}" class="${n ? "" : "on"}">${l}</button>`,
  )
  .join("");
$("#fl").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  $$("#fl button").forEach((x) => x.classList.toggle("on", x == b));
  draw(b.dataset.f);
};
draw("all");
$("#skg").innerHTML = SK.map(
  ([i, n, v, d]) =>
    `<a class="card sk" href="#skill-${i}"><div class="rg" style="--n:${v};--p:${["#8b5cf6", "#ff5fa2", "#22d3ee", "#ffb86b", "#34d399", "#f472b6"][SK.findIndex((s) => s[0] == i)]}"><i>${v}%</i></div><h3>${n}</h3><p>${d}</p></a>`,
).join("");
const io = [
  [
    "Smart Railway Crossing Safety System",
    "ESP32 detects trains with an ultrasonic sensor, closes the gate with a servo, alerts by GSM and tracks position with GPS. Live data in a Node-RED dashboard over MQTT.",
    ["ESP32", "HC-SR04", "SIM800L", "Neo-6M GPS", "MQTT"],
  ],
  [
    "Crop Stress Detection and Advisory System",
    "Sensor nodes send soil and air data over LoRa to AWS IoT Core. A TensorFlow model flags crop stress and a mobile app advises the farmer.",
    ["Arduino", "Raspberry Pi", "DHT22", "NPK", "LoRa", "AWS IoT"],
  ],
  [
    "Blynk and NodeMCU control projects",
    "Wi-Fi boards that read sensors and switch devices from a phone through Blynk Cloud.",
    ["NodeMCU", "Blynk Cloud"],
  ],
];
$("#io").innerHTML = io
  .map(
    ([h, p, t]) =>
      `<div class="card"><div class="art">${art(h, "iot")}</div><div class="bd"><h3>${h}</h3><p>${p}</p>${t.map((x) => `<span class="tag">${x}</span>`).join("")}</div></div>`,
  )
  .join("");
const ids = P.map((p) => p[0]);
function go() {
  let h = (location.hash || "#home").slice(1),
    act = h,
    nav = h;
  if (h.startsWith("skill-")) {
    const s = SK.find((x) => x[0] == h.slice(6));
    if (s) {
      act = "skillp";
      nav = "skills";
      const m = s[0] == "iot" ? [] : pj.filter((p) => p[2].includes(s[0]));
      $("#skillp").innerHTML =
        `<a href="#skills" style="color:var(--p);text-decoration:none">← All skills</a><h2 style="margin-top:14px">${s[1]}</h2><p class="sub">${s[3]}</p><div class="bar"><i data-w="${s[2]}"></i></div><div class="grid">${s[0] == "iot" ? io.map(([h, p, t]) => `<div class="card"><div class="art">${art(h, "iot")}</div><div class="bd"><h3>${h}</h3><p>${p}</p></div></div>`).join("") : m.length ? m.map(card).join("") : `<p class="sub">Projects with this skill will appear here.</p>`}</div>`;
    } else act = nav = "home";
  } else if (!ids.includes(h)) act = nav = "home";
  $$(".pg").forEach((s) => s.classList.toggle("on", s.id == act));
  $$("nav a").forEach((a) => a.classList.toggle("on", a.dataset.p == nav));
  const w = $("#wipe");
  w.classList.remove("go");
  void w.offsetWidth;
  w.classList.add("go");
  scrollTo(0, 0);
  setTimeout(
    () => $$(".bar i").forEach((i) => (i.style.width = i.dataset.w + "%")),
    200,
  );
}
addEventListener("hashchange", go);
go();
$("#hero").addEventListener("pointermove", (e) => {
  const r = e.currentTarget.getBoundingClientRect();
  $("#cut").style.transform =
    `translate(${((e.clientX - r.left) / r.width) * -18 + 9}px,${((e.clientY - r.top) / r.height) * -10}px)`;
});
$("#cf").onsubmit = (e) => {
  e.preventDefault();
  location.href = `mailto:vasanthansrinivasan2026@gmail.com?subject=${encodeURIComponent($("#s").value || "Portfolio enquiry")}&body=${encodeURIComponent($("#m").value + "\n\n" + $("#n").value + " (" + $("#e").value + ")")}`;
};

/* UX polish: reveal, spotlight, magnetic buttons */
const rvo = new IntersectionObserver(
  (es) =>
    es.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("in");
        rvo.unobserve(e.target);
        setTimeout(() => (e.target.style.transitionDelay = ""), 1000);
      }
    }),
  { threshold: 0.08 },
);
function rev() {
  $$(".card:not(.rv),.tl:not(.rv),details:not(.rv),.fact:not(.rv)").forEach(
    (e, i) => {
      e.classList.add("rv");
      e.style.transitionDelay = (i % 8) * 70 + "ms";
      rvo.observe(e);
    },
  );
}
rev();
addEventListener("hashchange", () => setTimeout(rev, 60));
$("#fl").addEventListener("click", () => setTimeout(rev, 30));
document.addEventListener("pointermove", (e) => {
  const c = e.target.closest && e.target.closest(".card");
  if (c) {
    const r = c.getBoundingClientRect();
    c.style.setProperty("--mx", e.clientX - r.left + "px");
    c.style.setProperty("--my", e.clientY - r.top + "px");
  }
  const b = e.target.closest && e.target.closest(".btn");
  if (b) {
    const r = b.getBoundingClientRect();
    b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.18}px,${(e.clientY - r.top - r.height / 2) * 0.3 - 2}px)`;
  }
});
document.addEventListener("pointerout", (e) => {
  const b = e.target.closest && e.target.closest(".btn");
  if (b) b.style.transform = "";
});
