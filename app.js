(() => {
  const content = window.VARD_SANTA_CONTENT;
  const stickerRoot = "assets/stickers/";
  const stickerById = Object.fromEntries(content.stickers.map(sticker => [sticker.id, sticker]));
  document.querySelectorAll("[data-santa]").forEach(node => { node.textContent = content.identity; });
  document.querySelectorAll("[data-funny-facts]").forEach(node => { node.textContent = content.relationshipNote; });

  // One opt-in, synthesized Jingle Bells melody for the top-bar music control.
  const musicButton = document.getElementById("music-toggle");
  const musicLabel = document.getElementById("music-label");
  let musicContext = null;
  let musicTimer = 0;
  let musicIndex = 0;
  const melody = [
    [493.88,.28],[493.88,.28],[493.88,.56],[493.88,.28],[493.88,.28],[493.88,.56],
    [493.88,.28],[587.33,.28],[392,.38],[440,.16],[493.88,.72],
    [523.25,.28],[523.25,.28],[523.25,.38],[523.25,.28],[523.25,.28],[493.88,.28],[493.88,.28],[493.88,.16],[493.88,.16],[440,.28],[440,.28],[493.88,.28],[440,.56],[587.33,.56]
  ];
  function playNextMusicNote() {
    if (!musicContext || musicContext.state !== "running") return;
    const [frequency, duration] = melody[musicIndex];
    musicIndex = (musicIndex + 1) % melody.length;
    const now = musicContext.currentTime;
    const oscillator = musicContext.createOscillator();
    const volume = musicContext.createGain();
    oscillator.type = "sine";
    oscillator.frequency.value = frequency;
    volume.gain.setValueAtTime(.0001, now);
    volume.gain.exponentialRampToValueAtTime(.045, now + .025);
    volume.gain.exponentialRampToValueAtTime(.0001, now + duration * .88);
    oscillator.connect(volume).connect(musicContext.destination);
    oscillator.start(now);
    oscillator.stop(now + duration * .9);
    musicTimer = window.setTimeout(playNextMusicNote, duration * 1000);
  }
  async function stopMusic() {
    window.clearTimeout(musicTimer);
    musicTimer = 0;
    if (musicContext) {
      const contextToClose = musicContext;
      musicContext = null;
      await contextToClose.close();
    }
    musicButton.classList.remove("is-playing");
    musicButton.setAttribute("aria-pressed", "false");
    musicButton.setAttribute("aria-label", "Play Jingle Bells");
    musicLabel.textContent = "Play Jingle Bells";
  }
  musicButton.addEventListener("click", async () => {
    if (musicContext) {
      await stopMusic();
      return;
    }
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) {
      musicLabel.textContent = "Audio unavailable";
      return;
    }
    musicContext = new AudioContextClass();
    await musicContext.resume();
    musicIndex = 0;
    musicButton.classList.add("is-playing");
    musicButton.setAttribute("aria-pressed", "true");
    musicButton.setAttribute("aria-label", "Pause Jingle Bells");
    musicLabel.textContent = "Pause Jingle Bells";
    playNextMusicNote();
  });
  document.addEventListener("visibilitychange", () => {
    if (document.hidden && musicContext) stopMusic();
  });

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
  templateImage.src = "assets/newspaper/santa-template.png";
  portraitImage.onload = () => { portraitReady = true; renderNewspaper(); };
  portraitImage.onerror = () => { newspaperStatus.textContent = "The starter photo could not load. Choose an image to continue."; };
  portraitImage.src = "assets/photos/vard-03.png";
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
