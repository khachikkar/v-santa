(() => {
  const { advent, identity } = window.VARD_SANTA_CONTENT;
  const preview = ["localhost", "127.0.0.1", "[::1]"].includes(location.hostname)
    && new URLSearchParams(location.search).get("preview") === "advent";
  const get = id => document.getElementById(id);
  const dialog = get("gift-dialog");
  const inside = get("gift-inside");
  const note = get("gift-note");
  const sky = document.querySelector(".winter-sky");
  for (let i = 0; i < 320; i++) {
    const star = document.createElement("i");
    const size = 1 + Math.random() ** 4 * 5;
    star.style.cssText = `left:${Math.random()*100}%;top:${Math.random()*100}%;width:${size}px;height:${size}px;opacity:${.3+Math.random()*.7};animation-duration:${24+Math.random()*45}s;animation-delay:-${Math.random()*68}s`;
    if (i < 48) {
      star.className = "near-snow";
      star.style.animationDuration = (10 + Math.random() * 10) + "s";
      star.style.width = star.style.height = (3 + Math.random() * 5) + "px";
      star.style.opacity = .55;
    }
    sky.append(star);
  }

  const clock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Yerevan", year: "numeric", month: "2-digit", day: "2-digit"
  });
  function today() {
    if (preview) return 32;
    const [day, month, year] = clock.format(new Date()).split("/").map(Number);
    return year > advent.year ? 32 : year === advent.year && month === 12 ? day : 0;
  }
  const opened = new Set();
  const storageKey = "vard-advent-" + advent.year + (preview ? "-preview" : "");
  try {
    for (const day of JSON.parse(localStorage.getItem(storageKey) || "[]")) opened.add(day);
  } catch {}
  function remember(day) {
    opened.add(day);
    try { localStorage.setItem(storageKey, JSON.stringify([...opened])); } catch {}
    refresh();
  }
  function add(tag, text) {
    const el = document.createElement(tag);
    el.textContent = text;
    inside.append(el);
    return el;
  }
  function showGift(gift) {
    inside.replaceChildren();
    if (gift.image) {
      const photo = add("img", "");
      photo.src = gift.image;
      photo.alt = gift.alt || (gift.day === 25 ? "Վարդ" : gift.day === 26 ? "Վարդի սիրելի ժպտացող սթիքերը" : "Վարդը դինոզավրի հագուստով");
    }
    if (gift.audio) {
      const audio = add("audio", "");
      audio.controls = true;
      audio.src = gift.audio;
    }
    for (const paragraph of gift.text.split("\n\n")) add("p", paragraph);
    add("small", gift.seal || identity);
    remember(gift.day);
  }
  function safe(gift, digits = "") {
    inside.replaceChildren();
    const clue = advent.clues[digits.length];
    add("strong", digits.padEnd(4, "·"));
    if (clue) {
      add("p", clue.question);
      clue.choices.forEach((choice, i) => {
        const button = add("button", choice);
        button.onclick = () => {
          if (i === clue.answer) safe(gift, digits + clue.digit);
          else feedback.textContent = "Օվ իմանաաա… Մի հատ էլ փորձի։";
        };
      });
      const feedback = add("p", "");
      feedback.role = "status";
    } else {
      const label = add("label", "Մուտքագրի՛ր հավաքածդ չորս թվերը");
      label.htmlFor = "safe-pin";
      const input = add("input", "");
      input.id = label.htmlFor;
      input.inputMode = "numeric";
      input.maxLength = 4;
      const unlock = add("button", "Բացել սեյֆը");
      const error = add("p", "");
      error.role = "status";
      input.onkeydown = event => { if (event.key === "Enter") unlock.click(); };
      unlock.onclick = () => {
        if (input.value !== digits) {
          error.textContent = "Ստուգի՛ր թվերի հերթականությունը։";
          return;
        }
        get("gift-title").textContent = "Նամակ Սանտայից";
        showGift(gift);
        dialog.scrollTop = 0;
        dialog.addEventListener("close", () => get("fireworks-button").click(), { once: true });
      };
    }
    if (digits) inside.querySelector("input, button")?.focus();
  }
  dialog.addEventListener("close", () => inside.replaceChildren());
  const early = get("early-access");
  const locked = day => day > today() && !opened.has(day);
  function revealGift(gift) {
    get("gift-title").textContent = gift.title;
    if (gift.day === 31) safe(gift);
    else showGift(gift);
    dialog.scrollTop = 0;
    dialog.querySelector("button").focus({ preventScroll: true });
  }
  function challenge(gift) {
    get("gift-title").textContent = "Չես համբերո՞ւմ։ 😏";
    add("p", "Լուծի՛ր օրինակը, որ դեկտեմբերի " + gift.day + "-ի դռնակը շուտ բացես։");
    const n = () => 2 + Math.floor(Math.random() * 6);
    const a = n(), b = n();
    const [question, answer] = [
      [a + " + " + b, a + b],
      [a * b + " ÷ " + b, a],
      [a + " × " + b, a * b],
      [(a + b) + " − " + b, a]
    ][gift.day % 4];
    const label = add("label", question + " = ?");
    label.htmlFor = "early-answer";
    const input = add("input", "");
    input.id = label.htmlFor;
    input.inputMode = "numeric";
    input.maxLength = 2;
    input.autocomplete = "off";
    const submit = add("button", "Բացել դռնակը");
    const feedback = add("p", "");
    feedback.setAttribute("role", "status");
    input.onkeydown = event => { if (event.key === "Enter") submit.click(); };
    submit.onclick = () => {
      if (!/^\d+$/.test(input.value) || Number(input.value) !== answer) {
        feedback.textContent = "Մի հատ էլ հաշվի, Վարդ ջան 😄";
        input.focus();
        input.select();
        return;
      }
      if (gift.day === 31) remember(gift.day);
      revealGift(gift);
    };
    input.focus();
  }
  function openDoor(gift) {
    get("gift-date").textContent = gift.day + " DECEMBER • " + advent.year;
    dialog.showModal();
    if (locked(gift.day)) challenge(gift);
    else revealGift(gift);
  }
  early.onclick = () => {
    const next = advent.gifts.find(gift => locked(gift.day));
    if (next) openDoor(next);
    else refresh();
  };
  const buttons = advent.gifts.map(gift => {
    const button = document.createElement("button");
    button.textContent = gift.day;
    button.onclick = () => openDoor(gift);
    get("gift-doors").append(button);
    return button;
  });
  let lastDay;
  function refresh() {
    lastDay = today();
    early.hidden = !advent.gifts.some(gift => locked(gift.day));
    buttons.forEach((button, i) => {
      const day = advent.gifts[i].day;
      button.toggleAttribute("data-locked", locked(day));
      button.setAttribute("aria-label", "Դեկտեմբերի " + day + (locked(day) ? ", բացել օրինակ լուծելով" : opened.has(day) ? ", նորից բացել" : ", բացել"));
      button.toggleAttribute("data-today", day === lastDay);
      button.toggleAttribute("data-open", opened.has(day));
    });
    note.textContent = lastDay < 25 ? "Առաջին նվերը՝ դեկտեմբերի 25-ին։" : lastDay > 31 ? "Բոլոր նվերներն արդեն հասանելի են։" : "Այսօր բացի՛ր " + lastDay + "-ը։ Ամեն օր՝ մի նոր նվեր։";
    if (preview) note.textContent = "Նախադիտում · Բոլոր 7 դռնակները բաց են։";
  }
  refresh();
  setInterval(() => { if (today() !== lastDay) refresh(); }, 15000);
  document.addEventListener("visibilitychange", refresh);
})();
