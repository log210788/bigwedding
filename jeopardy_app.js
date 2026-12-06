(() => {
  "use strict";

  const VALUES = [100, 200, 300, 400, 500];
  const STORAGE_KEY = "preply_tikhonov_jeopardy_state_v1";

  const PRESET_DECKS = {
    tikhonov_main: {
      name: "Tikhonov's Fluency, Twisters & Workplace Jeopardy 💼👅",
      categories: [
        {
          title: "1. Workplace Phrases (Nov 3) 💼",
          clues: [
            {
              clue: "Soften this blunt request using two Nov 3 phrases: 'Explain these Q3 numbers right now!'",
              answer: "'Could you SHED SOME LIGHT ON these Q3 figures?' or 'Let me WALK YOU THROUGH the numbers.' (UK offices love 'shed some light on' as a diplomatic alternative to 'Explain that'.)",
              ru: "Смягчите прямолинейную просьбу: 'Could you shed some light on these Q3 figures?' / 'Let me walk you through...'"
            },
            {
              clue: "Explain the difference between PACE and VELOCITY, then use 'outpace competitors' in a real business sentence.",
              answer: "PACE = ongoing subjective speed/rhythm; VELOCITY = speed with direction/over a duration. Example: 'We want to OUTPACE COMPETITORS over the next six months.'",
              ru: "Pace (темп, ритм) vs Velocity (скорость с направлением). Пример: 'We want to outpace competitors over the next six months.'"
            },
            {
              clue: "Contrast PLATEAU and EXPONENTIAL GROWTH, and give a 2-sentence example of a product or market.",
              answer: "EXPONENTIAL GROWTH = rapid, accelerating growth; PLATEAU = reaching a flat level (neither increasing nor decreasing). Example: 'We had exponential growth in Year 1, then we plateaued.'",
              ru: "Exponential growth (взрывной рост) и plateau (выход на плато — ни роста, ни падения)."
            },
            {
              clue: "In 2–3 crisp sentences, state the VALUE PROPOSITION of a product you know AND what your team BRINGS TO THE TABLE.",
              answer: "Example: 'Our value proposition is speed and reliability. What our team brings to the table is deep technical expertise plus a clear marketing plan.'",
              ru: "Value proposition (ценностное предложение для клиента) + bring to the table (что команда привносит в проект)."
            },
            {
              clue: "Skeptical CFO Challenge! Answer in 30–45s using at least 3 target phrases: 'Growth has plateaued and rivals are outpacing us. Why shouldn't I cut your budget by 20%?'",
              answer: "Model: 'Let me SHED SOME LIGHT ON that. If you cut 20%, our VALUE PROPOSITION suffers. Let me WALK YOU THROUGH what our team BRINGS TO THE TABLE so we can OUTPACE COMPETITORS.'",
              ru: "Ответьте как на встрече с финансовым директором, используя минимум 3 деловые фразы с прошлого урока."
            }
          ]
        },
        {
          title: "2. Speaking Drills & Upgrades 🎙️",
          clues: [
            {
              clue: "Fix two slips from Nov 3: 1) 'I should describe you.'  2) 'I didn't know how to... How it call.'",
              answer: "1) 'I should describe IT TO you.'  2) 'I didn't know WHAT IT'S CALLED' (or 'HOW TO SAY IT').",
              ru: "Исправьте две оговорки: describe IT TO you и what it's called / how to say it."
            },
            {
              clue: "Fix two slips from Nov 3: 1) 'I can restart to... play one more round.'  2) 'If I compare me with Elon Musk, it's not a growth at all.'",
              answer: "1) 'I can restart AND play one more round.'  2) 'If I compare MYSELF with Elon Musk, it BARELY COUNTS AS GROWTH.'",
              ru: "Исправьте: restart AND play one more round; compare MYSELF with... / barely counts as growth."
            },
            {
              clue: "Upgrade this meeting sentence from Nov 3: 'I discuss our business with my business partners, and I tell that I make a marketing plan.'",
              answer: "'When I discuss our business with my PARTNERS, I TELL THEM I'm PUTTING TOGETHER a marketing plan.' (Note: 'tell' needs a person: 'tell them'.)",
              ru: "Улучшите фразу: 'tell them' (обязательно с местоимением) и 'putting together a marketing plan'."
            },
            {
              clue: "30-Second Diplomatic Reframe: Soften both blunt lines: 1) 'You don't understand our timeline.'  2) 'Your idea is too expensive.'",
              answer: "1) 'Let me WALK YOU THROUGH our current timeline constraints.'  2) 'Could we SHED SOME LIGHT ON the ROI before committing that budget?'",
              ru: "Перефразируйте дипломатично, без резкого тона: 'Let me walk you through...' и вопрос об окупаемости (ROI)."
            },
            {
              clue: "60-Second Uninterrupted Pitch Hook: Deliver a 3-beat mini-pitch (1. Diagnosis -> 2. Value Proposition -> 3. Team Advantage) with zero stalling!",
              answer: "Clean 3-beat structure: Diagnosis ('Right now, growth has plateaued...') -> Value Prop ('Our solution delivers...') -> Team ('What we bring to the table is...').",
              ru: "Мини-питч на 60 секунд без пауз: 1) Диагноз, 2) Ценностное предложение, 3) Преимущество команды."
            }
          ]
        },
        {
          title: "3. Tongue Twisters & Cadence 👅",
          clues: [
            {
              clue: "Crisp P & B Plosives (Read twice—slow then fast!): 'Peter Piper picked a peck of pickled peppers.' + 'Big black bugs bleed blue black blood.'",
              answer: "Keep every /p/ and /b/ burst clean and don't drop final -d or -s sounds!",
              ru: "Чёткие взрывные согласные /p/ и /b/ — прочитайте дважды (медленно и быстро), не проглатывая окончания."
            },
            {
              clue: "TH vs. S Contrast (Read cleanly!): 'Thirty-three thousand feathers on a thrush's throat.' + 'The sixth sick sheik's sixth sheep's sick.'",
              answer: "Tip of the tongue lightly between the teeth for /θ/ (thirty, three, thousand), then pull back for /s/ (sixth, sick, sheep).",
              ru: "Контраст /θ/ (кончик языка между зубами) и /s/. Прочитайте чётко и без спешки!"
            },
            {
              clue: "W vs. V Precision (Russian superpower drill!): 'We surely shall see the sunshine soon.' + 'Very well, we'll walk west with Viktor's vivid velvet vest.'",
              answer: "Round your lips into a small circle for /w/ (we, walk, west); touch top teeth to bottom lip for /v/ (very, Viktor, vivid, velvet, vest).",
              ru: "Разница /w/ (губы трубочкой, без зубов) и /v/ (верхние зубы на нижней губе)."
            },
            {
              clue: "Dr. Seuss 'Fox in Socks' Cadence (Keep the bounce!): 'Through three cheese trees three free fleas flew. While these fleas flew, freezy breeze blew.'",
              answer: "Stress the rhythm: THROUGH three CHEESE trees THREE free FLEAS flew / WHILE these FLEAS flew, FREE-zy BREEZE blew!",
              ru: "Держите ритм и ударения в стиле доктора Сьюза! Прочитайте с интонацией и без запинки."
            },
            {
              clue: "Executive Tongue-Twister Sprint (Twice at speed!): 'Six sleek swans swam swiftly southwards.' + 'Specific statistics shed light on strategic shifts.'",
              answer: "Crisp /s/ + /w/ transitions and clean consonant clusters ('specific statistics', 'strategic shifts').",
              ru: "Бизнес-скороговорка на скорость: прочитайте обе фразы дважды подряд максимально чётко!"
            }
          ]
        },
        {
          title: "4. Fun Knowledge & World Trivia 🌍",
          clues: [
            {
              clue: "Language & Travel: Azerbaijani (spoken in Baku) belongs to the same language family as which major language to its west, allowing speakers to understand much of each other?",
              answer: "TURKISH! Both are Oghuz Turkic languages with high mutual intelligibility.",
              ru: "Турецкий язык (Turkish) — оба относятся к огузской группе тюркских языков."
            },
            {
              clue: "Gaming Lore: In 'Half-Life', what is the name of the silent theoretical physicist who wields a crowbar at the Black Mesa Research Facility?",
              answer: "GORDON FREEMAN! (And his iconic red crowbar.)",
              ru: "Гордон Фримен (Gordon Freeman) — физик-теоретик с монтировкой из Half-Life."
            },
            {
              clue: "Geography & Time: Thailand (Bangkok) sits in UTC+7. Which country has the MOST time zones in the world when counting overseas territories (12), and which has the most contiguous (11)?",
              answer: "FRANCE has 12 time zones (including overseas territories); RUSSIA has 11 contiguous time zones!",
              ru: "Франция (12 с заморскими территориями) и Россия (11 непрерывных часовых поясов)."
            },
            {
              clue: "British Comedy ('Only Fools and Horses'): In the famous chandelier scene we watched on Nov 3, what are the names of the two Trotter brothers?",
              answer: "DEL BOY (Derek) and RODNEY! (Classic 'wheelers and dealers' from Peckham, London.)",
              ru: "Дел Бой (Дерек) и Родни Троттер — классические 'wheelers and dealers'."
            },
            {
              clue: "Exponential Growth Math: If you could fold a standard 0.1 mm sheet of paper in half 42 times, roughly how far would the stack reach?",
              answer: "TO THE MOON! (2^42 x 0.1 mm is ~439,800 km—average distance to the Moon is ~384,400 km. Pure exponential growth!)",
              ru: "До Луны! (~440 000 км — наглядный пример экспоненциального роста.)"
            }
          ]
        },
        {
          title: "5. Describe & Improvise (Heads-Up!) 🎭",
          clues: [
            {
              clue: "Heads-Up (20s): Describe CHANDELIER and CEILING in English WITHOUT saying: light, hang, roof, or floor!",
              answer: "Example: 'A chandelier is a fancy, decorative glass object above your head in a grand room. The ceiling is the flat top surface of a room above you.'",
              ru: "Опишите слова 'люстра' (chandelier) и 'потолок' (ceiling) по-английски без запретных слов."
            },
            {
              clue: "Roald Dahl Vocab: Explain CUNNING and GRINNING (from 'The Crocodile and the Dentist') and give one quick example sentence for each!",
              answer: "CUNNING = clever at tricking others ('a cunning plan'). GRINNING = smiling broadly, often cheekily ('grinning from ear to ear').",
              ru: "Объясните слова cunning (хитрый) и grinning (широко ухмыляющийся) и приведите по примеру."
            },
            {
              clue: "Game Pitch (3 Sentences): Describe STARDEW VALLEY or VALORANT to someone who has never played a video game before.",
              answer: "Focus on the core loop, mood, and why it's fun—without jargon like 'FPS' or 'RPG' unless you explain it!",
              ru: "Опишите Stardew Valley или Valorant в 3 простых предложениях человеку, который никогда не играл в игры."
            },
            {
              clue: "2 Truths & 1 Lie (30s): Tell Lewis two true things and one believable lie about your work, travel, or week—Lewis has to guess the lie!",
              answer: "Deliver all three with the exact same calm, confident tone (and maybe a 'cunning' smile!).",
              ru: "Две правды и одна ложь о вашей работе, поездках или неделе — Льюис должен угадать ложь!"
            },
            {
              clue: "45-Second CEO Improv: Tell a quick 45-second story that naturally includes WHEELERS AND DEALERS, PLATEAUED, and SHED SOME LIGHT ON.",
              answer: "Bonus points if you keep a steady pace and land a punchy final sentence!",
              ru: "Импровизация на 45 секунд: вплетите в историю 'wheelers and dealers', 'plateaued' и 'shed some light on'."
            }
          ]
        }
      ],
      final: {
        category: "THE BOARDROOM GAUNTLET 🏆",
        clue: "60-Second Executive Finale: You are pitching to a skeptical CFO. In 60 seconds: 1) Diagnose why growth PLATEAUED, 2) State your VALUE PROPOSITION to OUTPACE COMPETITORS, and 3) Explain what your team BRINGS TO THE TABLE—delivered with crisp tongue-twister clarity!",
        answer: "Hit at least 4 of the 7 Nov 3 workplace phrases naturally, keep consonants crisp, and finish with a confident call to action!",
        ru: "Финал (60 сек): Выступите перед скептичным CFO — используйте минимум 4 деловые фразы с прошлого урока с чёткой дикцией и уверенным финалом!"
      }
    }
  };

  // State
  let state = {
    deckKey: "tikhonov_main",
    deck: structuredClone(PRESET_DECKS.tikhonov_main),
    usedTiles: {}, // "col-row": true
    dailyDoubleKey: "3-3",
    players: [
      { name: "Tikhonov 🇷🇺", score: 0 },
      { name: "Lewis 🇬🇧", score: 0 }
    ],
    activePlayerIdx: 0,
    timerSeconds: 45,
    soundEnabled: true,
    musicEnabled: true
  };

  let activeTile = null; // { col, row, value, isDailyDouble, wager }
  let timerInterval = null;
  let audioCtx = null;
  let musicInterval = null;

  // DOM Elements
  const $ = (id) => document.getElementById(id);
  const presetSelect = $("presetSelect");
  const timerSelect = $("timerSelect");
  const soundToggleBtn = $("soundToggleBtn");
  const musicToggleBtn = $("musicToggleBtn");
  const scoreboardEl = $("scoreboard");
  const boardEl = $("jeopardyBoard");

  // Clue Modal
  const clueModal = $("clueModal");
  const modalCategory = $("modalCategory");
  const modalValue = $("modalValue");
  const dailyDoubleBadge = $("dailyDoubleBadge");
  const modalTimer = $("modalTimer");
  const wagerView = $("wagerView");
  const wagerPlayerSelect = $("wagerPlayerSelect");
  const wagerInput = $("wagerInput");
  const clueView = $("clueView");
  const clueText = $("clueText");
  const answerBox = $("answerBox");
  const answerText = $("answerText");
  const modalFooter = $("modalFooter");
  const revealAnswerBtn = $("revealAnswerBtn");
  const awardRow = $("awardRow");

  // Final Modal
  const finalModal = $("finalModal");
  const finalCategoryBadge = $("finalCategoryBadge");
  const finalWagerStage = $("finalWagerStage");
  const finalWagersList = $("finalWagersList");
  const finalClueStage = $("finalClueStage");
  const finalClueText = $("finalClueText");
  const finalAnswerBox = $("finalAnswerBox");
  const finalAnswerText = $("finalAnswerText");
  const finalResolveList = $("finalResolveList");

  // Editor Modal
  const editorModal = $("editorModal");
  const playerCountInput = $("playerCountInput");
  const playerNamesInputs = $("playerNamesInputs");
  const editorGrid = $("editorGrid");
  const editFinalCat = $("editFinalCat");
  const editFinalClue = $("editFinalClue");
  const editFinalAnswer = $("editFinalAnswer");

  // Sound Effects & Thinking Music via HTML5 <audio> + PCM WAV Generator
  function buildWavUrl(notes, waveType = "triangle", volume = 0.5) {
    const sampleRate = 22050;
    const totalSamples = notes.reduce((sum, n) => sum + Math.floor(n.dur * sampleRate), 0);
    const buffer = new ArrayBuffer(44 + totalSamples * 2);
    const view = new DataView(buffer);

    const writeStr = (offset, str) => {
      for (let i = 0; i < str.length; i++) view.setUint8(offset + i, str.charCodeAt(i));
    };

    writeStr(0, "RIFF");
    view.setUint32(4, 36 + totalSamples * 2, true);
    writeStr(8, "WAVE");
    writeStr(12, "fmt ");
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, 1, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * 2, true);
    view.setUint16(32, 2, true);
    view.setUint16(34, 16, true);
    writeStr(36, "data");
    view.setUint32(40, totalSamples * 2, true);

    let offset = 44;
    for (const note of notes) {
      const len = Math.floor(note.dur * sampleRate);
      for (let i = 0; i < len; i++) {
        let sample = 0;
        if (note.freq > 0) {
          const t = i / sampleRate;
          const phase = (t * note.freq) % 1;
          if (waveType === "square") {
            sample = phase < 0.5 ? 1 : -1;
          } else if (waveType === "sawtooth") {
            sample = 2 * phase - 1;
          } else if (waveType === "triangle") {
            sample = 1 - 4 * Math.abs(phase - 0.5);
          } else {
            sample = Math.sin(2 * Math.PI * note.freq * t);
          }
          // Smooth attack & decay envelope
          const env = Math.min(1, i / 120) * Math.max(0, 1 - i / len);
          sample *= env * volume;
        }
        view.setInt16(offset, Math.max(-1, Math.min(1, sample)) * 32767, true);
        offset += 2;
      }
    }

    return URL.createObjectURL(new Blob([buffer], { type: "audio/wav" }));
  }

  const AUDIO_URLS = {
    open: buildWavUrl([{ freq: 523.25, dur: 0.14 }], "triangle", 0.55),
    dailyDouble: buildWavUrl(
      [
        { freq: 440, dur: 0.12 },
        { freq: 554.37, dur: 0.12 },
        { freq: 659.25, dur: 0.28 }
      ],
      "square",
      0.45
    ),
    correct: buildWavUrl(
      [
        { freq: 523.25, dur: 0.12 },
        { freq: 783.99, dur: 0.25 }
      ],
      "triangle",
      0.6
    ),
    wrong: buildWavUrl([{ freq: 185, dur: 0.32 }], "sawtooth", 0.45),
    timeUp: buildWavUrl(
      [
        { freq: 330, dur: 0.16 },
        { freq: 0, dur: 0.04 },
        { freq: 247, dur: 0.34 }
      ],
      "sawtooth",
      0.5
    ),
    dot: buildWavUrl([{ freq: 660, dur: 0.08 }], "triangle", 0.45),
    think: buildWavUrl(
      [
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 329.63, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 0, dur: 0.3 },
        { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 392.0, dur: 0.3 }, { freq: 523.25, dur: 0.3 },
        { freq: 587.33, dur: 0.3 }, { freq: 523.25, dur: 0.3 }, { freq: 493.88, dur: 0.3 }, { freq: 440.0, dur: 0.3 }
      ],
      "triangle",
      0.38
    )
  };

  const thinkAudio = new Audio(AUDIO_URLS.think);
  thinkAudio.loop = true;

  function playSound(key) {
    if (!state.soundEnabled) return;
    const url = AUDIO_URLS[key];
    if (!url) return;
    try {
      const a = new Audio(url);
      a.play().catch(() => {});
    } catch (_) {}
  }

  function playTone() {
    playSound("dot");
  }

  function stopThinkMusic() {
    try {
      thinkAudio.pause();
      thinkAudio.currentTime = 0;
    } catch (_) {}
  }

  function startThinkMusic() {
    stopThinkMusic();
    if (!state.musicEnabled) return;
    try {
      thinkAudio.currentTime = 0;
      thinkAudio.play().catch(() => {});
    } catch (_) {}
  }

  const sfx = {
    open: () => playSound("open"),
    dailyDouble: () => playSound("dailyDouble"),
    correct: () => playSound("correct"),
    wrong: () => playSound("wrong"),
    timeUp: () => playSound("timeUp")
  };

  function pickDailyDouble() {
    const numCols = state.deck?.categories?.length || 5;
    const col = Math.floor(Math.random() * numCols);
    const row = Math.floor(Math.random() * 3) + 1; // rows 1..3 ($200-$400)
    state.dailyDoubleKey = `${col}-${row}`;
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (_) {}
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) {
        pickDailyDouble();
        return;
      }
      const parsed = JSON.parse(raw);
      if (parsed && parsed.deck && Array.isArray(parsed.deck.categories)) {
        state = { ...state, ...parsed };
      }
    } catch (_) {
      pickDailyDouble();
    }
  }

  function populatePresetSelect() {
    presetSelect.innerHTML = "";
    Object.entries(PRESET_DECKS).forEach(([key, deck]) => {
      const opt = document.createElement("option");
      opt.value = key;
      opt.textContent = deck.name;
      presetSelect.appendChild(opt);
    });
    const customOpt = document.createElement("option");
    customOpt.value = "custom";
    customOpt.textContent = "Custom Board";
    presetSelect.appendChild(customOpt);
    presetSelect.value = state.deckKey;
  }

  function renderScoreboard() {
    scoreboardEl.innerHTML = "";
    state.players.forEach((player, idx) => {
      const card = document.createElement("div");
      card.className = `player-card${idx === state.activePlayerIdx ? " active-turn" : ""}`;
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      });

      const info = document.createElement("div");
      info.className = "player-info";
      const nameEl = document.createElement("div");
      nameEl.className = "player-name";
      nameEl.textContent = player.name;

      const scoreEl = document.createElement("div");
      scoreEl.className = `player-score${player.score < 0 ? " negative" : ""}`;
      scoreEl.textContent = `${player.score < 0 ? "-" : ""}$${Math.abs(player.score)}`;

      info.append(nameEl, scoreEl);

      const nudge = document.createElement("div");
      nudge.className = "player-nudge";
      const plusBtn = document.createElement("button");
      plusBtn.type = "button";
      plusBtn.className = "nudge-btn";
      plusBtn.textContent = "+100";
      plusBtn.onclick = () => {
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      const minusBtn = document.createElement("button");
      minusBtn.type = "button";
      minusBtn.className = "nudge-btn";
      minusBtn.textContent = "-100";
      minusBtn.onclick = () => {
        player.score -= 100;
        saveState();
        renderScoreboard();
      };

      nudge.append(plusBtn, minusBtn);
      card.append(info, nudge);
      scoreboardEl.appendChild(card);
    });
  }

  function renderBoard() {
    boardEl.innerHTML = "";
    const numCols = state.deck.categories.length;
    boardEl.style.gridTemplateColumns = `repeat(${numCols}, 1fr)`;

    // Category Headers
    state.deck.categories.forEach((cat) => {
      const header = document.createElement("div");
      header.className = "cat-header";
      header.textContent = cat.title;
      boardEl.appendChild(header);
    });

    // Clue Tiles (5 rows x N cols)
    for (let row = 0; row < 5; row++) {
      for (let col = 0; col < numCols; col++) {
        const key = `${col}-${row}`;
        const used = Boolean(state.usedTiles[key]);
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = `clue-tile${used ? " used" : ""}`;
        btn.disabled = used;
        btn.textContent = `$${VALUES[row]}`;
        btn.addEventListener("click", () => openTile(col, row));
        boardEl.appendChild(btn);
      }
    }
  }

  function stopTimer() {
    if (timerInterval) {
      clearInterval(timerInterval);
      timerInterval = null;
    }
    stopThinkMusic();
  }

  function startTimer() {
    stopTimer();
    const secs = Number(state.timerSeconds);
    if (!secs) {
      modalTimer.classList.add("hidden");
      return;
    }
    let remaining = secs;
    modalTimer.classList.remove("hidden", "danger");
    modalTimer.textContent = remaining;
    startThinkMusic();

    timerInterval = setInterval(() => {
      remaining -= 1;
      modalTimer.textContent = remaining;
      if (remaining <= 5 && remaining > 0) {
        modalTimer.classList.add("danger");
      }
      if (remaining <= 0) {
        stopTimer();
        modalTimer.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  function renderAwardButtons() {
    awardRow.innerHTML = "";
    const pts = activeTile.wager ?? activeTile.value;

    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = `+$${pts}`;
      winBtn.onclick = () => {
        sfx.correct();
        player.score += pts;
        state.activePlayerIdx = idx;
        finishTile();
      };

      const loseBtn = document.createElement("button");
      loseBtn.type = "button";
      loseBtn.className = "btn btn-red";
      loseBtn.textContent = `-$${pts}`;
      loseBtn.onclick = () => {
        sfx.wrong();
        player.score -= pts;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, loseBtn);
      awardRow.appendChild(group);
    });

    const passBtn = document.createElement("button");
    passBtn.type = "button";
    passBtn.className = "btn btn-ghost";
    passBtn.textContent = "Pass / No Points";
    passBtn.onclick = finishTile;
    awardRow.appendChild(passBtn);
  }

  function openTile(col, row) {
    const key = `${col}-${row}`;
    const cat = state.deck.categories[col];
    const item = cat.clues[row];
    const value = VALUES[row];
    const isDD = key === state.dailyDoubleKey;

    activeTile = { col, row, key, value, isDailyDouble: isDD, wager: null, item };

    modalCategory.textContent = cat.title;
    modalValue.textContent = `$${value}`;
    clueText.textContent = item.clue;
    answerText.textContent = item.answer;
    answerBox.classList.add("hidden");
    $("clueTranslateBox").classList.add("hidden");
    revealAnswerBtn.classList.remove("hidden");

    if (isDD) {
      sfx.dailyDouble();
      dailyDoubleBadge.classList.remove("hidden");
      wagerView.classList.remove("hidden");
      clueView.classList.add("hidden");
      modalFooter.classList.add("hidden");
      modalTimer.classList.add("hidden");

      wagerPlayerSelect.innerHTML = "";
      state.players.forEach((p, idx) => {
        const opt = document.createElement("option");
        opt.value = String(idx);
        opt.textContent = `${p.name} ($${p.score})`;
        wagerPlayerSelect.appendChild(opt);
      });
      wagerPlayerSelect.value = String(state.activePlayerIdx);
      wagerInput.value = String(Math.max(value, 400));
    } else {
      sfx.open();
      dailyDoubleBadge.classList.add("hidden");
      wagerView.classList.add("hidden");
      clueView.classList.remove("hidden");
      modalFooter.classList.remove("hidden");
      renderAwardButtons();
      startTimer();
    }

    clueModal.classList.remove("hidden");
  }

  function lockDailyDoubleWager() {
    const idx = Number(wagerPlayerSelect.value);
    const wager = Math.max(50, Number(wagerInput.value) || activeTile.value);
    state.activePlayerIdx = idx;
    activeTile.wager = wager;
    modalValue.textContent = `$${wager} WAGER`;

    wagerView.classList.add("hidden");
    clueView.classList.remove("hidden");
    modalFooter.classList.remove("hidden");
    renderAwardButtons();
    renderScoreboard();
    startTimer();
  }

  function finishTile() {
    if (activeTile) {
      state.usedTiles[activeTile.key] = true;
    }
    closeClueModal();
    saveState();
    renderScoreboard();
    renderBoard();
  }

  function closeClueModal() {
    stopTimer();
    clueModal.classList.add("hidden");
    activeTile = null;
  }

  // Final Jeopardy
  function openFinalJeopardy() {
    const finalData = state.deck.final || PRESET_DECKS.tikhonov_main.final;
    finalCategoryBadge.textContent = finalData.category;
    finalClueText.textContent = finalData.clue;
    finalAnswerText.textContent = finalData.answer;

    finalWagerStage.classList.remove("hidden");
    finalClueStage.classList.add("hidden");
    finalAnswerBox.classList.add("hidden");
    $("finalTranslateBox").classList.add("hidden");
    finalResolveList.classList.add("hidden");

    finalWagersList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const row = document.createElement("div");
      row.className = "final-player-row";
      row.innerHTML = `
        <strong>${p.name} (Score: $${p.score})</strong>
        <label>Wager: <input type="number" class="final-wager-input" data-idx="${idx}" min="0" step="50" value="${Math.max(0, Math.min(500, p.score))}" /></label>
      `;
      finalWagersList.appendChild(row);
    });

    finalModal.classList.remove("hidden");
  }

  function revealFinalClue() {
    sfx.open();
    const wagers = [...document.querySelectorAll(".final-wager-input")].map((el) =>
      Math.max(0, Number(el.value) || 0)
    );

    finalWagerStage.classList.add("hidden");
    finalClueStage.classList.remove("hidden");

    finalResolveList.innerHTML = "";
    state.players.forEach((p, idx) => {
      const wager = wagers[idx] || 0;
      const box = document.createElement("div");
      box.className = "final-player-row";
      box.innerHTML = `<strong>${p.name} (Wager: $${wager})</strong>`;

      const btns = document.createElement("div");
      btns.style.display = "flex";
      btns.style.gap = "6px";

      const okBtn = document.createElement("button");
      okBtn.type = "button";
      okBtn.className = "btn btn-green";
      okBtn.textContent = `+$${wager}`;
      okBtn.onclick = () => {
        sfx.correct();
        p.score += wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      const badBtn = document.createElement("button");
      badBtn.type = "button";
      badBtn.className = "btn btn-red";
      badBtn.textContent = `-$${wager}`;
      badBtn.onclick = () => {
        sfx.wrong();
        p.score -= wager;
        okBtn.disabled = true;
        badBtn.disabled = true;
        saveState();
        renderScoreboard();
      };

      btns.append(okBtn, badBtn);
      box.appendChild(btns);
      finalResolveList.appendChild(box);
    });
  }

  // Board Editor
  function renderPlayerNameInputs() {
    const count = Math.min(4, Math.max(1, Number(playerCountInput.value) || 2));
    playerCountInput.value = String(count);
    playerNamesInputs.innerHTML = "";
    for (let i = 0; i < count; i++) {
      const inp = document.createElement("input");
      inp.type = "text";
      inp.value = state.players[i]?.name || `Player ${i + 1}`;
      inp.placeholder = `Player ${i + 1}`;
      inp.dataset.pidx = String(i);
      playerNamesInputs.appendChild(inp);
    }
  }

  function openEditor() {
    playerCountInput.value = String(state.players.length);
    renderPlayerNameInputs();

    editorGrid.innerHTML = "";
    state.deck.categories.forEach((cat, col) => {
      const colEl = document.createElement("div");
      colEl.className = "editor-col";

      const catInp = document.createElement("input");
      catInp.type = "text";
      catInp.className = "editor-cat-input";
      catInp.value = cat.title;
      catInp.dataset.col = String(col);
      colEl.appendChild(catInp);

      cat.clues.forEach((item, row) => {
        const cell = document.createElement("div");
        cell.className = "editor-cell";
        cell.innerHTML = `<span class="editor-cell-val">$${VALUES[row]}</span>`;

        const clueArea = document.createElement("textarea");
        clueArea.value = item.clue;
        clueArea.placeholder = "Clue / Prompt";
        clueArea.dataset.col = String(col);
        clueArea.dataset.row = String(row);
        clueArea.dataset.field = "clue";

        const ansArea = document.createElement("textarea");
        ansArea.value = item.answer;
        ansArea.placeholder = "Answer";
        ansArea.dataset.col = String(col);
        ansArea.dataset.row = String(row);
        ansArea.dataset.field = "answer";

        cell.append(clueArea, ansArea);
        colEl.appendChild(cell);
      });

      editorGrid.appendChild(colEl);
    });

    const finalData = state.deck.final || PRESET_DECKS.tikhonov_main.final;
    editFinalCat.value = finalData.category;
    editFinalClue.value = finalData.clue;
    editFinalAnswer.value = finalData.answer;

    editorModal.classList.remove("hidden");
  }

  function saveEditorChanges() {
    const newPlayers = [...playerNamesInputs.querySelectorAll("input")].map((inp, i) => ({
      name: inp.value.trim() || `Player ${i + 1}`,
      score: state.players[i]?.score ?? 0
    }));
    state.players = newPlayers;
    if (state.activePlayerIdx >= state.players.length) state.activePlayerIdx = 0;

    editorGrid.querySelectorAll(".editor-cat-input").forEach((inp) => {
      const col = Number(inp.dataset.col);
      state.deck.categories[col].title = inp.value.trim() || `Category ${col + 1}`;
    });

    editorGrid.querySelectorAll("textarea").forEach((ta) => {
      const col = Number(ta.dataset.col);
      const row = Number(ta.dataset.row);
      const field = ta.dataset.field;
      state.deck.categories[col].clues[row][field] = ta.value.trim();
    });

    state.deck.final = {
      category: editFinalCat.value.trim() || "FINAL JEOPARDY",
      clue: editFinalClue.value.trim() || "Bonus speaking challenge!",
      answer: editFinalAnswer.value.trim() || "Open-ended"
    };

    state.deckKey = "custom";
    presetSelect.value = "custom";
    saveState();
    renderScoreboard();
    renderBoard();
    editorModal.classList.add("hidden");
  }

  // Event Listeners
  presetSelect.addEventListener("change", () => {
    const key = presetSelect.value;
    if (key === "custom") return;
    state.deckKey = key;
    state.deck = structuredClone(PRESET_DECKS[key]);
    state.usedTiles = {};
    if (DEFAULT_PLAYER_BY_DECK[key] && state.players.length >= 1) {
      state.players[0].name = DEFAULT_PLAYER_BY_DECK[key];
      state.players.forEach((p) => { p.score = 0; });
      state.activePlayerIdx = 0;
    }
    blitzIdx = 0;
    tabooIdx = 0;
    structureTopicIdx = 0;
    pickDailyDouble();
    updateTranslateLabels();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  timerSelect.addEventListener("change", () => {
    state.timerSeconds = Number(timerSelect.value);
    saveState();
  });

  soundToggleBtn.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
    if (state.soundEnabled) sfx.open();
    saveState();
  });

  musicToggleBtn.addEventListener("click", () => {
    state.musicEnabled = !state.musicEnabled;
    musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
    if (!state.musicEnabled) {
      stopThinkMusic();
    } else if (!clueModal.classList.contains("hidden") && timerInterval) {
      startThinkMusic();
    }
    saveState();
  });

  $("resetBoardBtn").addEventListener("click", () => {
    state.usedTiles = {};
    state.players.forEach((p) => (p.score = 0));
    pickDailyDouble();
    saveState();
    renderScoreboard();
    renderBoard();
  });

  $("closeModalBtn").addEventListener("click", closeClueModal);
  $("lockWagerBtn").addEventListener("click", lockDailyDoubleWager);
  revealAnswerBtn.addEventListener("click", () => {
    stopTimer();
    answerBox.classList.remove("hidden");
    revealAnswerBtn.classList.add("hidden");
  });

  $("finalJeopardyBtn").addEventListener("click", openFinalJeopardy);
  $("closeFinalBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalModal.classList.add("hidden");
  });
  $("revealFinalClueBtn").addEventListener("click", () => {
    revealFinalClue();
    startThinkMusic();
  });
  $("showFinalAnswerBtn").addEventListener("click", () => {
    stopThinkMusic();
    finalAnswerBox.classList.remove("hidden");
    finalResolveList.classList.remove("hidden");
  });

  $("editBoardBtn").addEventListener("click", openEditor);
  $("closeEditorBtn").addEventListener("click", () => editorModal.classList.add("hidden"));
  playerCountInput.addEventListener("change", renderPlayerNameInputs);
  $("saveEditorBtn").addEventListener("click", saveEditorChanges);

  $("exportJsonBtn").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state.deck, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "preply-jeopardy-deck.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  $("importJsonInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const imported = JSON.parse(String(reader.result));
        if (Array.isArray(imported.categories) && imported.categories.length >= 5) {
          state.deck = imported;
          state.deckKey = "custom";
          state.usedTiles = {};
          saveState();
          openEditor();
          renderBoard();
        } else {
          alert("Invalid Jeopardy JSON format (expected at least 5 categories).");
        }
      } catch {
        alert("Could not parse JSON file.");
      }
    };
    reader.readAsText(file);
  });

  document.addEventListener("keydown", (e) => {
    if (clueModal.classList.contains("hidden")) return;
    if (e.key === "Escape") closeClueModal();
    if (e.code === "Space" && wagerView.classList.contains("hidden")) {
      e.preventDefault();
      stopTimer();
      answerBox.classList.remove("hidden");
      revealAnswerBtn.classList.add("hidden");
    }
  });

  // =========================


  // =========================
  // Tikhonov V Bonus Round Data
  // =========================
  const TIKHONOV_BLITZ_PROMPTS = [
    "Name 5 WORKPLACE PHRASES or BUSINESS VERBS (e.g. walk through, plateau, outpace) in 15 seconds!",
    "Name 5 VIDEO GAMES or GAMING GENRES (e.g. Half-Life, Stardew Valley, Valorant) in 15 seconds!",
    "Name 5 WORDS STARTING WITH 'TH' or 'S' for crisp pronunciation in 15 seconds!",
    "Name 5 THINGS YOU MIGHT FIND IN A BRITISH COMEDY or OLD HOUSE (e.g. chandelier, ceiling) in 15 seconds!",
    "Name 5 COUNTRIES or CITIES IN ASIA & EUROPE you've visited or want to visit in 15 seconds!",
    "Name 5 ADJECTIVES FROM ROALD DAHL / DR. SEUSS (e.g. cunning, grinning, frantic) in 15 seconds!"
  ];

  const TIKHONOV_BLITZ_RUSSIAN = [
    "Назовите 5 деловых фраз или бизнес-глаголов за 15 секунд!",
    "Назовите 5 видеоигр или игровых жанров за 15 секунд!",
    "Назовите 5 английских слов на 'TH' или 'S' для чёткого произношения за 15 секунд!",
    "Назовите 5 вещей из британской комедии или старинного дома за 15 секунд!",
    "Назовите 5 стран или городов Азии и Европы за 15 секунд!",
    "Назовите 5 ярких прилагательных (напр. cunning, grinning) за 15 секунд!"
  ];

  function isTikhonovDeck() {
    return state.deckKey === "tikhonov_main";
  }

  function getBlitzPrompts() {
    return TIKHONOV_BLITZ_PROMPTS;
  }

  function getBlitzDurationMs() {
    return 15000;
  }

  const blitzModal = $("blitzModal");
  const blitzTimerEl = $("blitzTimer");
  const blitzCounterLabel = $("blitzCounterLabel");
  const blitzPromptEl = $("blitzPrompt");
  const blitzDots = [...document.querySelectorAll("#blitzDots .blitz-dot")];
  const blitzAwardRow = $("blitzAwardRow");

  let blitzIdx = 0;
  let blitzInterval = null;
  let blitzRemainingMs = 10000;

  function stopBlitzTimer() {
    if (blitzInterval) {
      clearInterval(blitzInterval);
      blitzInterval = null;
    }
  }

  function renderBlitzPrompt() {
    stopBlitzTimer();
    const prompts = getBlitzPrompts();
    if (blitzIdx >= prompts.length) blitzIdx = 0;
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    blitzTimerEl.classList.remove("danger");
    blitzCounterLabel.textContent = `Prompt ${blitzIdx + 1} of ${prompts.length}`;
    blitzPromptEl.textContent = prompts[blitzIdx];
    const blitzBadge = blitzModal?.querySelector(".dd-badge");
    if (blitzBadge) blitzBadge.textContent = `5 IN ${Math.round(blitzRemainingMs / 1000)} SECONDS`;
    const startBtn = $("blitzStartBtn");
    if (startBtn) {
      startBtn.textContent = "▶ Start 15s Timer";
    }
    $("blitzTranslateBox").classList.add("hidden");
    blitzDots.forEach((d) => d.classList.remove("checked"));
  }

  function renderBlitzAwardButtons() {
    blitzAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const winBtn = document.createElement("button");
      winBtn.type = "button";
      winBtn.className = "btn btn-green";
      winBtn.textContent = "+$300 (5/5)";
      winBtn.onclick = () => {
        sfx.correct();
        player.score += 300;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      const partialBtn = document.createElement("button");
      partialBtn.type = "button";
      partialBtn.className = "btn btn-secondary";
      partialBtn.textContent = "+$100";
      partialBtn.onclick = () => {
        sfx.open();
        player.score += 100;
        saveState();
        renderScoreboard();
      };

      group.append(label, winBtn, partialBtn);
      blitzAwardRow.appendChild(group);
    });
  }

  function startBlitzTimer() {
    stopBlitzTimer();
    blitzRemainingMs = getBlitzDurationMs();
    blitzTimerEl.classList.remove("danger");
    sfx.open();

    blitzInterval = setInterval(() => {
      blitzRemainingMs -= 100;
      if (blitzRemainingMs <= 3000 && blitzRemainingMs > 0) {
        blitzTimerEl.classList.add("danger");
      }
      if (blitzRemainingMs <= 0) {
        stopBlitzTimer();
        blitzTimerEl.textContent = "0.0";
        sfx.timeUp();
        return;
      }
      blitzTimerEl.textContent = (blitzRemainingMs / 1000).toFixed(1);
    }, 100);
  }

  blitzDots.forEach((dot) => {
    dot.addEventListener("click", () => {
      dot.classList.toggle("checked");
      playTone(660, 0.06, "triangle");
    });
  });

  $("blitzBtn").addEventListener("click", () => {
    renderBlitzPrompt();
    renderBlitzAwardButtons();
    blitzModal.classList.remove("hidden");
  });

  $("closeBlitzBtn").addEventListener("click", () => {
    stopBlitzTimer();
    blitzModal.classList.add("hidden");
  });

  $("blitzStartBtn").addEventListener("click", startBlitzTimer);
  $("blitzNextBtn").addEventListener("click", () => {
    const prompts = getBlitzPrompts();
    blitzIdx = (blitzIdx + 1) % prompts.length;
    renderBlitzPrompt();
  });

  // =========================
  // Bonus Round 2: Taboo
  // =========================


  // =========================
  // Bonus Round 2: Taboo (Heads Up Style)
  // =========================
  const TIKHONOV_TABOO_CARDS = [
    { target: "VALUE PROPOSITION 💼", forbidden: ["benefit", "customer", "product", "unique"], ru: "Ценностное предложение: уникальная польза продукта для клиента." },
    { target: "SHED LIGHT ON 💡", forbidden: ["explain", "clarify", "dark", "numbers"], ru: "Пролить свет на что-то — мягко объяснить, прояснить ситуацию." },
    { target: "PLATEAU 📈", forbidden: ["flat", "growth", "stop", "increase"], ru: "Плато: период, когда рост остановился на одном уровне." },
    { target: "OUTPACE COMPETITORS 🏃", forbidden: ["faster", "rival", "beat", "speed"], ru: "Опережать конкурентов по темпу роста или развития." },
    { target: "BRING TO THE TABLE 🤝", forbidden: ["skill", "offer", "team", "contribute"], ru: "Что вы привносите в команду/сделку (ваши сильные стороны)." },
    { target: "WHEELERS AND DEALERS 🎩", forbidden: ["money", "quick", "clever", "business"], ru: "Дельцы / предприимчивые люди, ищущие быструю выгоду." },
    { target: "EXPONENTIAL GROWTH 🚀", forbidden: ["fast", "math", "double", "rapid"], ru: "Экспоненциальный (взрывной, ускоряющийся) рост." },
    { target: "CHANDELIER ✨", forbidden: ["light", "ceiling", "hang", "lamp"], ru: "Люстра (из сцены «Only Fools and Horses»)." },
    { target: "GORDON FREEMAN 🕶️", forbidden: ["Half-Life", "crowbar", "scientist", "game"], ru: "Гордон Фримен — главный герой Half-Life с монтировкой." },
    { target: "CUNNING 🦊", forbidden: ["clever", "trick", "smart", "fox"], ru: "Хитрый, изобретательный (из стихотворения Роальда Даля)." }
  ];

  function getTabooCards() {
    return TIKHONOV_TABOO_CARDS;
  }

  const tabooModal = $("tabooModal");
  const tabooTimerEl = $("tabooTimer");
  const tabooRoundScoreEl = $("tabooRoundScore");
  const tabooTargetEl = $("tabooTarget");
  const tabooListEl = $("tabooList");
  const tabooAwardRow = $("tabooAwardRow");

  let tabooIdx = 0;
  let tabooRoundPoints = 0;
  let tabooInterval = null;
  let tabooRemaining = 45;

  function stopTabooTimer() {
    if (tabooInterval) {
      clearInterval(tabooInterval);
      tabooInterval = null;
    }
  }

  function renderTabooCard() {
    const cards = getTabooCards();
    if (tabooIdx >= cards.length) tabooIdx = 0;
    const card = cards[tabooIdx];
    tabooTargetEl.textContent = card.target;
    $("tabooTranslateBox").classList.add("hidden");
    const forbiddenLabel = document.querySelector(".taboo-forbidden-label");
    if (forbiddenLabel) {
      forbiddenLabel.textContent = state.deckKey === "abdi" ? "SPEAKING HELPER CLUES" : "FORBIDDEN WORDS";
    }
    tabooListEl.innerHTML = "";
    card.forbidden.forEach((word) => {
      const li = document.createElement("li");
      li.textContent = word;
      tabooListEl.appendChild(li);
    });
    tabooRoundScoreEl.textContent = `Round: ${tabooRoundPoints < 0 ? "-" : ""}$${Math.abs(tabooRoundPoints)}`;
  }

  function renderTabooAwardButtons() {
    tabooAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "btn btn-gold";
      btn.textContent = `Bank Round to ${player.name}`;
      btn.onclick = () => {
        sfx.correct();
        player.score += tabooRoundPoints;
        state.activePlayerIdx = idx;
        tabooRoundPoints = 0;
        renderTabooCard();
        saveState();
        renderScoreboard();
      };
      tabooAwardRow.appendChild(btn);
    });
  }

  function startTabooTimer() {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    sfx.open();

    tabooInterval = setInterval(() => {
      tabooRemaining -= 1;
      tabooTimerEl.textContent = String(tabooRemaining);
      if (tabooRemaining <= 10 && tabooRemaining > 0) {
        tabooTimerEl.classList.add("danger");
      }
      if (tabooRemaining <= 0) {
        stopTabooTimer();
        tabooTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  $("tabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooRemaining = 45;
    tabooTimerEl.textContent = "45";
    tabooTimerEl.classList.remove("danger");
    tabooRoundPoints = 0;
    renderTabooCard();
    renderTabooAwardButtons();
    tabooModal.classList.remove("hidden");
  });

  $("closeTabooBtn").addEventListener("click", () => {
    stopTabooTimer();
    tabooModal.classList.add("hidden");
  });

  $("tabooStartBtn").addEventListener("click", startTabooTimer);
  $("tabooGotItBtn").addEventListener("click", () => {
    sfx.correct();
    tabooRoundPoints += 200;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooBuzzBtn").addEventListener("click", () => {
    sfx.wrong();
    tabooRoundPoints -= 100;
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  $("tabooNextBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    tabooIdx = (tabooIdx + 1) % cards.length;
    renderTabooCard();
  });

  // =========================
  // Slow Speech (TTS) & Afaan Oromoo / Italian Translation Helper
  // =========================
  function speakSlowEnglish(text) {
    if (!("speechSynthesis" in window)) return;
    try {
      window.speechSynthesis.cancel();
      const clean = String(text || "").replace(/[🟢🔴⏰🍕🇪🇹🏙️🌍📅❌✅]/g, "").trim();
      if (!clean) return;
      const u = new SpeechSynthesisUtterance(clean);
      u.lang = "en-US";
      u.rate = state.deckKey === "abdi" ? 0.78 : 0.92;
      window.speechSynthesis.speak(u);
    } catch (_) {}
  }

  if ($("speakClueBtn")) {
    $("speakClueBtn").addEventListener("click", () => {
      const ansVisible = !answerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${clueText.textContent}. ${answerText.textContent}` : clueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  if ($("speakFinalBtn")) {
    $("speakFinalBtn").addEventListener("click", () => {
      const ansVisible = !finalAnswerBox.classList.contains("hidden");
      const textToRead = ansVisible ? `${finalClueText.textContent}. ${finalAnswerText.textContent}` : finalClueText.textContent;
      speakSlowEnglish(textToRead);
    });
  }

  // =========================
  // Language Hint & Translation Helpers (Russian for Tikhonov V)
  // =========================
  function updateTranslateLabels() {
    const badgeText = "🇷🇺 Русский";
    const btnFullText = "🇷🇺 Подсказка на русском";
    const btnShortText = "🇷🇺 Русский";

    ["clueTranslateLabel", "finalTranslateLabel", "blitzTranslateLabel", "tabooTranslateLabel"].forEach((id) => {
      const el = $(id);
      if (el) el.textContent = badgeText;
    });
    if ($("translateClueBtn")) $("translateClueBtn").textContent = btnFullText;
    if ($("translateFinalBtn")) $("translateFinalBtn").textContent = btnFullText;
    if ($("translateBlitzBtn")) $("translateBlitzBtn").textContent = btnShortText;
    if ($("translateTabooBtn")) $("translateTabooBtn").textContent = btnShortText;
  }

  const translationCache = new Map();

  async function translateText(text, targetLang = "es") {
    const clean = (text || "").trim();
    if (!clean) return "";
    const cacheKey = `${targetLang}:${clean}`;
    if (translationCache.has(cacheKey)) return translationCache.get(cacheKey);

    try {
      const url = `https://translate.googleapis.com/translate_a/single?client=gtx&sl=en&tl=${targetLang}&dt=t&q=${encodeURIComponent(clean)}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = (data?.[0] || []).map((part) => part?.[0] || "").join("").trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    try {
      const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(clean)}&langpair=en|${targetLang}`;
      const res = await fetch(url);
      if (res.ok) {
        const data = await res.json();
        const translated = data?.responseData?.translatedText?.trim();
        if (translated) {
          translationCache.set(cacheKey, translated);
          return translated;
        }
      }
    } catch (_) {}

    return null;
  }

  async function handleTranslateClick(btn, boxEl, textEl, getSourceText, getDirectHint) {
    if (!boxEl.classList.contains("hidden")) {
      boxEl.classList.add("hidden");
      return;
    }
    updateTranslateLabels();

    if (typeof getDirectHint === "function") {
      const direct = getDirectHint();
      if (direct) {
        textEl.textContent = direct;
        boxEl.classList.remove("hidden");
        return;
      }
    }

    const targetLang = "es";
    const source = getSourceText();
    const originalLabel = btn.textContent;
    btn.disabled = true;
    btn.textContent = "⏳ Translating...";
    const translated = await translateText(source, targetLang);
    btn.disabled = false;
    btn.textContent = originalLabel;

    if (translated) {
      textEl.textContent = translated;
      boxEl.classList.remove("hidden");
    } else {
      window.open(`https://translate.google.com/?sl=en&tl=${targetLang}&text=${encodeURIComponent(source)}&op=translate`, "_blank");
    }
  }

  $("translateClueBtn").addEventListener("click", () => {
    const clue = clueText.textContent;
    const ansVisible = !answerBox.classList.contains("hidden");
    const source = ansVisible ? `${clue}\n\nAnswer: ${answerText.textContent}` : clue;
    handleTranslateClick(
      $("translateClueBtn"),
      $("clueTranslateBox"),
      $("clueTranslateText"),
      () => source,
      () => activeTile?.item?.ru
    );
  });

  $("translateFinalBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateFinalBtn"),
      $("finalTranslateBox"),
      $("finalTranslateText"),
      () => finalClueText.textContent,
      () => state.deck?.final?.ru
    );
  });

  $("translateBlitzBtn").addEventListener("click", () => {
    handleTranslateClick(
      $("translateBlitzBtn"),
      $("blitzTranslateBox"),
      $("blitzTranslateText"),
      () => blitzPromptEl.textContent,
      () => TIKHONOV_BLITZ_RUSSIAN[blitzIdx]
    );
  });

  $("translateTabooBtn").addEventListener("click", () => {
    const cards = getTabooCards();
    const card = cards[tabooIdx];
    const source = `${card.target} (${card.forbidden.join(", ")})`;
    handleTranslateClick(
      $("translateTabooBtn"),
      $("tabooTranslateBox"),
      $("tabooTranslateText"),
      () => source,
      () => card?.ru
    );
  });


  // =========================
  // Bonus Round 3: Structure Sprint (Tikhonov's 30s–60s Executive & Fluency Drills)
  // =========================
  const TIKHONOV_STRUCTURE_TOPICS = [
    {
      topic: "2-Minute Executive Pitch (3 Beats) 💼",
      framework: "DIAGNOSIS • VALUE PROP • TEAM",
      phases: ["1. CURRENT DIAGNOSIS", "2. VALUE PROPOSITION", "3. TEAM ADVANTAGE"],
      tips: [
        "Diagnosis: 'Growth has plateaued, and competitors are starting to outpace us.'",
        "Value Prop: 'Our value proposition is simple—let me walk you through the three benefits.'",
        "Team Advantage: 'Here is what our team brings to the table to deliver exponential growth.'"
      ]
    },
    {
      topic: "Skeptical CFO Budget Challenge 💰",
      framework: "ACKNOWLEDGE • SHED LIGHT • ROI",
      phases: ["1. DIPLOMATIC ACK", "2. SHED LIGHT ON DATA", "3. PROTECT VALUE PROP"],
      tips: [
        "Acknowledge: 'That's a fair challenge—let me shed some light on those Q3 numbers.'",
        "Shed Light: 'If we cut 20% today, here is the exact timeline impact—let me walk you through it.'",
        "ROI: 'Keeping this funded lets us outpace competitors over the next six months.'"
      ]
    },
    {
      topic: "Softening Blunt Workplace Feedback 🤝",
      framework: "BLUNT • DIPLOMATIC • NEXT STEP",
      phases: ["1. THE ISSUE", "2. SOFT UK FRAME", "3. ACTIONABLE STEP"],
      tips: [
        "Avoid: 'Explain these numbers right now' or 'You don't understand our timeline.'",
        "Use: 'Could you shed some light on these figures?' / 'Let me walk you through our constraints.'",
        "Close: 'What can we both bring to the table to get this back on track?'"
      ]
    },
    {
      topic: "Tongue-Twister & Cadence Warm-Up 👅",
      framework: "SLOW • CRISP • FAST",
      phases: ["1. SLOW & CLEAR", "2. RHYTHM BOUNCE", "3. FAST SPRINT"],
      tips: [
        "Slow: 'Through three cheese trees three free fleas flew.' (Watch /θ/ vs /s/ and /w/ vs /v/.)",
        "Rhythm: 'Specific statistics shed light on strategic shifts.' (Keep consonant endings crisp!)",
        "Fast: Deliver both twice without stumbling or dropping final -s/-t sounds."
      ]
    },
    {
      topic: "Game or Film Recommendation 🎮",
      framework: "HOOK • MECHANICS • WHY IT'S GREAT",
      phases: ["1. ONE-LINE HOOK", "2. HOW IT PLAYS", "3. VALUE PROPOSITION"],
      tips: [
        "Hook: Pitch Half-Life, Stardew Valley, or Valorant to someone who has never played it.",
        "Mechanics: Describe the core loop cleanly—don't get stuck on 'how it's called'!",
        "Value Prop: Explain what makes it stand out and outpace competitors in its genre."
      ]
    }
  ];

  function getStructureTopics() {
    return TIKHONOV_STRUCTURE_TOPICS;
  }

  const structureModal = $("structureModal");
  const structureTimerEl = $("structureTimer");
  const structureFrameworkBadge = $("structureFrameworkBadge");
  const structureCounterLabel = $("structureCounterLabel");
  const structurePromptEl = $("structurePrompt");
  const structureTipEl = $("structureTip");
  const structurePhasesWrap = $("structurePhases");
  const structurePhaseBtns = [...document.querySelectorAll("#structurePhases .phase-pill")];
  const structureAwardRow = $("structureAwardRow");
  const fillerCountEl = $("fillerCount");

  let structureTopicIdx = 0;
  let structurePhaseIdx = 0;
  let structureInterval = null;
  let structureRemaining = 60;
  let fillerSlips = 0;

  function stopStructureTimer() {
    if (structureInterval) {
      clearInterval(structureInterval);
      structureInterval = null;
    }
  }

  function renderStructureView() {
    stopStructureTimer();
    const topics = getStructureTopics();
    if (structureTopicIdx >= topics.length) structureTopicIdx = 0;
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");

    const item = topics[structureTopicIdx];
    structureFrameworkBadge.textContent = item.framework;
    structureCounterLabel.textContent = `Topic ${structureTopicIdx + 1} of ${topics.length}`;
    structurePromptEl.textContent = item.topic;
    structureTipEl.textContent = item.tips[structurePhaseIdx];

    structurePhaseBtns.forEach((btn, i) => {
      btn.textContent = item.phases[i];
      btn.classList.toggle("active", i === structurePhaseIdx);
      btn.classList.toggle("done", i < structurePhaseIdx);
    });
  }

  function renderStructureAwardButtons() {
    structureAwardRow.innerHTML = "";
    state.players.forEach((player, idx) => {
      const group = document.createElement("div");
      group.className = "award-group";

      const label = document.createElement("span");
      label.className = "award-player-label";
      label.textContent = player.name;

      const phaseBtn = document.createElement("button");
      phaseBtn.type = "button";
      phaseBtn.className = "btn btn-secondary";
      phaseBtn.textContent = "+$150 (Phase)";
      phaseBtn.onclick = () => {
        sfx.open();
        player.score += 150;
        saveState();
        renderScoreboard();
      };

      const cleanBtn = document.createElement("button");
      cleanBtn.type = "button";
      cleanBtn.className = "btn btn-green";
      cleanBtn.textContent = "+$500 (Clean Sprint!)";
      cleanBtn.onclick = () => {
        sfx.correct();
        player.score += 500;
        state.activePlayerIdx = idx;
        saveState();
        renderScoreboard();
      };

      group.append(label, phaseBtn, cleanBtn);
      structureAwardRow.appendChild(group);
    });
  }

  function startStructureTimer() {
    stopStructureTimer();
    structureRemaining = 60;
    structureTimerEl.textContent = "60";
    structureTimerEl.classList.remove("danger");
    sfx.open();

    structureInterval = setInterval(() => {
      structureRemaining -= 1;
      structureTimerEl.textContent = String(structureRemaining);
      if (structureRemaining <= 5 && structureRemaining > 0) {
        structureTimerEl.classList.add("danger");
      }
      if (structureRemaining <= 0) {
        stopStructureTimer();
        structureTimerEl.textContent = "TIME";
        sfx.timeUp();
      }
    }, 1000);
  }

  structurePhaseBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      structurePhaseIdx = Number(btn.dataset.phase);
      renderStructureView();
    });
  });

  $("structureBtn").addEventListener("click", () => {
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
    renderStructureAwardButtons();
    structureModal.classList.remove("hidden");
  });

  $("closeStructureBtn").addEventListener("click", () => {
    stopStructureTimer();
    structureModal.classList.add("hidden");
  });

  $("structureStartBtn").addEventListener("click", startStructureTimer);

  $("structureNextPhaseBtn").addEventListener("click", () => {
    structurePhaseIdx = (structurePhaseIdx + 1) % 3;
    renderStructureView();
  });

  $("structureNextTopicBtn").addEventListener("click", () => {
    const topics = getStructureTopics();
    structureTopicIdx = (structureTopicIdx + 1) % topics.length;
    structurePhaseIdx = 0;
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
    renderStructureView();
  });

  $("fillerPlusBtn").addEventListener("click", () => {
    sfx.wrong();
    fillerSlips += 1;
    fillerCountEl.textContent = String(fillerSlips);
  });

  $("fillerResetBtn").addEventListener("click", () => {
    fillerSlips = 0;
    fillerCountEl.textContent = "0";
  });

  // =========================
  // How to Play Modal (Afaan Oromoo - Qubee)
  // =========================
  const howToPlayModal = $("howToPlayModal");
  if ($("howToPlayBtn") && howToPlayModal) {
    $("howToPlayBtn").addEventListener("click", () => {
      sfx.open();
      howToPlayModal.classList.remove("hidden");
    });
  }
  if ($("closeHowToPlayBtn") && howToPlayModal) {
    $("closeHowToPlayBtn").addEventListener("click", () => {
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("startFromHowToBtn") && howToPlayModal) {
    $("startFromHowToBtn").addEventListener("click", () => {
      sfx.correct();
      howToPlayModal.classList.add("hidden");
    });
  }
  if ($("speakHowToPhraseBtn")) {
    $("speakHowToPhraseBtn").addEventListener("click", () => {
      speakSlowEnglish("Could I have Cinema and Character Arcs for three hundred, please?");
    });
  }

  // Init
  loadState();
  populatePresetSelect();
  updateTranslateLabels();
  timerSelect.value = String(state.timerSeconds);
  soundToggleBtn.textContent = state.soundEnabled ? "🔊 Sound On" : "🔇 Sound Off";
  musicToggleBtn.textContent = state.musicEnabled ? "🎵 Music On" : "🔇 Music Off";
  renderScoreboard();
  renderBoard();
})();
