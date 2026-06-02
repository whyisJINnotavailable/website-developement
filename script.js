/*
  FCITSA Interactive Platform Prototype
  Keeps existing features + redesigns transitions with a smooth, tech-smart feeling.
*/

const loginPage = document.getElementById("loginPage");
const loginCard = document.getElementById("loginCard");
const transitionLayer = document.getElementById("transitionLayer");
const tileReveal = document.getElementById("tileReveal");
const mainApp = document.getElementById("mainApp");
const loginForm = document.getElementById("loginForm");
const loginButton = loginForm.querySelector(".login-btn");
const logoutBtn = document.getElementById("logoutBtn");
const displayName = document.getElementById("displayName");
const userChip = document.getElementById("userChip");
const globalSearch = document.getElementById("globalSearch");
const adminOnlyItems = document.querySelectorAll(".admin-only");
const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const portalIcon = document.getElementById("portalIcon");
const damageOverlay = document.getElementById("damageOverlay");
const toast = document.getElementById("toast");

const state = {
  user: null,
  role: "student",
  activeTab: "events",
  activeEventFilter: "all",
  selectedEventId: null,
  registrations: 128,
  feedbackCount: 34,
  postsCount: 86,
  isAnimatingLogin: false,
  isSwitchingTab: false
};

const demoAccounts = {
  student: { password: "student123", role: "student", displayName: "Student" },
  user: { password: "user123", role: "student", displayName: "Student" },
  admin: { password: "admin123", role: "admin", displayName: "Admin" }
};

const events = [
  {
    id: "ai-night",
    title: "AI x Campus Innovation Night",
    category: "talk",
    categoryLabel: "讲座",
    date: "20 June 2026",
    location: "Main Hall",
    department: "Technology Department",
    deadline: "18 June 2026",
    seats: 42,
    hot: true,
    description: "A showcase night demonstrating how students can use AI tools to build websites, automate workflow, and create project prototypes."
  },
  {
    id: "ctf-mini",
    title: "FCIT Mini CTF Challenge",
    category: "competition",
    categoryLabel: "比赛",
    date: "27 June 2026",
    location: "Computer Lab 1",
    department: "Cybersecurity Team",
    deadline: "23 June 2026",
    seats: 24,
    hot: true,
    description: "A beginner-friendly cybersecurity competition with web, SQL injection, OSINT, and logic challenges."
  },
  {
    id: "volunteer-day",
    title: "Digital Help Desk Volunteer Day",
    category: "volunteer",
    categoryLabel: "志愿",
    date: "4 July 2026",
    location: "FCIT Lobby",
    department: "Student Welfare",
    deadline: "1 July 2026",
    seats: 16,
    hot: false,
    description: "Students help peers solve basic laptop, account, software installation, and campus system issues."
  },
  {
    id: "esports-clash",
    title: "FCITSA E-Sports Clash Royale Cup",
    category: "competition",
    categoryLabel: "比赛",
    date: "11 July 2026",
    location: "Student Lounge",
    department: "Event Department",
    deadline: "7 July 2026",
    seats: 64,
    hot: true,
    description: "A campus e-sports event focusing on strategy, teamwork, and community bonding."
  }
];

let feedbackItems = [
  {
    id: "FB-2026-001",
    category: "学习",
    message: "希望增加 Web Development 实战工作坊。",
    status: "处理中",
    reply: "FCITSA is planning a workshop with senior students."
  },
  {
    id: "FB-2026-002",
    category: "活动建议",
    message: "建议办一次新生组队交流活动。",
    status: "已完结",
    reply: "Included in orientation party planning."
  }
];

let posts = [
  {
    title: "Looking for teammates for Mini CTF",
    tag: "#组队",
    content: "I am new to cybersecurity but interested in joining a team. Anyone wants to form a beginner group?",
    author: "Alex",
    likes: 12,
    comments: 5
  },
  {
    title: "Second-hand Java textbook available",
    tag: "#二手书",
    content: "Selling one Java programming book in good condition. Message me if interested.",
    author: "Mei Ling",
    likes: 8,
    comments: 3
  },
  {
    title: "Lost mouse near Computer Lab 2",
    tag: "#失物招领",
    content: "Black wireless mouse left near Lab 2 yesterday evening. Please contact me if found.",
    author: "Hakim",
    likes: 5,
    comments: 2
  }
];

let iconFallbackTried = false;
portalIcon.addEventListener("load", () => portalIcon.parentElement.classList.add("has-image"));
portalIcon.addEventListener("error", () => {
  if (!iconFallbackTried) {
    iconFallbackTried = true;
    portalIcon.src = "icon.jpeg";
    return;
  }
  portalIcon.parentElement.classList.remove("has-image");
});

function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function lockLogin() {
  state.isAnimatingLogin = true;
  loginButton.disabled = true;
  loginCard.classList.add("login-locked");
}

function unlockLogin() {
  state.isAnimatingLogin = false;
  loginButton.disabled = false;
  loginCard.classList.remove("login-locked");
}

function playWrongCredentialEffect() {
  if (state.isAnimatingLogin) return;

  lockLogin();
  document.body.classList.remove("damage-flash");
  damageOverlay.classList.remove("active");
  loginCard.classList.remove("shake");

  // Force animation restart
  void document.body.offsetWidth;

  document.body.classList.add("damage-flash");
  damageOverlay.classList.add("active");
  loginCard.classList.add("shake");

  window.setTimeout(() => {
    document.body.classList.remove("damage-flash");
    damageOverlay.classList.remove("active");
    loginCard.classList.remove("shake");
    unlockLogin();
  }, 980);
}

function login(username, account) {
  state.user = account.role === "admin" ? "Admin" : (username.trim() || account.displayName);
  state.role = account.role;

  displayName.textContent = state.user;
  userChip.textContent = `${state.role}: ${state.user}`;
  document.body.setAttribute("data-role", state.role);

  adminOnlyItems.forEach((item) => item.classList.toggle("hidden", state.role !== "admin"));
  renderAll();
}

loginForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (state.isAnimatingLogin) return;

  const username = usernameInput.value.trim().toLowerCase();
  const password = passwordInput.value;
  const account = demoAccounts[username];

  if (!account || account.password !== password) {
    playWrongCredentialEffect();
    return;
  }

  login(username, account);
  playCorrectLoginTransition();
});

function playCorrectLoginTransition() {
  lockLogin();

  loginCard.classList.remove("success-collapse");
  transitionLayer.classList.remove("active");
  tileReveal.classList.remove("playing");
  tileReveal.innerHTML = "";

  // Step 1: clean login window reduction to the middle.
  void loginCard.offsetWidth;
  loginCard.classList.add("success-collapse");

  window.setTimeout(() => {
    loginPage.classList.add("hidden");
    mainApp.classList.remove("hidden");
    mainApp.classList.add("reveal-ready");

    buildTileReveal();
    transitionLayer.classList.add("active");
  }, 830);

  // Step 2: evenly divided smart tiles reveal the already-loaded main page from left to right.
  window.setTimeout(() => {
    tileReveal.classList.add("playing");
    mainApp.classList.add("reveal-main");
  }, 910);

  window.setTimeout(() => {
    transitionLayer.classList.remove("active");
    tileReveal.classList.remove("playing");
    tileReveal.innerHTML = "";
    mainApp.classList.remove("reveal-ready", "reveal-main");
    loginCard.classList.remove("success-collapse");
    unlockLogin();
    showToast("Portal opened successfully.");
  }, 3000);
}

function buildTileReveal() {
  const columns = window.innerWidth < 640 ? 18 : 34;
  const rows = window.innerWidth < 640 ? 28 : 20;

  tileReveal.innerHTML = "";
  tileReveal.style.gridTemplateColumns = `repeat(${columns}, 1fr)`;
  tileReveal.style.gridTemplateRows = `repeat(${rows}, 1fr)`;

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < columns; x++) {
      const tile = document.createElement("span");
      tile.className = "reveal-tile";
      const delay = x * 34 + Math.abs(y - rows / 2) * 6;
      tile.style.setProperty("--delay", `${delay}ms`);
      tileReveal.appendChild(tile);
    }
  }
}

logoutBtn.addEventListener("click", () => {
  if (state.isAnimatingLogin) return;

  mainApp.classList.add("app-exit");
  window.setTimeout(() => {
    state.user = null;
    state.role = "student";
    state.activeTab = "events";
    loginForm.reset();

    mainApp.classList.add("hidden");
    mainApp.classList.remove("app-exit");
    loginPage.classList.remove("hidden");
    loginCard.classList.remove("success-collapse");
    document.body.removeAttribute("data-role");

    switchTab("events", true);
    usernameInput.focus();
  }, 420);
});

function switchTab(tabId, instant = false) {
  if (state.isSwitchingTab && !instant) return;

  const current = document.querySelector(".tab-content.active");
  const next = document.getElementById(tabId);
  if (!next) return;

  state.activeTab = tabId;
  document.querySelectorAll(".tab-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.tab === tabId));

  if (globalSearch) globalSearch.value = "";

  if (instant || !current || current === next) {
    document.querySelectorAll(".tab-content").forEach((content) => content.classList.toggle("active", content === next));
    renderAll();
    return;
  }

  state.isSwitchingTab = true;
  current.classList.add("leaving");

  window.setTimeout(() => {
    current.classList.remove("active", "leaving");
    next.classList.add("active");
    renderAll();
    state.isSwitchingTab = false;
  }, 220);
}

document.querySelectorAll(".tab-btn").forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.tab));
});

document.querySelectorAll(".jump-tab").forEach((button) => {
  button.addEventListener("click", () => switchTab(button.dataset.jump));
});

function updateMetrics() {
  document.getElementById("metricRegistrations").textContent = state.registrations;
  document.getElementById("metricFeedback").textContent = state.feedbackCount;
  document.getElementById("metricPosts").textContent = state.postsCount;
  document.getElementById("adminSignupCount").textContent = state.registrations;
  document.getElementById("adminFeedbackCount").textContent = state.feedbackCount;
}

function refreshList(element, callback) {
  if (!element) {
    callback();
    return;
  }

  element.classList.add("refreshing");
  window.setTimeout(() => {
    callback();
    element.classList.remove("refreshing");
  }, 140);
}

function renderEvents() {
  const list = document.getElementById("eventList");
  const keyword = (globalSearch?.value || "").trim().toLowerCase();
  const filtered = events.filter((event) => {
    const categoryMatch = state.activeEventFilter === "all" || event.category === state.activeEventFilter;
    const keywordMatch = !keyword || `${event.title} ${event.description} ${event.categoryLabel} ${event.location}`.toLowerCase().includes(keyword);
    return categoryMatch && keywordMatch;
  });

  list.innerHTML = filtered.map((event) => `
    <article class="event-card">
      <div class="event-top">
        <div>
          <h3>${escapeHTML(event.title)}</h3>
          <p>${escapeHTML(event.description)}</p>
        </div>
        ${event.hot ? '<span class="badge orange">HOT</span>' : '<span class="badge blue">OPEN</span>'}
      </div>
      <div class="event-meta">
        <span class="badge green">${escapeHTML(event.date)}</span>
        <span class="badge">${escapeHTML(event.location)}</span>
        <span class="badge">${escapeHTML(event.categoryLabel)}</span>
        <span class="badge">${event.seats} seats left</span>
        <span class="badge">Deadline: ${escapeHTML(event.deadline)}</span>
      </div>
      <button class="primary-btn small-btn register-btn" data-event-id="${escapeHTML(event.id)}" type="button">$&gt; 报名 / register</button>
    </article>
  `).join("") || `<article class="event-card"><p>No event found. Try another keyword or filter.</p></article>`;

  document.querySelectorAll(".register-btn").forEach((button) => {
    button.addEventListener("click", () => openRegistration(button.dataset.eventId));
  });
}

document.querySelectorAll(".filter-btn").forEach((button) => {
  button.addEventListener("click", () => {
    state.activeEventFilter = button.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((btn) => btn.classList.toggle("active", btn === button));
    refreshList(document.getElementById("eventList"), renderEvents);
  });
});

function renderFeedback() {
  const board = document.getElementById("feedbackBoard");
  const keyword = (globalSearch?.value || "").trim().toLowerCase();
  const filtered = feedbackItems.filter((item) => !keyword || `${item.id} ${item.category} ${item.message} ${item.status}`.toLowerCase().includes(keyword));

  board.innerHTML = filtered.map((item, index) => `
    <article class="feedback-card ${index === 0 && item.justAdded ? "new-card" : ""}">
      <div class="feedback-meta">
        <span class="badge green">${escapeHTML(item.id)}</span>
        <span class="badge blue">${escapeHTML(item.category)}</span>
        <span class="badge orange">${escapeHTML(item.status)}</span>
      </div>
      <p>${escapeHTML(item.message)}</p>
      <small>FCITSA reply: ${escapeHTML(item.reply)}</small>
    </article>
  `).join("") || `<article class="feedback-card"><p>No feedback found.</p></article>`;

  feedbackItems.forEach((item) => { item.justAdded = false; });
}

function renderPosts() {
  const container = document.getElementById("postsContainer");
  const mini = document.getElementById("hotPostsMini");
  const keyword = (globalSearch?.value || "").trim().toLowerCase();
  const filtered = posts.filter((post) => !keyword || `${post.title} ${post.tag} ${post.content} ${post.author}`.toLowerCase().includes(keyword));

  container.innerHTML = filtered.map((post, index) => `
    <article class="post ${index === 0 && post.justAdded ? "new-card" : ""}">
      <div class="event-top">
        <h4>${escapeHTML(post.title)}</h4>
        <span class="badge green">${escapeHTML(post.tag)}</span>
      </div>
      <p>${escapeHTML(post.content)}</p>
      <small>Posted by ${escapeHTML(post.author)}</small>
      <div class="post-actions">
        <button class="text-btn like-btn" data-index="${index}" type="button">like (${post.likes})</button>
        <span class="badge">comments: ${post.comments}</span>
        <button class="text-btn" type="button">report</button>
      </div>
    </article>
  `).join("") || `<article class="post"><p>No post found.</p></article>`;

  mini.innerHTML = posts.slice(0, 3).map((post) => `
    <div class="mini-post">
      <strong>${escapeHTML(post.title)}</strong>
      <small>${escapeHTML(post.tag)} · ${post.comments} comments</small>
    </div>
  `).join("");

  document.querySelectorAll(".like-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const post = posts[Number(button.dataset.index)];
      if (!post) return;
      post.likes += 1;
      renderPosts();
    });
  });

  posts.forEach((post) => { post.justAdded = false; });
}

function renderAll() {
  updateMetrics();
  renderEvents();
  renderFeedback();
  renderPosts();
}

globalSearch.addEventListener("input", () => {
  const activeContainerMap = {
    events: document.getElementById("eventList"),
    feedback: document.getElementById("feedbackBoard"),
    community: document.getElementById("postsContainer")
  };

  refreshList(activeContainerMap[state.activeTab], () => {
    if (state.activeTab === "events") renderEvents();
    if (state.activeTab === "feedback") renderFeedback();
    if (state.activeTab === "community") renderPosts();
  });
});

const quickFeedbackForm = document.getElementById("quickFeedbackForm");
quickFeedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const input = document.getElementById("quickFeedbackInput");
  const message = input.value.trim();
  if (!message) return;

  addFeedback("活动建议", message, true);
  input.value = "";
  switchTab("feedback");
});

const feedbackForm = document.getElementById("feedbackForm");
feedbackForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const category = document.getElementById("feedbackCategory").value;
  const message = document.getElementById("feedbackMessage").value.trim();
  const anonymous = document.getElementById("anonymousFeedback").checked;
  if (!message) return;

  addFeedback(category, message, anonymous);
  feedbackForm.reset();
  document.getElementById("anonymousFeedback").checked = true;
});

function addFeedback(category, message, anonymous) {
  const id = `FB-2026-${String(feedbackItems.length + 1).padStart(3, "0")}`;
  feedbackItems.unshift({
    id,
    category,
    message: anonymous ? `[Anonymous] ${message}` : message,
    status: "已读",
    reply: "Received. FCITSA committee will review this feedback.",
    justAdded: true
  });
  state.feedbackCount += 1;
  renderAll();
  showToast(`Feedback submitted. Tracking ID: ${id}`);
}

const postForm = document.getElementById("postForm");
postForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = document.getElementById("postTitle").value.trim();
  const tag = document.getElementById("postTag").value;
  const content = document.getElementById("postContent").value.trim();
  if (!title || !content) return;

  posts.unshift({ title, tag, content, author: state.user || "Student", likes: 0, comments: 0, justAdded: true });
  state.postsCount += 1;
  postForm.reset();
  renderAll();
  showToast("Discussion posted to the community board.");
});

const modal = document.getElementById("registrationModal");
const registrationForm = document.getElementById("registrationForm");
const modalEventTitle = document.getElementById("modalEventTitle");
const ticketOutput = document.getElementById("ticketOutput");
document.getElementById("closeModal").addEventListener("click", () => modal.close());

function openRegistration(eventId) {
  const event = events.find((item) => item.id === eventId);
  if (!event) return;
  state.selectedEventId = eventId;
  modalEventTitle.textContent = event.title;
  ticketOutput.textContent = "A digital ticket ID will be generated after successful registration.";
  registrationForm.reset();
  document.getElementById("regName").value = state.user && state.user !== "Admin" ? state.user : "";
  modal.showModal();
}

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = events.find((item) => item.id === state.selectedEventId);
  if (!selected) return;

  selected.seats = Math.max(0, selected.seats - 1);
  state.registrations += 1;
  const ticketId = `TICKET-${selected.id.toUpperCase()}-${Date.now().toString().slice(-5)}`;
  ticketOutput.textContent = `Registration success. Save this ticket ID: ${ticketId}`;
  renderAll();
  showToast("Registration successful. Ticket generated.");
});

document.querySelectorAll(".admin-action").forEach((button) => {
  button.addEventListener("click", () => {
    const action = button.dataset.action;
    const messages = {
      publish: "Demo: activity publishing tools will connect to backend later.",
      export: "Demo: registration export will connect to Excel/database later.",
      moderate: "Demo: moderation tools will manage reports and posts later.",
      screenshot: "Demo: dashboard is presentation-ready for sponsor screenshots."
    };
    showToast(messages[action] || "Admin demo action.");
  });
});

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = window.setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

/* Smooth tech hover light */
document.addEventListener("pointermove", (event) => {
  document.querySelectorAll(".glass-panel").forEach((panel) => {
    const rect = panel.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    if (x >= -20 && x <= 120 && y >= -20 && y <= 120) {
      panel.style.setProperty("--mx", `${x}%`);
      panel.style.setProperty("--my", `${y}%`);
    }
  });
});

/* Soft futuristic particles, not matrix/hacking rain */
const canvas = document.getElementById("smartCanvas");
const ctx = canvas.getContext("2d");
let particles = [];
let stars = [];
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let lastParticleTime = 0;

function resizeCanvas() {
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

  const count = Math.min(90, Math.floor((window.innerWidth * window.innerHeight) / 18000));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.7 + 0.5,
    speed: Math.random() * 0.25 + 0.05,
    alpha: Math.random() * 0.42 + 0.13
  }));
}

function addParticle(x, y, burst = false) {
  particles.push({
    x,
    y,
    vx: (Math.random() - 0.5) * (burst ? 3.2 : 1.2),
    vy: (Math.random() - 0.5) * (burst ? 3.2 : 1.2),
    r: Math.random() * (burst ? 3.4 : 2.2) + 0.8,
    life: 1,
    decay: Math.random() * 0.018 + 0.012,
    hue: Math.random() > 0.48 ? 190 : 224
  });

  if (particles.length > 220) {
    particles.splice(0, particles.length - 220);
  }
}

window.addEventListener("pointermove", (event) => {
  mouse.x = event.clientX;
  mouse.y = event.clientY;

  const now = performance.now();
  if (now - lastParticleTime > 24) {
    addParticle(mouse.x, mouse.y);
    lastParticleTime = now;
  }
});

window.addEventListener("click", (event) => {
  for (let i = 0; i < 14; i++) {
    addParticle(event.clientX, event.clientY, true);
  }
});

function animateCanvas() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);

  stars.forEach((star) => {
    star.y += star.speed;
    if (star.y > window.innerHeight) {
      star.y = 0;
      star.x = Math.random() * window.innerWidth;
    }

    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(37, 99, 235, ${star.alpha})`;
    ctx.fill();
  });

  particles = particles.filter((particle) => {
    particle.x += particle.vx;
    particle.y += particle.vy;
    particle.life -= particle.decay;

    ctx.beginPath();
    ctx.arc(particle.x, particle.y, particle.r, 0, Math.PI * 2);
    ctx.fillStyle = `hsla(${particle.hue}, 90%, 55%, ${particle.life})`;
    ctx.shadowBlur = 16;
    ctx.shadowColor = `hsla(${particle.hue}, 90%, 55%, ${particle.life})`;
    ctx.fill();
    ctx.shadowBlur = 0;

    return particle.life > 0;
  });

  requestAnimationFrame(animateCanvas);
}

window.addEventListener("resize", resizeCanvas);
resizeCanvas();
animateCanvas();
renderAll();
