(function () {
  const C = window.siteContent;
  const art = window.art;
  const $ = (id) => document.getElementById(id);
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const behavior = calm ? "auto" : "smooth";
  const filled = (v) => Boolean(v) && !/^\s*\[/.test(v);
  const el = (tag, className, text) => {
    const n = document.createElement(tag);
    if (className) n.className = className;
    if (text != null) n.textContent = text;
    return n;
  };

  /* ---------- Static content ---------- */
  document.title = C.title;
  if (filled(C.recipientName)) $("hello").textContent = `For ${C.recipientName} ♡`;
  $("subtitle").textContent = C.subtitle;
  $("videoDesc").textContent = C.video.description;
  $("endCard").textContent = C.videoEndCard;
  $("closing").textContent = C.closingLine;
  $("sorry").textContent = C.sorryLine;
  if (filled(C.creatorName)) $("sign").textContent = `— ${C.creatorName}`;
  $("heroCat").innerHTML = art.hero();
  $("tvCat").innerHTML = art.peek();
  $("letterCat").innerHTML = art.letter();
  $("heartCat").innerHTML = art.holding();

  /* ---------- Floating decorations ---------- */
  if (!calm) {
    ["♥", "✦", "🐾", "♡", "✧", "🐾", "♥", "✦", "♡", "✧"].forEach((s, i) => {
      const n = el("span", "", s);
      n.style.left = `${(i * 10 + 4) % 100}%`;
      n.style.fontSize = `${14 + (i % 3) * 6}px`;
      n.style.animationDuration = `${18 + (i % 4) * 5}s`;
      n.style.animationDelay = `${-i * 3.3}s`;
      $("floaties").append(n);
    });
  }

  /* ---------- Hero button ---------- */
  $("openBtn").addEventListener("click", () => {
    const cat = $("heroCat");
    cat.classList.remove("jump");
    void cat.offsetWidth; // restart the animation
    cat.classList.add("jump");
    setTimeout(() => {
      $("cards").scrollIntoView({ behavior });
      $("cards").focus({ preventScroll: true });
    }, calm ? 0 : 650);
  });

  /* ---------- Dialogs (Escape closes natively) ---------- */
  document.querySelectorAll("dialog").forEach((d) => {
    d.addEventListener("click", (e) => {
      if (e.target.closest("[data-close]")) return d.close();
      const r = d.getBoundingClientRect();
      const outside = e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      if (e.target === d && outside) d.close();
    });
  });

  /* ---------- Message cards ---------- */
  const scenes = [art.lookingBack, art.photo, art.phone];
  const opened = new Set();
  C.messages.forEach((m, i) => {
    const b = el("button", "env");
    b.type = "button";
    b.setAttribute("aria-haspopup", "dialog");
    b.innerHTML = '<span class="flap-wrap" aria-hidden="true"><span class="flap"></span></span>';
    const tag = el("span", "tag", "Read this 💌");
    b.append(el("h3", "", m.title), tag);
    b.addEventListener("click", () => {
      b.classList.add("opening");
      setTimeout(() => {
        $("dlgArt").innerHTML = (scenes[i % scenes.length])();
        $("dlgArt").classList.add("playing");
        $("dlgTitle").textContent = m.title;
        $("dlgText").textContent = m.text;
        $("letterDialog").showModal();
        opened.add(i);
        b.classList.add("opened");
        b.classList.remove("opening");
        tag.textContent = "Opened ✓ Read again";
      }, calm ? 0 : 350);
    });
    $("cardList").append(b);
  });
  $("letterDialog").addEventListener("close", () => {
    if (opened.size === C.messages.length) {
      $("afterCards").textContent = "There is one more thing... this next part comes straight from my heart.";
    }
  });

  /* ---------- Gallery ---------- */
  C.photos.forEach((p, i) => {
    const li = el("li");
    li.style.setProperty("--tilt", `${[-2.5, 1.8, -1, 2.4, -1.8, 1][i % 6]}deg`);
    const sticker = el("span", "sticker", ["🐱", "💗", "🐾", "🎀", "⭐", "🧶"][i % 6]);
    sticker.setAttribute("aria-hidden", "true");

    const empty = el("figure", "polaroid");
    empty.style.margin = "0";
    empty.append(el("span", "pic", `📷 Add a photo: ${p.src}`), el("span", "cap", p.caption), sticker);
    li.append(empty);
    $("gallery").append(li);

    const img = new Image();
    img.className = "pic";
    img.alt = p.alt || p.caption || `Memory photo ${i + 1}`;
    img.onload = () => {
      const b = el("button", "polaroid");
      b.type = "button";
      b.append(img, el("span", "cap", p.caption), sticker);
      b.addEventListener("click", () => {
        $("lbImg").src = img.src;
        $("lbImg").alt = img.alt;
        $("lbCaption").textContent = p.caption || "";
        $("lightbox").showModal();
      });
      li.replaceChildren(b);
    };
    img.src = p.src;
  });

  /* ---------- Video: placeholder stays until the file really loads ---------- */
  const loadVideo = () => {
    const v = document.createElement("video");
    v.controls = true;
    v.playsInline = true;
    v.preload = "metadata";
    v.setAttribute("aria-label", "An imagined Christmas story");
    v.addEventListener("loadedmetadata", () => {
      if (C.video.poster) v.poster = C.video.poster;
      $("screen").replaceChildren(v);
    }, { once: true });
    v.src = C.video.src;
  };

  /* ---------- Letter ---------- */
  const lines = [];
  String(C.personalLetter).split(/\n\s*\n/).forEach((t) => {
    const p = el("p", "line", t);
    $("letterBody").append(p);
    lines.push(p);
  });
  let timers = [];
  const showAll = () => {
    timers.forEach(clearTimeout);
    timers = [];
    lines.forEach((l) => l.classList.remove("wait"));
    $("showAll").hidden = true;
  };
  $("showAll").addEventListener("click", showAll);
  const revealLetter = () => {
    if ($("showAll").hidden) return;
    lines.forEach((l, i) => timers.push(setTimeout(() => {
      l.classList.remove("wait");
      if (i === lines.length - 1) $("showAll").hidden = true;
    }, i * 700)));
  };

  /* ---------- Scroll reveals ---------- */
  const once = (target, fn, options) => {
    const o = new IntersectionObserver((entries) => {
      if (entries.some((e) => e.isIntersecting)) { o.disconnect(); fn(); }
    }, options);
    o.observe(target);
  };
  if ("IntersectionObserver" in window) {
    once($("whatif"), loadVideo, { rootMargin: "300px" });
    if (calm) {
      showAll();
    } else {
      document.documentElement.classList.add("js-motion");
      lines.forEach((l) => l.classList.add("wait"));
      document.querySelectorAll(".reveal").forEach((s) => once(s, () => s.classList.add("in"), { rootMargin: "0px 0px -60px 0px" }));
      once($("letterBody"), revealLetter, { rootMargin: "0px 0px -80px 0px" });
    }
  } else {
    loadVideo();
    showAll();
  }

  /* ---------- Progress indicator ---------- */
  const sections = [...document.querySelectorAll("main > section")];
  const dots = [...document.querySelectorAll(".dots a")];
  let queued = false;
  const progress = () => {
    queued = false;
    let current = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top < innerHeight * 0.5) current = i; });
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) current = sections.length - 1;
    const text = `A little story: ${current + 1} of ${sections.length}${opened.size === C.messages.length ? " ✨" : ""}`;
    if ($("progressText").textContent !== text) $("progressText").textContent = text;
    dots.forEach((d, i) => i === current ? d.setAttribute("aria-current", "step") : d.removeAttribute("aria-current"));
  };
  addEventListener("scroll", () => {
    if (!queued) { queued = true; requestAnimationFrame(progress); }
  }, { passive: true });
  $("letterDialog").addEventListener("close", progress);
  progress();

  /* ---------- Music: loops; starts from a tap because phones block autoplay ---------- */
  if (C.music) {
    const audio = new Audio(C.music);
    audio.loop = true;
    const btn = $("music");
    let resumeAfterVideo = false;
    const update = () => {
      const on = !audio.paused && !audio.muted;
      btn.textContent = on ? "🔊" : "🔇";
      btn.setAttribute("aria-label", on ? "Mute music" : audio.paused ? "Play music" : "Unmute music");
    };
    const play = () => audio.play().catch(() => {});
    ["play", "pause", "volumechange"].forEach((e) => audio.addEventListener(e, update));
    audio.addEventListener("error", () => { btn.hidden = true; });
    btn.hidden = false;
    btn.addEventListener("click", () => {
      resumeAfterVideo = false;
      if (audio.paused) { audio.muted = false; play(); }
      else audio.muted = !audio.muted;
    });
    $("openBtn").addEventListener("click", () => { if (audio.paused) play(); });

    // Keep the music out of the way while the video is playing.
    $("screen").addEventListener("play", () => {
      if (!audio.paused) { resumeAfterVideo = true; audio.pause(); }
    }, true);
    const resume = (e) => {
      if (resumeAfterVideo && e.target.paused) { resumeAfterVideo = false; play(); }
    };
    $("screen").addEventListener("pause", resume, true);
    $("screen").addEventListener("ended", resume, true);
  }

  /* ---------- Game ---------- */
  const card = $("gameCard");
  let index = 0;

  const button = (className, text, onClick) => {
    const b = el("button", className, text);
    b.type = "button";
    b.addEventListener("click", onClick);
    return b;
  };
  const catBox = (markup, extra = "") => {
    const d = el("div", `mini-cat ${extra}`);
    d.innerHTML = markup;
    return d;
  };
  const focusHeading = (h) => { h.tabIndex = -1; h.focus({ preventScroll: true }); };

  function question(focus) {
    const q = C.questions[index];
    const bar = el("div", "bar");
    bar.setAttribute("aria-hidden", "true");
    const fill = el("i");
    fill.style.width = `${((index + 1) / C.questions.length) * 100}%`;
    bar.append(fill);
    const h = el("h3", "", q.q);
    const answers = el("div", "answers");
    q.answers.forEach((a) => answers.append(button("btn", a.text, () => react(a))));
    card.replaceChildren(
      el("p", "step", `Question ${index + 1} of ${C.questions.length}`), bar, catBox(art.game(false)), h, answers
    );
    if (focus) focusHeading(h);
  }

  function react(answer) {
    const last = index === C.questions.length - 1;
    const r = el("p", "reaction", answer.reaction);
    r.setAttribute("role", "status");
    const next = button("btn", last ? "One last thing 💗" : "Next question 🐾", () => {
      if (last) return finale();
      index += 1;
      question(true);
    });
    card.replaceChildren(catBox(art.game(true)), r, next);
    next.focus({ preventScroll: true });
  }

  function finale() {
    const h = el("h3", "", "Enaku epdi apologise pannanum nu therla harshu adhunala enaku therinja mari pannen, eppayume ennoda heart unaku dhan 🐱❤️");
    const replay = button("btn", "Replay our little story 🐾", () => {
      index = 0;
      question(false);
      scrollTo({ top: 0, behavior });
      $("openBtn").focus({ preventScroll: true });
    });
    const again = button("btn small ghost", "Play the game again", () => { index = 0; question(true); });
    const actions = el("div", "answers");
    actions.append(replay, again);
    card.replaceChildren(
      catBox(art.hug(), "big"), h,
      el("p", "no-pressure", "Ennala antha naala thirumbi kondu vara mudiyathu ana nan inimel nan unna nalla pathupen nu promise pandren sorry chello !"),
      actions
    );
    if (!calm) {
      for (let i = 0; i < 26; i++) {
        const c = el("span", "confetti", ["💗", "✨", "🐾", "💜", "⭐"][i % 5]);
        c.setAttribute("aria-hidden", "true");
        c.style.left = `${Math.random() * 95}%`;
        c.style.animationDelay = `${Math.random() * 0.8}s`;
        c.addEventListener("animationend", () => c.remove());
        card.append(c);
      }
    }
    focusHeading(h);
  }

  question(false);
})();
