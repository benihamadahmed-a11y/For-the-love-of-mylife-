const $ = (s, root = document) => root.querySelector(s);
const $$ = (s, root = document) => [...root.querySelectorAll(s)];

const toast = (msg) => {
  const el = $("#toast");
  el.textContent = msg;
  el.classList.add("show");
  setTimeout(() => el.classList.remove("show"), 3000);
};

/* soft cursor glow */
(function cursor() {
  const glow = $("#cursorGlow");
  if (!glow || matchMedia("(pointer: coarse)").matches) return;
  let x = 0, y = 0, tx = 0, ty = 0;
  addEventListener("mousemove", e => { tx = e.clientX; ty = e.clientY; });
  (function loop() {
    x += (tx - x) * 0.18;
    y += (ty - y) * 0.18;
    glow.style.left = x + "px";
    glow.style.top = y + "px";
    requestAnimationFrame(loop);
  })();
  $$("a,button,.constellation-star,.gift-box,.photo-card,.vinyl-toggle").forEach(el => {
    el.addEventListener("mouseenter", () => glow.classList.add("big"));
    el.addEventListener("mouseleave", () => glow.classList.remove("big"));
  });
})();

/* snow */
(function snow() {
  const host = $("#snow");
  if (!host) return;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const count = reduced ? 0 : 32;
  const symbols = ["✦", "✧", "·", "❄", "⋆", "·"];
  for (let i = 0; i < count; i++) {
    const f = document.createElement("span");
    f.className = "snowflake";
    f.textContent = symbols[i % symbols.length];
    f.style.left = Math.random() * 100 + "%";
    f.style.fontSize = (6 + Math.random() * 12) + "px";
    f.style.animationDuration = (10 + Math.random() * 16) + "s";
    f.style.animationDelay = Math.random() * 10 + "s";
    f.style.opacity = 0.2 + Math.random() * 0.45;
    host.append(f);
  }
})();

/* progress + reveal */
const progress = $("#progressBar");
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

if ("IntersectionObserver" in window) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add("visible");
        obs.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  $$(".reveal").forEach(el => obs.observe(el));
} else {
  $$(".reveal").forEach(el => el.classList.add("visible"));
}

$("#beginButton").addEventListener("click", () => $("#story").scrollIntoView({ behavior: "smooth" }));
$("#restartButton").addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));

/* counter */
const start = new Date($("#counter").dataset.start);
const pad = n => String(n).padStart(2, "0");
function tick() {
  let diff = Math.max(0, Date.now() - start.getTime());
  const days = Math.floor(diff / 86400000); diff %= 86400000;
  const hours = Math.floor(diff / 3600000); diff %= 3600000;
  const minutes = Math.floor(diff / 60000); diff %= 60000;
  const secs = Math.floor(diff / 1000);
  const d = $("#days"), h = $("#hours"), m = $("#minutes"), s = $("#seconds");
  const nd = String(days).padStart(3, "0");
  if (d.textContent !== nd) { d.textContent = nd; d.style.transform = "scale(1.08)"; setTimeout(() => d.style.transform = "", 180); }
  h.textContent = pad(hours);
  m.textContent = pad(minutes);
  if (s.textContent !== pad(secs)) { s.textContent = pad(secs); }
}
tick();
setInterval(tick, 1000);

/* stars → unlock gift */
let found = 0;
const totalStars = 7;

function unlockGift() {
  $("#giftLocked").classList.add("hidden");
  $("#giftExperience").classList.remove("hidden");
  $("#giftHint").textContent = "The gift is ready. Scroll down and open it.";
  $("#giftHint").classList.add("ready");
  toast("All stars found. The gift is unlocked. ✦");
  spawnConfetti();
}

$$(".constellation-star").forEach(star => {
  star.addEventListener("click", () => {
    if (star.classList.contains("found")) return;
    star.classList.add("found");
    star.disabled = true;
    found++;
    $("#starCount").textContent = `${found} / ${totalStars}`;
    $("#starBar").style.width = (found / totalStars * 100) + "%";
    $("#starMessage").textContent = star.dataset.message;

    if (found === totalStars) {
      $("#starMessage").textContent += "  ✦ You found them all.";
      unlockGift();
      setTimeout(() => {
        $("#gift").scrollIntoView({ behavior: "smooth", block: "center" });
      }, 900);
    }
  });
});

/* gift box open sequence */
let giftOpened = false;
const giftBox = $("#giftBox");
const boxLid = $("#boxLid");
const tapHint = $("#tapHint");
const giftBoxWrap = $("#giftBoxWrap");
const letterReveal = $("#letterReveal");
const paper = $("#paper");

function openGift() {
  if (giftOpened || found < totalStars) return;
  giftOpened = true;
  tapHint.classList.add("hide");
  boxLid.classList.add("open");

  setTimeout(() => {
    giftBoxWrap.classList.add("opened");
    letterReveal.classList.add("show");
    setTimeout(() => {
      paper.classList.add("show");
      toast("A letter for you. ✦");
    }, 350);
  }, 900);
}

if (giftBox) {
  giftBox.addEventListener("click", openGift);
}

/* confetti */
function spawnConfetti() {
  const host = $("#confetti");
  if (!host) return;
  const colors = ["#c9b5ff", "#e0d4ff", "#ff9b7a", "#8ec5ff", "#f0eaff", "#fff"];
  for (let i = 0; i < 48; i++) {
    const p = document.createElement("div");
    p.className = "confetti-piece";
    p.style.left = Math.random() * 100 + "%";
    p.style.background = colors[i % colors.length];
    p.style.width = (5 + Math.random() * 7) + "px";
    p.style.height = (5 + Math.random() * 7) + "px";
    p.style.borderRadius = Math.random() > 0.5 ? "50%" : "2px";
    p.style.animationDuration = (2.2 + Math.random() * 2.5) + "s";
    p.style.animationDelay = Math.random() * 0.6 + "s";
    host.append(p);
    setTimeout(() => p.remove(), 5000);
  }
}

/* media archive */
const mediaItems = Array.isArray(window.FEDERIKA_MEDIA) ? window.FEDERIKA_MEDIA : [];
const grid = $("#mediaGrid");

function renderMedia(filter = "all") {
  const items = mediaItems.filter(item => (filter === "all" || item.type === filter) && item.src);
  $("#mediaCount").textContent = `${items.length} ${items.length === 1 ? "MEMORY" : "MEMORIES"}`;
  grid.replaceChildren();

  if (!items.length) {
    const empty = document.createElement("div");
    empty.className = "empty-archive";
    empty.innerHTML = "Your memories will appear here.<br><small>Add entries to media.js to fill this archive.</small>";
    grid.append(empty);
    return;
  }

  items.forEach((item, index) => {
    const fig = document.createElement("figure");
    fig.className = "photo-card";
    const frame = document.createElement("div");
    frame.className = "media-frame";

    let media;
    if (item.type === "video") {
      media = document.createElement("video");
      media.controls = true;
      media.playsInline = true;
      media.preload = "metadata";
      media.src = item.src;
      if (item.poster) media.poster = item.poster;
    } else {
      media = document.createElement("img");
      media.loading = "lazy";
      media.decoding = "async";
      media.src = item.src;
      media.alt = item.alt || item.title || "A memory";
      media.addEventListener("error", () => {
        frame.innerHTML = '<div class="empty-archive">Could not load this file.</div>';
      });
    }

    frame.append(media);
    fig.append(frame);

    const cap = document.createElement("figcaption");
    const type = document.createElement("span");
    type.textContent = item.type === "video" ? "MOVING MEMORY" : "PHOTOGRAPH";
    const title = document.createElement("b");
    title.textContent = item.title || `Memory ${String(index + 1).padStart(2, "0")}`;
    cap.append(type, title);
    fig.append(cap);
    grid.append(fig);
  });
}
renderMedia();
$$(".filter").forEach(btn => {
  btn.addEventListener("click", () => {
    $$(".filter").forEach(b => b.classList.toggle("active", b === btn));
    renderMedia(btn.dataset.filter);
  });
});

/* vinyl + A Thousand Years (user-provided file) */
const audio = $("#bgMusic");
const vinylBtn = $("#vinylToggle");
const vinylText = $("#vinylText");
const notesHost = $("#musicNotes");
let musicPlaying = false;
let noteTimer = null;

const NOTE_CHARS = ["♪", "♫", "♩", "♬", "♡", "✦", "⋆"];

function spawnNote() {
  if (!notesHost || !musicPlaying) return;
  const n = document.createElement("span");
  n.className = "music-note";
  n.textContent = NOTE_CHARS[Math.floor(Math.random() * NOTE_CHARS.length)];
  n.style.left = (8 + Math.random() * 84) + "%";
  n.style.fontSize = (12 + Math.random() * 16) + "px";
  n.style.animationDuration = (5 + Math.random() * 5) + "s";
  n.style.color = Math.random() > 0.45
    ? `rgba(232,180,200,${0.35 + Math.random() * 0.4})`
    : `rgba(200,170,255,${0.3 + Math.random() * 0.4})`;
  notesHost.append(n);
  setTimeout(() => n.remove(), 10000);
}

function startNotes() {
  stopNotes();
  noteTimer = setInterval(spawnNote, 480);
  for (let i = 0; i < 4; i++) setTimeout(spawnNote, i * 200);
}
function stopNotes() {
  if (noteTimer) clearInterval(noteTimer);
  noteTimer = null;
}

async function toggleMusic() {
  if (!audio) return;
  try {
    if (musicPlaying) {
      audio.pause();
      musicPlaying = false;
      vinylBtn.classList.remove("playing");
      vinylText.textContent = "PLAY";
      stopNotes();
    } else {
      // browsers require a user gesture — this click is that gesture
      audio.volume = 0.55;
      await audio.play();
      musicPlaying = true;
      vinylBtn.classList.add("playing");
      vinylText.textContent = "PAUSE";
      startNotes();
      toast("A Thousand Years · now playing ✦");
    }
  } catch (err) {
    console.warn("Audio play failed — did you add the MP3?", err);
    toast("Add the song file to assets/audio/ first");
    vinylText.textContent = "NO FILE";
  }
}

if (vinylBtn) vinylBtn.addEventListener("click", toggleMusic);

// if audio ends unexpectedly
if (audio) {
  audio.addEventListener("ended", () => {
    // loop attribute handles most cases; safety reset
    if (musicPlaying) audio.play().catch(() => {});
  });
  audio.addEventListener("error", () => {
    vinylText.textContent = "ADD MP3";
    vinylBtn.classList.remove("playing");
  });
}

/* improved 3D ring */
async function createRing() {
  const host = $("#ringCanvas");
  if (!host) return;
  try {
    const THREE = await import("three");
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1, 0.1, 100);
    camera.position.set(0, 1.15, 4.0);

    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));
    renderer.setClearColor(0x000000, 0);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;
    host.append(renderer.domElement);

    // lights
    scene.add(new THREE.AmbientLight(0xc8b8ff, 0.45));
    const key = new THREE.DirectionalLight(0xfff5ff, 1.25);
    key.position.set(3.5, 5.5, 4);
    scene.add(key);
    const fill = new THREE.DirectionalLight(0x9a80d0, 0.5);
    fill.position.set(-3.5, 1.5, -2);
    scene.add(fill);
    const rim = new THREE.PointLight(0xd8c8ff, 0.9, 14);
    rim.position.set(0, -0.5, 3.5);
    scene.add(rim);
    const sparkleLight = new THREE.PointLight(0xffffff, 0.6, 6);
    sparkleLight.position.set(0.4, 1.8, 1.2);
    scene.add(sparkleLight);

    const ring = new THREE.Group();
    scene.add(ring);

    const gold = new THREE.MeshStandardMaterial({
      color: 0xd8c8f5,
      metalness: 0.94,
      roughness: 0.14,
      envMapIntensity: 1.2,
    });

    // band with slight thickness variation feel
    const band = new THREE.Mesh(new THREE.TorusGeometry(1.08, 0.125, 28, 96), gold);
    band.rotation.x = Math.PI / 2;
    ring.add(band);

    // inner band highlight
    const inner = new THREE.Mesh(
      new THREE.TorusGeometry(1.08, 0.04, 12, 64),
      new THREE.MeshStandardMaterial({ color: 0xe8dcff, metalness: 0.98, roughness: 0.08 })
    );
    inner.rotation.x = Math.PI / 2;
    inner.position.y = 0.02;
    ring.add(inner);

    // setting
    const setting = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.40, 0.24, 28), gold);
    setting.position.y = 1.18;
    ring.add(setting);

    // diamond – better facet
    const N = 10, H = 7;
    const verts = [], indices = [];
    for (let j = 0; j <= H; j++) {
      const v = j / H;
      const y = 1.38 + (1 - v) * 0.58 - v * 0.38;
      const r = j === 0 ? 0.015 : (j < 3 ? 0.30 * (j / 3) : 0.34 * (1 - (j - 3) / (H - 2) * 0.95));
      for (let i = 0; i < N; i++) {
        const a = (i / N) * Math.PI * 2 + (j % 2) * 0.18;
        verts.push(Math.cos(a) * r, y, Math.sin(a) * r);
      }
    }
    for (let j = 0; j < H; j++) {
      for (let i = 0; i < N; i++) {
        const a = j * N + i, b = j * N + (i + 1) % N;
        const c = (j + 1) * N + i, d = (j + 1) * N + (i + 1) % N;
        indices.push(a, c, b, b, c, d);
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(verts, 3));
    geo.setIndex(indices);
    geo.computeVertexNormals();

    const diamondMat = new THREE.MeshPhysicalMaterial({
      color: 0xf2eeff,
      metalness: 0.05,
      roughness: 0.03,
      transmission: 0.45,
      thickness: 0.85,
      ior: 2.35,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
      flatShading: true,
      side: THREE.DoubleSide,
    });
    const diamond = new THREE.Mesh(geo, diamondMat);
    ring.add(diamond);

    // prongs
    for (let i = 0; i < 4; i++) {
      const a = i * Math.PI / 2 + Math.PI / 4;
      const claw = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.038, 0.44, 8), gold);
      claw.position.set(Math.cos(a) * 0.38, 1.50, Math.sin(a) * 0.38);
      claw.rotation.z = -0.2;
      claw.rotation.x = Math.sin(a) * 0.1;
      ring.add(claw);
    }

    // shoulders
    for (const side of [-1, 1]) {
      const shoulder = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.06, 10, 32, Math.PI), gold);
      shoulder.position.set(side * 0.45, 0.98, 0);
      shoulder.rotation.z = side * 0.38;
      ring.add(shoulder);
    }

    ring.rotation.x = -0.14;
    ring.rotation.y = -0.35;

    // sparkles around ring (DOM)
    const sparkHost = $("#ringSparkles");
    if (sparkHost) {
      for (let i = 0; i < 12; i++) {
        const sp = document.createElement("div");
        sp.className = "spark";
        sp.style.left = (15 + Math.random() * 70) + "%";
        sp.style.top = (10 + Math.random() * 70) + "%";
        sp.style.animationDelay = (Math.random() * 2.5) + "s";
        sp.style.animationDuration = (2 + Math.random() * 2) + "s";
        sparkHost.append(sp);
      }
    }

    let targetX = ring.rotation.x, targetY = ring.rotation.y;
    let drag = false, lastX = 0, lastY = 0;

    renderer.domElement.addEventListener("pointerdown", e => {
      drag = true;
      lastX = e.clientX;
      lastY = e.clientY;
      renderer.domElement.setPointerCapture(e.pointerId);
    });
    renderer.domElement.addEventListener("pointermove", e => {
      if (!drag) return;
      targetY += (e.clientX - lastX) * 0.01;
      targetX += (e.clientY - lastY) * 0.007;
      lastX = e.clientX;
      lastY = e.clientY;
    });
    renderer.domElement.addEventListener("pointerup", () => drag = false);
    renderer.domElement.addEventListener("pointercancel", () => drag = false);

    const resize = () => {
      const w = host.clientWidth || 500;
      const h = host.clientHeight || 400;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(host);
    resize();

    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let raf = 0;
    function animate() {
      raf = requestAnimationFrame(animate);
      if (!drag && !reduced) targetY += 0.0022;
      ring.rotation.y += (targetY - ring.rotation.y) * 0.05;
      ring.rotation.x += (targetX - ring.rotation.x) * 0.05;
      // subtle diamond sparkle via light
      sparkleLight.intensity = 0.45 + Math.sin(Date.now() * 0.003) * 0.25;
      renderer.render(scene, camera);
    }
    animate();

    window.addEventListener("pagehide", () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      renderer.dispose();
    });

    $(".ring-fallback").style.display = "none";
  } catch (err) {
    console.warn("3D ring unavailable", err);
  }
}
createRing();
