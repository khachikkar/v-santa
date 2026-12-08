(() => {
  const content = window.VARD_SANTA_CONTENT;
  const stickerRoot = "assets/stickers/";
  const stickerById = Object.fromEntries(content.stickers.map(sticker => [sticker.id, sticker]));
  document.querySelectorAll("[data-santa]").forEach(node => { node.textContent = content.identity; });
  document.querySelectorAll("[data-funny-facts]").forEach(node => { node.textContent = content.relationshipNote; });
  const friendshipFactList = document.getElementById("friendship-fact-list");
  if (friendshipFactList && Array.isArray(content.friendshipFacts)) {
    friendshipFactList.innerHTML = content.friendshipFacts.map(fact => `<li><strong>${fact.label}</strong><span>${fact.text}</span></li>`).join("");
  }
  const makingOf = content.makingOf;
  if (makingOf) {
    document.getElementById("making-of-eyebrow").textContent = makingOf.eyebrow;
    document.getElementById("making-of-title").textContent = makingOf.title;
    document.getElementById("making-of-stats").innerHTML = makingOf.stats.map(stat => `<article class="making-stat"><p>${stat.label}</p><strong>${stat.value}</strong><span>${stat.note}</span></article>`).join("");
    document.getElementById("making-of-update").textContent = makingOf.updateNote;
  }

  // One opt-in Jingle Bells track for the top-bar music control.
  const musicButton = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  const holidaySong = document.getElementById("holiday-song");
  function stopMusic() {
    holidaySong.pause();
    holidaySong.currentTime = 0;
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play Jingle Bells");
    musicLabel.textContent = "Play Jingle Bells";
  }
  musicButton.addEventListener("click", async () => {
    if (!holidaySong.paused) {
      stopMusic();
      return;
    }
    try {
      await holidaySong.play();
    } catch {
      musicLabel.textContent = "Tap to retry Jingle Bells";
      return;
    }
    musicButton.classList.add("is-playing");
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pause Jingle Bells");
    musicLabel.textContent = "Pause Jingle Bells";
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && !holidaySong.paused) stopMusic();
  });
  holidaySong.addEventListener("pause", () => {
    if (!holidaySong.ended) {
      musicButton.classList.remove("is-playing");
      musicButton.setAttribute("aria-pressed", "false");
      musicButton.setAttribute("aria-label", "Play Jingle Bells");
      musicLabel.textContent = "Play Jingle Bells";
    }
  });

  // Illustrated four-slide Vienna guide, with a downloadable all-day calendar file.
  const viennaGuide = content.viennaGuide;
  const slider = document.getElementById("vienna-slider");
  const slideRoot = document.getElementById("vienna-slide");
  const dotsRoot = document.getElementById("vienna-dots");
  let viennaIndex = 0;
  const viennaArt = {
    calendar: `<svg viewBox="0 0 320 270" aria-hidden="true"><circle cx="160" cy="138" r="112" fill="#f3e4c3"/><path d="M57 89h206v132H57z" fill="#fffaf1" stroke="#18372d" stroke-width="5"/><path d="M57 89h206V57H57z" fill="#c83d3c"/><path d="M100 49v30m120-30v30" stroke="#18372d" stroke-width="9" stroke-linecap="round"/><path d="M81 119h157" stroke="#d8d1c2" stroke-width="3"/><text x="160" y="187" text-anchor="middle" fill="#18372d" font-size="78" font-weight="800" font-family="Arial">11</text><path d="m242 35 8 17 18 3-13 12 3 18-16-9-16 9 3-18-13-12 18-3z" fill="#e4b94f"/><circle cx="62" cy="46" r="11" fill="#47745e"/><path d="m48 247 15-26 15 26h-9v18H57v-18z" fill="#285648"/></svg>`,
    sights: `<svg viewBox="0 0 320 270" aria-hidden="true"><circle cx="160" cy="137" r="112" fill="#e8efe1"/><path d="M50 215h222" stroke="#18372d" stroke-width="5"/><path d="M64 214V155l42-27 42 27v59" fill="#f2c96e" stroke="#18372d" stroke-width="4"/><path d="M79 157v57m27-58v58m27-57v57" stroke="#fffaf1" stroke-width="8"/><path d="M155 214V106l31-31 31 31v108" fill="#c83d3c" stroke="#18372d" stroke-width="4"/><path d="M171 110h30v104h-30z" fill="#fffaf1"/><path d="M179 110V70h14v40m-8-56 1-16 8 16" fill="none" stroke="#18372d" stroke-width="5"/><path d="M217 214v-72l25-22 25 22v72" fill="#4b7b63" stroke="#18372d" stroke-width="4"/><path d="M226 151h32M226 174h32M226 197h32" stroke="#fffaf1" stroke-width="6"/><path d="M48 92c17-30 37-30 54 0M228 65c17-28 35-28 52 0" fill="none" stroke="#47745e" stroke-width="7" stroke-linecap="round"/><circle cx="65" cy="57" r="8" fill="#c83d3c"/><circle cx="261" cy="90" r="7" fill="#e4b94f"/></svg>`,
    food: `<svg viewBox="0 0 320 270" aria-hidden="true"><circle cx="160" cy="137" r="112" fill="#f6e9d9"/><ellipse cx="141" cy="171" rx="88" ry="48" fill="#fffaf1" stroke="#18372d" stroke-width="5"/><ellipse cx="141" cy="171" rx="65" ry="30" fill="#d8e2d0"/><path d="M95 172q17-44 55-28t37 33q-41 24-92-5" fill="#dfa646" stroke="#aa6f2e" stroke-width="4"/><path d="m112 157 44 24m-50-7 35 21m-15-37 43 24" stroke="#f9d57b" stroke-width="4"/><path d="M204 111h54v53a27 27 0 0 1-54 0z" fill="#fffaf1" stroke="#18372d" stroke-width="5"/><path d="M258 123h14a17 17 0 0 1 0 34h-15" fill="none" stroke="#18372d" stroke-width="5"/><path d="M214 102c-12-15 12-16 0-31m26 31c-12-15 12-16 0-31" fill="none" stroke="#c83d3c" stroke-width="4" stroke-linecap="round"/><path d="M77 82h49v37H77z" fill="#6b2f2b"/><path d="M77 82h49v8H77zm0 16h49m-49 16h49" stroke="#f2c96e" stroke-width="4"/><circle cx="234" cy="198" r="5" fill="#c83d3c"/><path d="m70 215 12-18 12 18z" fill="#47745e"/></svg>`,
    packing: `<svg viewBox="0 0 320 270" aria-hidden="true"><circle cx="160" cy="137" r="112" fill="#e7ece3"/><rect x="67" y="112" width="181" height="119" rx="18" fill="#c83d3c" stroke="#18372d" stroke-width="5"/><path d="M120 111V87a27 27 0 0 1 54 0v24" fill="none" stroke="#18372d" stroke-width="8"/><path d="M157 120h33v101h-33z" fill="#e9b763"/><path d="M82 151h52v18H82zm0 35h52v18H82z" fill="#f6d68b"/><path d="M214 89c-19-25-43 1-24 19 16 15 27 18 27 18s11-3 27-18c19-18-5-44-24-19z" fill="#c83d3c" stroke="#18372d" stroke-width="4"/><path d="M222 126c-20 16-20 35 0 49 20-14 20-33 0-49z" fill="#4b7b63"/><path d="M80 89h50v13H80zm25-25v50" stroke="#18372d" stroke-width="7" stroke-linecap="round"/><circle cx="263" cy="75" r="14" fill="#e4b94f"/><path d="m256 75 5 5 10-12" fill="none" stroke="#18372d" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`
  };
  function calendarEscape(value) {
    return String(value).replace(/\\/g, "\\\\").replace(/\n/g, "\\n").replace(/,/g, "\\,").replace(/;/g, "\\;");
  }
  function downloadViennaCalendar(button) {
    const start = viennaGuide.calendarDate;
    const [year, month, day] = [Number(start.slice(0, 4)), Number(start.slice(4, 6)), Number(start.slice(6, 8))];
    const nextDay = new Date(Date.UTC(year, month - 1, day + 1)).toISOString().slice(0, 10).replaceAll("-", "");
    const stamp = new Date().toISOString().replaceAll("-", "").replaceAll(":", "").replace(/\.\d{3}/, "");
    const ics = [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Vard Santa//Vienna Guide//EN", "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT", "UID:vard-vienna-20261211@vard-santa", `DTSTAMP:${stamp}`,
      `DTSTART;VALUE=DATE:${start}`, `DTEND;VALUE=DATE:${nextDay}`,
      `SUMMARY:${calendarEscape(viennaGuide.eventTitle)}`, "LOCATION:Vienna, Austria",
      "DESCRIPTION:Vienna day guide. All itinerary times are Vienna local time (CET, UTC+1).", "END:VEVENT", "END:VCALENDAR", ""
    ].join("\r\n");
    const url = URL.createObjectURL(new Blob([ics], { type: "text/calendar;charset=utf-8" }));
    const link = document.createElement("a");
    link.href = url;
    link.download = "vard-vienna-11-dec-2026.ics";
    link.click();
    URL.revokeObjectURL(url);
    button.textContent = "Calendar file ready ✓";
  }
  function renderViennaSlide() {
    const slide = viennaGuide.slides[viennaIndex];
    const rows = slide.items.map(item => `<li class="vienna-stop${item.time ? "" : " no-time"}">${item.time ? `<span class="vienna-time">${item.time}</span>` : ""}<div><strong>${item.title}</strong><span>${item.note}</span></div></li>`).join("");
    const action = slide.action ? `<button type="button" class="calendar-download" id="calendar-download">${slide.action} <span aria-hidden="true">↗</span></button>` : "";
    const source = slide.link ? `<a class="vienna-source" href="${slide.link.url}" target="_blank" rel="noreferrer">${slide.link.label} ↗</a>` : "";
    const eyebrow = slide.eyebrow ? `<p class="eyebrow">${slide.eyebrow}</p>` : "";
    const intro = slide.intro ? `<p class="vienna-intro">${slide.intro}</p>` : "";
    const stops = rows ? `<ul class="vienna-stops">${rows}</ul>` : "";
    const illustration = slide.artImage
      ? `<img class="vienna-art-image" src="${slide.artImage}" alt="${slide.artAlt}">`
      : viennaArt[slide.art];
    slideRoot.innerHTML = `<div class="vienna-slide-layout${slide.solo ? " vienna-solo" : ""}"><div class="vienna-slide-copy">${eyebrow}<h3>${slide.title}</h3>${intro}${stops}${action}${source}</div><div class="vienna-art">${illustration}</div></div><span class="vienna-page-number">${String(viennaIndex + 1).padStart(2,"0")} / ${String(viennaGuide.slides.length).padStart(2,"0")}</span>`;
    slideRoot.dataset.slide = String(viennaIndex);
    dotsRoot.replaceChildren();
    viennaGuide.slides.forEach((entry, index) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "vienna-dot";
      dot.setAttribute("aria-label", `Go to slide ${index + 1}: ${entry.eyebrow}`);
      dot.setAttribute("aria-current", index === viennaIndex ? "true" : "false");
      dot.addEventListener("click", () => { viennaIndex = index; renderViennaSlide(); });
      dotsRoot.append(dot);
    });
    document.getElementById("vienna-prev").disabled = viennaIndex === 0;
    document.getElementById("vienna-next").disabled = viennaIndex === viennaGuide.slides.length - 1;
    document.getElementById("calendar-download")?.addEventListener("click", event => downloadViennaCalendar(event.currentTarget));
  }
  document.getElementById("vienna-prev").addEventListener("click", () => { if (viennaIndex > 0) { viennaIndex -= 1; renderViennaSlide(); } });
  document.getElementById("vienna-next").addEventListener("click", () => { if (viennaIndex < viennaGuide.slides.length - 1) { viennaIndex += 1; renderViennaSlide(); } });
  slider.addEventListener("keydown", event => {
    if (event.key === "ArrowRight" && viennaIndex < viennaGuide.slides.length - 1) { viennaIndex += 1; renderViennaSlide(); }
    if (event.key === "ArrowLeft" && viennaIndex > 0) { viennaIndex -= 1; renderViennaSlide(); }
  });
  let swipeStartX = null;
  slider.addEventListener("pointerdown", event => { swipeStartX = event.clientX; });
  slider.addEventListener("pointerup", event => {
    if (swipeStartX === null) return;
    const distance = event.clientX - swipeStartX;
    swipeStartX = null;
    if (Math.abs(distance) < 55) return;
    if (distance < 0 && viennaIndex < viennaGuide.slides.length - 1) viennaIndex += 1;
    if (distance > 0 && viennaIndex > 0) viennaIndex -= 1;
    renderViennaSlide();
  });
  slider.addEventListener("pointercancel", () => { swipeStartX = null; });
  renderViennaSlide();

  // Sticker board: art and use counts only, arranged like a design canvas.
  const cloud = document.getElementById("sticker-cloud");
  content.stickers.forEach(sticker => {
    const item = document.createElement("figure");
    item.className = `sticker-item sticker-item-${sticker.id}${sticker.favorite ? " favorite" : ""}`;
    item.setAttribute("role", "img");
    item.setAttribute("aria-label", `${sticker.favorite ? "Most liked. " : ""}${sticker.label}. Used ${sticker.usageCount} times.`);
    const img = document.createElement("img");
    img.src = stickerRoot + sticker.image;
    img.alt = "";
    const tag = document.createElement("span");
    tag.className = "sticker-tag";
    tag.innerHTML = `${sticker.favorite ? '<span class="sticker-tag-title">MOST LIKED</span>' : ""}<span>Used ${sticker.usageCount} times</span>`;
    item.append(img, tag);
    cloud.append(item);
  });

  // Photo-board placeholders are buttons so they work with touch and keyboards.
  const photoBoard = document.getElementById("photo-board");
  const photoDialog = document.getElementById("photo-dialog");
  const dialogPhoto = document.getElementById("dialog-photo");
  const dialogCaption = document.getElementById("dialog-caption");
  content.photos.forEach((photo, index) => {
    const figure = document.createElement("figure");
    figure.className = "photo-slot";
    figure.style.setProperty("--tilt", `${[-2, 1.5, -1][index % 3]}deg`);
    const pin = document.createElement("span");
    pin.className = "photo-pin";
    pin.setAttribute("aria-hidden", "true");
    const button = document.createElement("button");
    button.type = "button";
    button.className = "photo-open";
    button.setAttribute("aria-label", `Open photo slot ${index + 1}: ${photo.caption}`);
    const image = document.createElement("img");
    image.className = "photo-image";
    image.src = photo.image;
    image.alt = photo.alt;
    const number = document.createElement("span");
    number.className = "photo-number";
    number.textContent = `MEMORY ${String(index + 1).padStart(2, "0")}`;
    const caption = document.createElement("figcaption");
    caption.className = "photo-caption";
    caption.textContent = photo.caption;
    button.append(image, number);
    button.addEventListener("click", () => {
      const enlarged = document.createElement("img");
      enlarged.src = photo.image;
      enlarged.alt = photo.alt;
      dialogPhoto.replaceChildren(enlarged);
      dialogCaption.textContent = photo.caption;
      photoDialog.showModal();
    });
    figure.append(pin, button, caption);
    photoBoard.append(figure);
  });

  // Six draft rounds. Santa's answer key is left blank until we choose it together.
  let roundIndex = 0;
  const counter = document.getElementById("round-counter");
  const scenario = document.getElementById("round-scenario");
  scenario.lang = "hy";
  const choices = document.getElementById("game-choices");
  const result = document.getElementById("game-result");
  const nextRound = document.getElementById("next-round");
  function renderRound() {
    const round = content.rounds[roundIndex];
    counter.textContent = `ՓՈՒԼ ${roundIndex + 1} / ${content.rounds.length}`;
    scenario.textContent = round.scenario;
    choices.replaceChildren();
    result.hidden = true;
    result.replaceChildren();
    nextRound.hidden = true;
    round.stickers.forEach((id, optionIndex) => {
      const sticker = stickerById[id];
      if (!sticker) return;
      const button = document.createElement("button");
      button.type = "button";
      button.className = "game-choice";
      button.setAttribute("aria-label", `Ընտրել սթիքեր ${optionIndex + 1}`);
      const img = document.createElement("img");
      img.src = stickerRoot + sticker.image;
      img.alt = "";
      button.append(img);
      button.addEventListener("click", () => revealRound(round, id));
      choices.append(button);
    });
  }
  function revealRound(round, playerPick) {
    const playerSticker = stickerById[playerPick];
    const santaSticker = round.santaPick ? stickerById[round.santaPick] : null;
    const isMatch = santaSticker && playerPick === round.santaPick;
    const makePick = (who, sticker) => {
      const wrap = document.createElement("div");
      wrap.className = "result-pick";
      const img = document.createElement("img");
      img.src = stickerRoot + sticker.image;
      img.alt = "";
      const label = document.createElement("span");
      label.textContent = who;
      wrap.append(img, label);
      return wrap;
    };
    result.replaceChildren(makePick("ԴՈՒ", playerSticker));
    const callout = document.createElement("strong");
    callout.className = "result-callout";
    if (santaSticker) {
      callout.textContent = isMatch ? "Նույն ուղեղն ենք կիսում։ Նորից։" : "Լավ, քո տարբերակն ավելի ծիծաղելի էր։";
      result.append(callout, makePick("ՍԱՆՏԱ", santaSticker));
    } else {
      callout.textContent = "Սանտայի ընտրությունը կավելացնենք միասին։";
      const pending = document.createElement("div");
      pending.className = "result-pick result-pending";
      pending.textContent = "ՍԱՆՏԱ · ԸՆՏՐԵԼՈՒ ԵՆՔ";
      result.append(callout, pending);
    }
    result.hidden = false;
    choices.querySelectorAll("button").forEach(button => { button.disabled = true; });
    if (roundIndex < content.rounds.length - 1) {
      nextRound.textContent = "Հաջորդ իրավիճակը →";
    } else {
      nextRound.textContent = "Թերթը պատրաստենք ↓";
    }
    nextRound.hidden = false;
  }
  nextRound.addEventListener("click", () => {
    if (roundIndex < content.rounds.length - 1) {
      roundIndex += 1;
      renderRound();
      scenario.focus?.();
    } else {
      document.getElementById("newspaper").scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      document.getElementById("newspaper-headline").focus({ preventScroll: true });
    }
  });
  renderRound();

  // Personalized newspaper maker: edits stay in the browser and download locally.
  const newspaperCanvas = document.getElementById("newspaper-canvas");
  const newspaperContext = newspaperCanvas.getContext("2d");
  const headlineInput = document.getElementById("newspaper-headline");
  const newspaperPhotoInput = document.getElementById("newspaper-photo");
  const downloadNewspaper = document.getElementById("download-newspaper");
  const newspaperStatus = document.getElementById("newspaper-status");
  const templateImage = new Image();
  const portraitImage = new Image();
  let templateReady = false;
  let portraitReady = false;
  let activePhotoUrl = "";

  function makeHeadlineLines(text, maxWidth, fontSize) {
    newspaperContext.font = `700 ${fontSize}px Georgia, 'Times New Roman', serif`;
    const words = text.trim().toLocaleUpperCase().split(/\s+/).filter(Boolean);
    const lines = [];
    let line = "";
    words.forEach(word => {
      const candidate = line ? `${line} ${word}` : word;
      if (line && newspaperContext.measureText(candidate).width > maxWidth) {
        lines.push(line);
        line = word;
      } else {
        line = candidate;
      }
    });
    if (line) lines.push(line);
    return lines;
  }

  function drawCoverPhoto(image, area) {
    const scale = Math.max(area.width / image.naturalWidth, area.height / image.naturalHeight);
    const width = image.naturalWidth * scale;
    const height = image.naturalHeight * scale;
    newspaperContext.save();
    newspaperContext.beginPath();
    newspaperContext.rect(area.x, area.y, area.width, area.height);
    newspaperContext.clip();
    newspaperContext.drawImage(image, area.x + (area.width - width) / 2, area.y + (area.height - height) / 2, width, height);
    newspaperContext.restore();
  }

  function renderNewspaper() {
    if (!templateReady || !portraitReady) return;
    const width = templateImage.naturalWidth;
    const height = templateImage.naturalHeight;
    newspaperCanvas.width = width;
    newspaperCanvas.height = height;
    newspaperContext.clearRect(0, 0, width, height);
    newspaperContext.drawImage(templateImage, 0, 0, width, height);

    const photoArea = { x: width * 296 / 1125, y: height * 554 / 1398, width: width * 559 / 1125, height: height * 620 / 1398 };
    drawCoverPhoto(portraitImage, photoArea);

    const maxTextWidth = width * 610 / 1125;
    const headline = headlineInput.value.trim();
    if (headline) {
      let fontSize = 72;
      let lines = makeHeadlineLines(headline, maxTextWidth, fontSize);
      while ((lines.length > 3 || lines.some(line => newspaperContext.measureText(line).width > maxTextWidth)) && fontSize > 34) {
        fontSize -= 2;
        lines = makeHeadlineLines(headline, maxTextWidth, fontSize);
      }
      newspaperContext.font = `700 ${fontSize}px Georgia, 'Times New Roman', serif`;
      newspaperContext.fillStyle = "#4d080b";
      newspaperContext.textAlign = "center";
      newspaperContext.textBaseline = "middle";
      newspaperContext.shadowColor = "transparent";
      const lineHeight = fontSize * .95;
      const centerY = height * 410 / 1398;
      lines.slice(0, 3).forEach((line, index) => {
        newspaperContext.fillText(line, width / 2, centerY + (index - (Math.min(lines.length, 3) - 1) / 2) * lineHeight, maxTextWidth);
      });
    }
    downloadNewspaper.disabled = false;
  }

  templateImage.onload = () => { templateReady = true; renderNewspaper(); };
  templateImage.onerror = () => { newspaperStatus.textContent = "The newspaper template could not load. Refresh the page and try again."; };
  templateImage.src = "assets/newspaper/santa-template.jpg";
  portraitImage.onload = () => { portraitReady = true; renderNewspaper(); };
  portraitImage.onerror = () => { newspaperStatus.textContent = "The starter photo could not load. Choose an image to continue."; };
  portraitImage.src = "assets/photos/vard-03.jpg";
  headlineInput.addEventListener("input", renderNewspaper);
  newspaperPhotoInput.addEventListener("change", () => {
    const file = newspaperPhotoInput.files?.[0];
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      newspaperStatus.textContent = "Choose an image file to replace the photo.";
      return;
    }
    const nextUrl = URL.createObjectURL(file);
    const nextImage = new Image();
    nextImage.onload = () => {
      if (activePhotoUrl) URL.revokeObjectURL(activePhotoUrl);
      activePhotoUrl = nextUrl;
      portraitImage.src = nextUrl;
      portraitReady = true;
      renderNewspaper();
      newspaperStatus.textContent = `${file.name} is in the preview. It has not been uploaded.`;
    };
    nextImage.onerror = () => {
      URL.revokeObjectURL(nextUrl);
      newspaperStatus.textContent = "That image could not be opened. Choose another file.";
    };
    nextImage.src = nextUrl;
  });
  downloadNewspaper.addEventListener("click", () => {
    if (!templateReady || !portraitReady) return;
    newspaperCanvas.toBlob(blob => {
      if (!blob) {
        newspaperStatus.textContent = "The image could not be downloaded. Try again.";
        return;
      }
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = "vard-santa-newspaper.png";
      link.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      newspaperStatus.textContent = "Your Christmas front page has downloaded.";
    }, "image/png");
  });

  // Netlify Forms receives wishes after deployment. Local preview explains that
  // it is a simulation and never stores or transmits the entered text.
  const form = document.getElementById("wish-form");
  const wishInput = document.getElementById("wish-message");
  const status = document.getElementById("wish-status");
  const reply = document.getElementById("santa-reply");
  const fireworksButton = document.getElementById("fireworks-button");
  const fireworksCanvas = document.getElementById("fireworks-canvas");
  const fireworksStatus = document.getElementById("fireworks-status");
  const fireworksContext = fireworksCanvas.getContext("2d");
  let fireworksFrame = 0;
  function launchFireworks() {
    cancelAnimationFrame(fireworksFrame);
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    fireworksCanvas.width = Math.floor(window.innerWidth * ratio);
    fireworksCanvas.height = Math.floor(window.innerHeight * ratio);
    fireworksCanvas.style.width = `${window.innerWidth}px`;
    fireworksCanvas.style.height = `${window.innerHeight}px`;
    fireworksContext.setTransform(ratio, 0, 0, ratio, 0, 0);
    fireworksCanvas.classList.add("is-active");
    fireworksStatus.textContent = "Santa’s fireworks are going off!";
    const colors = ["#c83d3c", "#f1ca75", "#69a985", "#f7f4eb", "#e78471"];
    const particles = [];
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const bursts = [
      [window.innerWidth * .12, window.innerHeight * .28],
      [window.innerWidth * .32, window.innerHeight * .18],
      [window.innerWidth * .52, window.innerHeight * .34],
      [window.innerWidth * .72, window.innerHeight * .2],
      [window.innerWidth * .9, window.innerHeight * .4]
    ];
    bursts.forEach(([x, y]) => {
      for (let i = 0; i < 42; i += 1) {
        const angle = Math.PI * 2 * i / 42 + Math.random() * .12;
        const speed = 1.5 + Math.random() * 4.2;
        particles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, age: 0, life: 800 + Math.random() * 600, size: 2 + Math.random() * 3, color: colors[Math.floor(Math.random() * colors.length)] });
      }
    });
    const start = performance.now();
    let previous = start;
    function draw(now) {
      const step = Math.min((now - previous) / 16.67, 2);
      previous = now;
      fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
      particles.forEach(particle => {
        particle.age += 16.67 * step;
        particle.x += particle.vx * step;
        particle.y += particle.vy * step;
        particle.vy += .055 * step;
        particle.vx *= .991;
        particle.vy *= .991;
        fireworksContext.globalAlpha = Math.max(0, 1 - particle.age / particle.life);
        fireworksContext.fillStyle = particle.color;
        fireworksContext.beginPath();
        fireworksContext.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        fireworksContext.fill();
      });
      fireworksContext.globalAlpha = 1;
      if (!reducedMotion && now - start < 1800) fireworksFrame = requestAnimationFrame(draw);
      else setTimeout(() => { fireworksCanvas.classList.remove("is-active"); fireworksContext.clearRect(0, 0, window.innerWidth, window.innerHeight); }, reducedMotion ? 1200 : 350);
    }
    fireworksFrame = requestAnimationFrame(draw);
  }
  fireworksButton.addEventListener("click", launchFireworks);
  const localPreview = ["localhost", "127.0.0.1", "::1"].includes(location.hostname);
  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (!wishInput.value.trim()) { wishInput.focus(); return; }
    const submit = form.querySelector("button[type=submit]");
    submit.disabled = true;
    status.textContent = localPreview ? "Checking the preview flow…" : "Sending your wish privately…";
    if (localPreview) {
      // Simulate the successful state locally without persisting the private wish.
      await new Promise(resolve => setTimeout(resolve, 350));
      status.textContent = "Preview only: nothing was sent. Netlify will collect this wish after deployment.";
      reply.hidden = false;
      submit.disabled = false;
      return;
    }
    try {
      const body = new URLSearchParams(new FormData(form)).toString();
      const response = await fetch("/", { method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" }, body });
      if (!response.ok) throw new Error(`Form request returned ${response.status}`);
      status.textContent = "Wish sent. Santa has it from here.";
      reply.hidden = false;
      form.reset();
    } catch (error) {
      status.textContent = "That didn’t reach Santa. Your message is still here — please try again.";
      reply.hidden = true;
    } finally {
      submit.disabled = false;
    }
  });
})();
