<<<<<<< HEAD
"use strict";

const STORAGE_KEY = "gram-user-data";
const savedData = loadSavedData();
const SESSION_KEY = "gram-session";
const USER_DATA_PREFIX = "gram-user-data:";

function getSessionUser() {
  try {
    return localStorage.getItem(SESSION_KEY)?.trim() || "";
  } catch (error) {
    console.warn("تعذر قراءة جلسة GRAM:", error);
    return "";
  }
}

function getUserDataKey(username) {
  return `${USER_DATA_PREFIX}${username.toLowerCase()}`;
}

function loadUserData(username) {
  try {
    return JSON.parse(localStorage.getItem(getUserDataKey(username))) || {};
  } catch (error) {
    console.warn("تعذر قراءة بيانات المستخدم:", error);
    return {};
  }
}

function restoreUserData(username) {
  const userData = loadUserData(username);
  document.querySelectorAll("form[data-form]").forEach((form) => {
    const values = userData[form.dataset.form];
    if (!values) return;
    Object.entries(values).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
  });
}

function loadSavedData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (error) {
    console.warn("تعذر قراءة بيانات GRAM المحفوظة:", error);
    return {};
  }
}

function saveCurrentData() {
  const username = getSessionUser();
  if (!username) return;
  const data = {};
  document.querySelectorAll("form[data-form]").forEach((form) => {
    data[form.dataset.form] = Object.fromEntries(new FormData(form).entries());
  });
  try {
    localStorage.setItem(getUserDataKey(username), JSON.stringify(data));
  } catch (error) {
    console.error("تعذر حفظ بيانات GRAM:", error);
  }
}

function restoreSavedData() {
  document.querySelectorAll("form[data-form]").forEach((form) => {
    const values = savedData[form.dataset.form];
    if (!values) return;
    Object.entries(values).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
  });
}

function updateAuthUI() {
  const username = getSessionUser();
  const loginForm = document.getElementById("login-form");
  const userSession = document.getElementById("user-session");
  const userName = document.getElementById("user-name");
  if (!loginForm || !userSession || !userName) return;

  if (username) {
    loginForm.hidden = true;
    userSession.hidden = false;
    userName.textContent = username;
  } else {
    loginForm.hidden = false;
    userSession.hidden = true;
    userName.textContent = "";
  }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = new FormData(loginForm).get("username")?.trim();
    if (!username) return;
    try {
      localStorage.setItem(SESSION_KEY, username);
    } catch (error) {
      console.error("تعذر حفظ جلسة GRAM:", error);
      return;
    }
    updateAuthUI();
    restoreUserData(username);
  });
}

const logoutButton = document.getElementById("logout-button");
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (error) {
      console.error("تعذر إنهاء جلسة GRAM:", error);
      return;
    }
    document.querySelectorAll("form[data-form]").forEach((form) => form.reset());
    resetResultCards();
    updateAuthUI();
  });
}

function formatNumber(value) {
  return Math.round(value).toLocaleString("ar");
}

let humanModelCounter = 0;

function legacyRealHumanModelMarkup() {
  const modelId = `gram-real-human-${humanModelCounter++}`;
  return `
    <div class="result-visual human-visual" aria-hidden="true">
      <span class="visual-caption">GRAM REAL HUMAN · FACELESS 3D</span>
      <span class="scan-line"></span>
      <svg viewBox="0 0 280 430">
        <defs>
          <linearGradient id="${modelId}-skin" x1=".12" y1=".03" x2=".9" y2=".98">
            <stop offset="0" stop-color="#f6d2b4"/>
            <stop offset=".22" stop-color="#dba17d"/>
            <stop offset=".48" stop-color="#bd7958"/>
            <stop offset=".72" stop-color="#82503d"/>
            <stop offset="1" stop-color="#4b2d25"/>
          </linearGradient>
          <linearGradient id="${modelId}-skin-light" x1=".1" y1=".05" x2=".9" y2=".95">
            <stop offset="0" stop-color="#ffe0c4"/>
            <stop offset=".35" stop-color="#d99a74"/>
            <stop offset=".75" stop-color="#9d6048"/>
            <stop offset="1" stop-color="#543128"/>
          </linearGradient>
          <radialGradient id="${modelId}-head" cx=".32" cy=".18" r=".88">
            <stop offset="0" stop-color="#ffe4c8"/>
            <stop offset=".32" stop-color="#d99a74"/>
            <stop offset=".7" stop-color="#995e48"/>
            <stop offset="1" stop-color="#56332a"/>
          </radialGradient>
          <linearGradient id="${modelId}-muscle" x1=".06" y1=".05" x2=".94" y2=".95">
            <stop offset="0" stop-color="#eab18b"/>
            <stop offset=".32" stop-color="#bd7958"/>
            <stop offset=".7" stop-color="#8a523e"/>
            <stop offset="1" stop-color="#4d2d26"/>
          </linearGradient>
          <linearGradient id="${modelId}-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#c17b5b"/>
            <stop offset=".55" stop-color="#754638"/>
            <stop offset="1" stop-color="#39241f"/>
          </linearGradient>
          <radialGradient id="${modelId}-rim" cx=".5" cy=".25" r=".8">
            <stop offset="0" stop-color="#dfff38" stop-opacity=".28"/>
            <stop offset=".55" stop-color="#dfff38" stop-opacity=".08"/>
            <stop offset="1" stop-color="#dfff38" stop-opacity="0"/>
          </radialGradient>
          <filter id="${modelId}-shadow" x="-45%" y="-35%" width="190%" height="190%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity=".62"/>
          </filter>
          <filter id="${modelId}-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8"/>
          </filter>
        </defs>

        <ellipse cx="140" cy="409" rx="83" ry="13" fill="#000" opacity=".72"/>
        <ellipse cx="140" cy="405" rx="62" ry="9" fill="#dfff38" opacity=".13"/>
        <ellipse cx="140" cy="208" rx="118" ry="168" fill="url(#${modelId}-rim)" opacity=".4"/>

        <g filter="url(#${modelId}-shadow)">
          <!-- realistic blank head and neck -->
          <path d="M119 93 Q121 109 116 124 L101 137 Q111 151 140 153 Q169 151 179 137 L164 124 Q159 109 161 93Z" fill="url(#${modelId}-deep)"/>
          <ellipse cx="140" cy="58" rx="34" ry="45" fill="url(#${modelId}-head)"/>
          <path d="M107 56 Q110 30 129 18 Q149 10 163 31 Q169 41 169 57 Q159 42 140 38 Q121 40 107 56Z" fill="#3a2925" opacity=".34"/>
          <path d="M110 54 Q103 66 108 80 Q111 91 119 87" fill="none" stroke="#6f4437" stroke-width="7" stroke-linecap="round"/>
          <path d="M170 54 Q177 66 172 80 Q169 91 161 87" fill="none" stroke="#5e392f" stroke-width="7" stroke-linecap="round"/>
          <path d="M121 100 Q140 108 159 100" fill="none" stroke="#754638" stroke-width="2" opacity=".45"/>

          <!-- natural shoulder slope and upper torso -->
          <path d="M102 130 Q77 129 60 143 Q48 153 43 170 Q48 177 59 179 L79 170 Q91 160 104 149Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M178 130 Q203 129 220 143 Q232 153 237 170 Q232 177 221 179 L201 170 Q189 160 176 149Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M102 130 Q119 121 140 124 Q161 121 178 130 Q192 145 189 172 L181 224 Q176 255 140 260 Q104 255 99 224 L91 172 Q88 145 102 130Z" fill="url(#${modelId}-muscle)"/>
          <path d="M105 136 Q121 143 140 139 Q159 143 175 136 Q163 157 140 166 Q117 157 105 136Z" fill="#f2bea0" opacity=".28"/>
          <path d="M140 138 L140 256" stroke="#623c31" stroke-width="2" opacity=".58"/>
          <path d="M104 154 Q119 165 140 158 Q161 165 176 154" fill="none" stroke="#754638" stroke-width="2.4" opacity=".62"/>
          <path d="M102 181 Q120 192 140 184 Q160 192 178 181" fill="none" stroke="#754638" stroke-width="2" opacity=".54"/>
          <path d="M102 207 Q119 216 140 209 Q161 216 178 207" fill="none" stroke="#754638" stroke-width="1.8" opacity=".48"/>
          <path d="M105 230 Q120 238 140 232 Q160 238 175 230" fill="none" stroke="#754638" stroke-width="1.6" opacity=".42"/>
          <path d="M96 151 Q82 169 94 209" fill="none" stroke="#4d3028" stroke-width="8" opacity=".34"/>
          <path d="M184 151 Q198 169 186 209" fill="none" stroke="#422923" stroke-width="8" opacity=".38"/>

          <!-- upper arms, elbows and forearms -->
          <path d="M60 172 Q45 171 39 184 Q32 199 35 219 L42 250 Q46 263 57 264 Q68 265 72 253 L77 217 Q81 192 75 180 Q71 173 60 172Z" fill="url(#${modelId}-skin)"/>
          <path d="M220 172 Q235 171 241 184 Q248 199 245 219 L238 250 Q234 263 223 264 Q212 265 208 253 L203 217 Q199 192 205 180 Q209 173 220 172Z" fill="url(#${modelId}-skin)"/>
          <path d="M42 249 Q37 264 41 281 L47 322 Q50 333 60 334 Q70 334 73 323 L70 287 Q69 267 72 252Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M238 249 Q243 264 239 281 L233 322 Q230 333 220 334 Q210 334 207 323 L210 287 Q211 267 208 252Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M47 321 Q43 333 46 347 Q49 358 59 358 Q68 358 72 347 L73 327Z" fill="url(#${modelId}-deep)"/>
          <path d="M233 321 Q237 333 234 347 Q231 358 221 358 Q212 358 208 347 L207 327Z" fill="url(#${modelId}-deep)"/>
          <path d="M52 355 Q47 365 51 375 Q55 381 62 379 Q68 376 68 367 L69 357Z" fill="#a9664e"/>
          <path d="M228 355 Q233 365 229 375 Q225 381 218 379 Q212 376 212 367 L211 357Z" fill="#955743"/>
          <path d="M48 192 Q55 208 47 235" fill="none" stroke="#f4c5a5" stroke-width="3" opacity=".26"/>
          <path d="M232 192 Q225 208 233 235" fill="none" stroke="#4a2d26" stroke-width="3" opacity=".32"/>

          <!-- pelvis and legs -->
          <path d="M99 239 Q116 252 140 250 Q164 252 181 239 L186 285 Q171 299 140 301 Q109 299 94 285Z" fill="url(#${modelId}-deep)"/>
          <path d="M99 277 Q109 268 124 272 Q129 278 130 294 L125 351 Q121 367 108 369 Q96 367 92 355 L88 304 Q87 291 99 277Z" fill="url(#${modelId}-skin)"/>
          <path d="M181 277 Q171 268 156 272 Q151 278 150 294 L155 351 Q159 367 172 369 Q184 367 188 355 L192 304 Q193 291 181 277Z" fill="url(#${modelId}-skin)"/>
          <path d="M94 347 Q104 339 119 347 L117 370 Q113 383 103 385 Q93 384 89 374Z" fill="url(#${modelId}-muscle)"/>
          <path d="M186 347 Q176 339 161 347 L163 370 Q167 383 177 385 Q187 384 191 374Z" fill="url(#${modelId}-muscle)"/>
          <path d="M91 371 Q103 364 117 372 L117 394 Q111 402 98 402 Q88 401 83 394Z" fill="url(#${modelId}-deep)"/>
          <path d="M189 371 Q177 364 163 372 L163 394 Q169 402 182 402 Q192 401 197 394Z" fill="url(#${modelId}-deep)"/>
          <path d="M93 294 Q107 305 123 295" fill="none" stroke="#f1b89a" stroke-width="2" opacity=".36"/>
          <path d="M187 294 Q173 305 157 295" fill="none" stroke="#482b24" stroke-width="2" opacity=".42"/>
          <path d="M91 347 Q105 355 117 347" fill="none" stroke="#754638" stroke-width="2" opacity=".48"/>
          <path d="M189 347 Q175 355 163 347" fill="none" stroke="#754638" stroke-width="2" opacity=".48"/>
        </g>

        <g opacity=".55" fill="none" stroke="#dfff38" stroke-width=".8">
          <path d="M140 22 L140 393"/>
          <path d="M72 160 L208 160"/>
          <circle cx="140" cy="200" r="100"/>
        </g>
      </svg>
      <span class="visual-status"><i></i>مجسم إنسان حقيقي بلا وجه · عرض فوري</span>
    </div>`;
}

function professionalVisualMarkup() {
  const visualId = `gram-analysis-${humanModelCounter++}`;
  return `
    <div class="result-visual analysis-visual" aria-hidden="true">
      <span class="visual-caption">GRAM PERFORMANCE ANALYSIS</span>
      <span class="scan-line"></span>
      <svg viewBox="0 0 320 340">
        <defs>
          <radialGradient id="${visualId}-core" cx=".38" cy=".32" r=".72">
            <stop offset="0" stop-color="#f7ffc7"/>
            <stop offset=".28" stop-color="#dfff38"/>
            <stop offset=".68" stop-color="#819500"/>
            <stop offset="1" stop-color="#303600"/>
          </radialGradient>
          <linearGradient id="${visualId}-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#dfff38" stop-opacity=".9"/>
            <stop offset="1" stop-color="#dfff38" stop-opacity="0"/>
          </linearGradient>
          <filter id="${visualId}-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="${visualId}-shadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#000" flood-opacity=".58"/>
          </filter>
        </defs>

        <g opacity=".35" fill="none" stroke="#dfff38" stroke-width=".8">
          <circle cx="160" cy="170" r="132"/>
          <circle cx="160" cy="170" r="104"/>
          <circle cx="160" cy="170" r="76"/>
          <path d="M160 18 L160 322 M8 170 L312 170"/>
          <path d="M64 74 L256 266 M256 74 L64 266"/>
        </g>

        <g filter="url(#${visualId}-shadow)">
          <circle cx="160" cy="170" r="67" fill="#191a16" stroke="#dfff38" stroke-width="1.5"/>
          <circle cx="160" cy="170" r="52" fill="url(#${visualId}-core)" opacity=".94"/>
          <circle cx="160" cy="170" r="36" fill="#20211d" stroke="#dfff38" stroke-width="1" opacity=".96"/>
          <circle cx="160" cy="170" r="17" fill="#dfff38" filter="url(#${visualId}-glow)"/>
          <path d="M160 137 L160 203 M127 170 L193 170" stroke="#f7ffc7" stroke-width="2" opacity=".72"/>
          <circle cx="160" cy="170" r="9" fill="#171713"/>
        </g>

        <g class="analysis-orbit orbit-one" fill="none" stroke="#dfff38">
          <circle cx="160" cy="170" r="89" stroke-width="1.4" stroke-dasharray="5 12"/>
          <circle cx="249" cy="170" r="5" fill="#dfff38" stroke="none"/>
        </g>
        <g class="analysis-orbit orbit-two" fill="none" stroke="#9db000">
          <circle cx="160" cy="170" r="111" stroke-width="1" stroke-dasharray="2 17"/>
          <circle cx="160" cy="59" r="4" fill="#dfff38" stroke="none"/>
        </g>

        <g class="analysis-bars" fill="#dfff38">
          <rect x="42" y="252" width="6" height="34" rx="3" opacity=".28"/>
          <rect x="55" y="238" width="6" height="48" rx="3" opacity=".42"/>
          <rect x="68" y="226" width="6" height="60" rx="3" opacity=".58"/>
          <rect x="81" y="210" width="6" height="76" rx="3" opacity=".74"/>
          <rect x="94" y="195" width="6" height="91" rx="3" opacity=".9"/>
          <rect x="107" y="230" width="6" height="56" rx="3" opacity=".55"/>
          <rect x="120" y="248" width="6" height="38" rx="3" opacity=".38"/>
        </g>

        <g class="analysis-points" fill="#dfff38">
          <circle cx="50" cy="84" r="3"/><circle cx="75" cy="51" r="2"/>
          <circle cx="269" cy="84" r="3"/><circle cx="247" cy="52" r="2"/>
          <circle cx="282" cy="238" r="3"/><circle cx="247" cy="289" r="2"/>
          <circle cx="38" cy="238" r="3"/><circle cx="73" cy="289" r="2"/>
        </g>

        <path d="M20 290 C76 250, 98 290, 146 242 S222 224, 300 176"
          fill="none" stroke="url(#${visualId}-beam)" stroke-width="2"/>
        <path d="M20 304 C78 278, 112 298, 148 268 S222 254, 300 220"
          fill="none" stroke="#dfff38" stroke-width=".8" opacity=".32"/>

        <g font-family="Arial, sans-serif" fill="#d2d2ca" font-size="8">
          <text x="23" y="34">LIVE METRIC</text>
          <text x="238" y="34">GRAM / 01</text>
          <text x="220" y="309">PRECISION CORE</text>
        </g>
      </svg>
      <span class="visual-status"><i></i>تحليل ذكي · جاهز للنتيجة</span>
    </div>`;
}

function renderResultCard(id, config) {
  const target = document.getElementById(id);
  if (!target) return;
  const metrics = (config.metrics || []).map((item) =>
    `<div><span>${item.label}</span><strong>${item.value}</strong></div>`
  ).join("");
  target.innerHTML = `
    <div class="result-layout">
      ${professionalVisualMarkup()}
      <div class="result-details">
        <span class="result-label">${config.label}</span>
        <strong class="result-value">${config.value}</strong>
        <p class="result-summary">${config.summary}</p>
        ${metrics ? `<div class="result-metrics">${metrics}</div>` : ""}
        ${config.extra || ""}
      </div>
    </div>`;
}

function resetResultCards() {
  renderResultCard("daily-result", {
    label: "النتيجة اليومية",
    value: "جاهز للحساب",
    summary: "أدخل بياناتك للحصول على تقدير السعرات والبروتين.",
    metrics: [{ label: "الطريقة", value: "Mifflin" }, { label: "الهدف", value: "محدد" }]
  });
  renderResultCard("macros-result", {
    label: "توزيع الماكروز",
    value: "جاهز للتوزيع",
    summary: "أدخل السعرات اليومية لعرض نسب البروتين والكارب والدهون.",
    metrics: [{ label: "البروتين", value: "—" }, { label: "الكارب", value: "—" }, { label: "الدهون", value: "—" }]
  });
  renderResultCard("rm-result", {
    label: "تقدير القوة",
    value: "جاهز للرفع",
    summary: "أدخل الوزن والتكرارات للحصول على تقدير الـ1RM.",
    metrics: [{ label: "المعادلات", value: "3" }, { label: "النسب", value: "4" }]
  });
  renderResultCard("water-result", {
    label: "الهدف المائي",
    value: "جاهز للحساب",
    summary: "أدخل وزنك ونشاطك للحصول على هدف الماء اليومي.",
    metrics: [{ label: "الوزن", value: "كجم" }, { label: "النشاط", value: "يومي" }]
  });
}

function activateTool(toolId) {
  const tab = document.querySelector(`.tab[data-tool="${toolId}"]`);
  const panel = document.getElementById(toolId);
  if (!tab || !panel) return;

  document.querySelectorAll(".tab").forEach((item) => {
    item.classList.toggle("active", item === tab);
    item.setAttribute("aria-selected", String(item === tab));
  });
  document.querySelectorAll(".tool-panel").forEach((item) => {
    const active = item === panel;
    item.classList.toggle("active", active);
    item.hidden = !active;
  });
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => activateTool(tab.dataset.tool));
});

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("input", saveCurrentData);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const calculators = {
      daily: calculateDaily,
      macros: calculateMacros,
      rm: calculateRm,
      water: calculateWater
    };
    calculators[form.dataset.form]?.(values);
    saveCurrentData();
  });
});

function calculateDaily(values) {
  const weight = Number(values.weight);
  const height = Number(values.height);
  const age = Number(values.age);
  const bodyFat = Number(values.bodyFat);
  const mifflinBmr = 10 * weight + 6.25 * height - 5 * age + (values.gender === "male" ? 5 : -161);
  const katchBmr = bodyFat > 0
    ? 370 + 21.6 * weight * (1 - bodyFat / 100)
    : null;
  const bmr = katchBmr || mifflinBmr;
  const maintenance = bmr * Number(values.activity);
  const goalMultiplier = values.goal === "cut" ? 0.85 : values.goal === "bulk" ? 1.10 : 1;
  const calories = maintenance * goalMultiplier;
  const protein = weight * (values.goal === "cut" ? 2 : values.goal === "bulk" ? 1.8 : 1.6);
  const goalText = values.goal === "cut" ? "تنشيف" : values.goal === "bulk" ? "تضخيم" : "ثبات";
  const methodText = katchBmr ? "Katch-McArdle" : "Mifflin-St Jeor";
  renderResultCard("daily-result", {
    label: `نتيجة هدف ${goalText}`,
    value: `${formatNumber(calories)} سعرة`,
    summary: `تم الحساب باستخدام ${methodText}. راقب التقدم وعدّل تدريجياً.`,
    metrics: [
      { label: "البروتين", value: `${formatNumber(protein)} جم` },
      { label: "الطريقة", value: methodText },
      { label: "المعدل", value: `${Number(values.activity)}×` }
    ]
  });
}

function calculateMacros(values) {
  const calories = Number(values.calories);
  const proteinRatio = Number(values.proteinRatio) / 100;
  const fatRatio = Number(values.fatRatio) / 100;
  const carbsRatio = Math.max(0, 1 - proteinRatio - fatRatio);
  const protein = calories * proteinRatio / 4;
  const carbs = calories * carbsRatio / 4;
  const fat = calories * fatRatio / 9;
  renderResultCard("macros-result", {
    label: `توزيع ${formatNumber(calories)} سعرة`,
    value: `${formatNumber(protein)} جم بروتين`,
    summary: "توزيع يومي متوازن بحسب النسب المختارة.",
    metrics: [
      { label: "الكاربوهيدرات", value: `${formatNumber(carbs)} جم` },
      { label: "الدهون", value: `${formatNumber(fat)} جم` },
      { label: "إجمالي النسب", value: "100%" }
    ],
    extra: `<div class="macro-bars">
      <div><i class="protein" style="width:${proteinRatio * 100}%"></i><span>بروتين ${Math.round(proteinRatio * 100)}%</span></div>
      <div><i class="carbs" style="width:${carbsRatio * 100}%"></i><span>كاربوهيدرات ${Math.round(carbsRatio * 100)}%</span></div>
      <div><i class="fat" style="width:${fatRatio * 100}%"></i><span>دهون ${Math.round(fatRatio * 100)}%</span></div>
    </div>`
  });
}

function calculateRm(values) {
  const weight = Number(values.lifted);
  const reps = Number(values.reps);
  const epley = weight * (1 + reps / 30);
  const brzycki = weight * (36 / (37 - reps));
  const lombardi = weight * Math.pow(reps, 0.10);
  const oneRm = reps === 1 ? weight : (epley + brzycki + lombardi) / 3;
  const rows = [90, 85, 80, 75].map((percent) =>
    `<tr><td>${percent}%</td><td>${(oneRm * percent / 100).toFixed(1)} كجم</td></tr>`
  ).join("");
  renderResultCard("rm-result", {
    label: "متوسط ثلاث معادلات معتمدة",
    value: `${oneRm.toFixed(1)} كجم`,
    summary: "تقدير أقصى وزن لمرة واحدة مع أوزان تدريبية مقترحة.",
    metrics: [
      { label: "الوزن المرفوع", value: `${weight} كجم` },
      { label: "التكرارات", value: `${reps}` },
      { label: "المعادلات", value: "3" }
    ],
    extra: `<table class="rm-table"><tbody>${rows}</tbody></table>`
  });
}

function calculateWater(values) {
  const liters = (Number(values.weight) * 35 + Number(values.activity)) / 1000;
  renderResultCard("water-result", {
    label: "الهدف اليومي التقريبي",
    value: `${liters.toFixed(1)} لتر`,
    summary: "زد الكمية في الطقس الحار أو عند التعرق الشديد.",
    metrics: [
      { label: "الوزن", value: `${values.weight} كجم` },
      { label: "النشاط", value: `${Number(values.activity) / 1000} لتر` },
      { label: "القاعدة", value: "35 مل/كجم" }
    ]
  });
}

const clearButton = document.getElementById("clear-data");
if (clearButton) {
  clearButton.addEventListener("click", () => {
    try {
      const username = getSessionUser();
      localStorage.removeItem(username ? getUserDataKey(username) : STORAGE_KEY);
    } catch (error) {
      console.error("تعذر مسح بيانات GRAM:", error);
    }
    document.querySelectorAll("form[data-form]").forEach((form) => form.reset());
    resetResultCards();
  });
}

const timerDuration = document.getElementById("timer-duration");
const timerDisplay = document.getElementById("timer-display");
const timerStatus = document.getElementById("timer-status");
let remainingSeconds = 60;
let timerInterval = null;
let timerDeadline = 0;

function updateTimerDisplay() {
  if (!timerDisplay) return;
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  stopTimer();
  const minutes = Number(timerDuration?.value);
  const safeMinutes = Number.isFinite(minutes) && minutes >= 1 && minutes <= 1000000
    ? Math.floor(minutes)
    : 1;
  if (timerDuration) timerDuration.value = String(safeMinutes);
  remainingSeconds = safeMinutes * 60;
  updateTimerDisplay();
  if (timerStatus) timerStatus.textContent = "جاهز للبدء";
}

let timerAudioContext = null;

function ensureTimerAudioContext() {
  try {
    if (!timerAudioContext) {
      timerAudioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (timerAudioContext.state === "suspended") timerAudioContext.resume();
    return timerAudioContext;
  } catch (error) {
    console.warn("تعذر تشغيل تنبيه المؤقت:", error);
    return null;
  }
}

function playBeep() {
  const context = ensureTimerAudioContext();
  if (!context) return;
  const now = context.currentTime;
  [880, 1108, 1320].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = now + index * .18;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.14, start);
    gain.gain.exponentialRampToValueAtTime(.001, start + .34);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + .35);
  });
  if (navigator.vibrate) navigator.vibrate([120, 70, 120]);
}

document.getElementById("timer-start")?.addEventListener("click", () => {
  if (timerInterval) return;
  if (remainingSeconds <= 0) resetTimer();
  ensureTimerAudioContext();
  if (timerStatus) timerStatus.textContent = "الراحة جارية...";
  timerDeadline = performance.now() + remainingSeconds * 1000;
  timerInterval = setInterval(() => {
    remainingSeconds = Math.max(0, Math.ceil((timerDeadline - performance.now()) / 1000));
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      stopTimer();
      if (timerStatus) timerStatus.textContent = "انتهت الراحة!";
      playBeep();
    }
  }, 250);
});

document.getElementById("timer-stop")?.addEventListener("click", () => {
  stopTimer();
  if (timerStatus) timerStatus.textContent = "تم الإيقاف";
});
document.getElementById("timer-reset")?.addEventListener("click", resetTimer);
timerDuration?.addEventListener("input", () => {
  const minutes = Number(timerDuration.value);
  if (timerDuration.value !== "" && Number.isFinite(minutes) && minutes >= 1 && minutes <= 1000000) {
    resetTimer();
  } else if (timerDuration.value === "" && timerStatus) {
    timerStatus.textContent = "أدخل مدة من 1 إلى 1000000 دقيقة";
  }
});
timerDuration?.addEventListener("change", resetTimer);

const installButton = document.getElementById("install-app");
const installStatus = document.getElementById("install-status");
let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (installStatus) installStatus.textContent = "تمت إضافة المؤقت للشاشة الرئيسية.";
});

if (installButton) {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);
  if (isIOS && installStatus) {
    installStatus.textContent = "على Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
  }
  installButton.addEventListener("click", async (event) => {
    if (installPrompt) {
      event.preventDefault();
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (installStatus) {
        installStatus.textContent = choice.outcome === "accepted"
          ? "تمت إضافة المؤقت للشاشة الرئيسية."
          : "يمكنك المحاولة من قائمة المتصفح.";
      }
      return;
    }

    if (isIOS) {
      event.preventDefault();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "GRAM Timer",
            text: "أضف مؤقت الراحة إلى الشاشة الرئيسية.",
            url: installButton.href
          });
        } catch (error) {
          if (error.name !== "AbortError" && installStatus) {
            installStatus.textContent = "من Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
          }
        }
      } else if (installStatus) {
        installStatus.textContent = "من Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
      }
      return;
    }

    if (isAndroid) {
      event.preventDefault();
      if (installStatus) {
        installStatus.textContent = "من قائمة المتصفح (⋮) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";
      }
      return;
    }

    if (installStatus) installStatus.textContent = "من قائمة المتصفح اختر «تثبيت التطبيق».";
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("تعذر تسجيل خدمة التطبيق:", error);
    });
  });
}

const sessionUser = getSessionUser();
updateAuthUI();
if (sessionUser) {
  restoreUserData(sessionUser);
} else {
  restoreSavedData();
}
resetTimer();
resetResultCards();

if (window.location.hash && document.getElementById(window.location.hash.slice(1))) {
  activateTool(window.location.hash.slice(1));
}
=======
"use strict";

const STORAGE_KEY = "gram-user-data";
const savedData = loadSavedData();
const SESSION_KEY = "gram-session";
const USER_DATA_PREFIX = "gram-user-data:";

function getSessionUser() {
  try {
    return localStorage.getItem(SESSION_KEY)?.trim() || "";
  } catch (error) {
    console.warn("تعذر قراءة جلسة GRAM:", error);
    return "";
  }
}

function getUserDataKey(username) {
  return `${USER_DATA_PREFIX}${username.toLowerCase()}`;
}

function loadUserData(username) {
  try {
    return JSON.parse(localStorage.getItem(getUserDataKey(username))) || {};
  } catch (error) {
    console.warn("تعذر قراءة بيانات المستخدم:", error);
    return {};
  }
}

function restoreUserData(username) {
  const userData = loadUserData(username);
  document.querySelectorAll("form[data-form]").forEach((form) => {
    const values = userData[form.dataset.form];
    if (!values) return;
    Object.entries(values).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
  });
}

function loadSavedData() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || {};
  } catch (error) {
    console.warn("تعذر قراءة بيانات GRAM المحفوظة:", error);
    return {};
  }
}

function saveCurrentData() {
  const username = getSessionUser();
  if (!username) return;
  const data = {};
  document.querySelectorAll("form[data-form]").forEach((form) => {
    data[form.dataset.form] = Object.fromEntries(new FormData(form).entries());
  });
  try {
    localStorage.setItem(getUserDataKey(username), JSON.stringify(data));
  } catch (error) {
    console.error("تعذر حفظ بيانات GRAM:", error);
  }
}

function restoreSavedData() {
  document.querySelectorAll("form[data-form]").forEach((form) => {
    const values = savedData[form.dataset.form];
    if (!values) return;
    Object.entries(values).forEach(([name, value]) => {
      if (form.elements[name]) form.elements[name].value = value;
    });
  });
}

function updateAuthUI() {
  const username = getSessionUser();
  const loginForm = document.getElementById("login-form");
  const userSession = document.getElementById("user-session");
  const userName = document.getElementById("user-name");
  if (!loginForm || !userSession || !userName) return;

  if (username) {
    loginForm.hidden = true;
    userSession.hidden = false;
    userName.textContent = username;
  } else {
    loginForm.hidden = false;
    userSession.hidden = true;
    userName.textContent = "";
  }
}

const loginForm = document.getElementById("login-form");
if (loginForm) {
  loginForm.addEventListener("submit", (event) => {
    event.preventDefault();
    const username = new FormData(loginForm).get("username")?.trim();
    if (!username) return;
    try {
      localStorage.setItem(SESSION_KEY, username);
    } catch (error) {
      console.error("تعذر حفظ جلسة GRAM:", error);
      return;
    }
    updateAuthUI();
    restoreUserData(username);
  });
}

const logoutButton = document.getElementById("logout-button");
if (logoutButton) {
  logoutButton.addEventListener("click", () => {
    try {
      localStorage.removeItem(SESSION_KEY);
    } catch (error) {
      console.error("تعذر إنهاء جلسة GRAM:", error);
      return;
    }
    document.querySelectorAll("form[data-form]").forEach((form) => form.reset());
    resetResultCards();
    updateAuthUI();
  });
}

function formatNumber(value) {
  return Math.round(value).toLocaleString("ar");
}

let humanModelCounter = 0;

function legacyRealHumanModelMarkup() {
  const modelId = `gram-real-human-${humanModelCounter++}`;
  return `
    <div class="result-visual human-visual" aria-hidden="true">
      <span class="visual-caption">GRAM REAL HUMAN · FACELESS 3D</span>
      <span class="scan-line"></span>
      <svg viewBox="0 0 280 430">
        <defs>
          <linearGradient id="${modelId}-skin" x1=".12" y1=".03" x2=".9" y2=".98">
            <stop offset="0" stop-color="#f6d2b4"/>
            <stop offset=".22" stop-color="#dba17d"/>
            <stop offset=".48" stop-color="#bd7958"/>
            <stop offset=".72" stop-color="#82503d"/>
            <stop offset="1" stop-color="#4b2d25"/>
          </linearGradient>
          <linearGradient id="${modelId}-skin-light" x1=".1" y1=".05" x2=".9" y2=".95">
            <stop offset="0" stop-color="#ffe0c4"/>
            <stop offset=".35" stop-color="#d99a74"/>
            <stop offset=".75" stop-color="#9d6048"/>
            <stop offset="1" stop-color="#543128"/>
          </linearGradient>
          <radialGradient id="${modelId}-head" cx=".32" cy=".18" r=".88">
            <stop offset="0" stop-color="#ffe4c8"/>
            <stop offset=".32" stop-color="#d99a74"/>
            <stop offset=".7" stop-color="#995e48"/>
            <stop offset="1" stop-color="#56332a"/>
          </radialGradient>
          <linearGradient id="${modelId}-muscle" x1=".06" y1=".05" x2=".94" y2=".95">
            <stop offset="0" stop-color="#eab18b"/>
            <stop offset=".32" stop-color="#bd7958"/>
            <stop offset=".7" stop-color="#8a523e"/>
            <stop offset="1" stop-color="#4d2d26"/>
          </linearGradient>
          <linearGradient id="${modelId}-deep" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#c17b5b"/>
            <stop offset=".55" stop-color="#754638"/>
            <stop offset="1" stop-color="#39241f"/>
          </linearGradient>
          <radialGradient id="${modelId}-rim" cx=".5" cy=".25" r=".8">
            <stop offset="0" stop-color="#dfff38" stop-opacity=".28"/>
            <stop offset=".55" stop-color="#dfff38" stop-opacity=".08"/>
            <stop offset="1" stop-color="#dfff38" stop-opacity="0"/>
          </radialGradient>
          <filter id="${modelId}-shadow" x="-45%" y="-35%" width="190%" height="190%">
            <feDropShadow dx="0" dy="14" stdDeviation="12" flood-color="#000" flood-opacity=".62"/>
          </filter>
          <filter id="${modelId}-soft" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="8"/>
          </filter>
        </defs>

        <ellipse cx="140" cy="409" rx="83" ry="13" fill="#000" opacity=".72"/>
        <ellipse cx="140" cy="405" rx="62" ry="9" fill="#dfff38" opacity=".13"/>
        <ellipse cx="140" cy="208" rx="118" ry="168" fill="url(#${modelId}-rim)" opacity=".4"/>

        <g filter="url(#${modelId}-shadow)">
          <!-- realistic blank head and neck -->
          <path d="M119 93 Q121 109 116 124 L101 137 Q111 151 140 153 Q169 151 179 137 L164 124 Q159 109 161 93Z" fill="url(#${modelId}-deep)"/>
          <ellipse cx="140" cy="58" rx="34" ry="45" fill="url(#${modelId}-head)"/>
          <path d="M107 56 Q110 30 129 18 Q149 10 163 31 Q169 41 169 57 Q159 42 140 38 Q121 40 107 56Z" fill="#3a2925" opacity=".34"/>
          <path d="M110 54 Q103 66 108 80 Q111 91 119 87" fill="none" stroke="#6f4437" stroke-width="7" stroke-linecap="round"/>
          <path d="M170 54 Q177 66 172 80 Q169 91 161 87" fill="none" stroke="#5e392f" stroke-width="7" stroke-linecap="round"/>
          <path d="M121 100 Q140 108 159 100" fill="none" stroke="#754638" stroke-width="2" opacity=".45"/>

          <!-- natural shoulder slope and upper torso -->
          <path d="M102 130 Q77 129 60 143 Q48 153 43 170 Q48 177 59 179 L79 170 Q91 160 104 149Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M178 130 Q203 129 220 143 Q232 153 237 170 Q232 177 221 179 L201 170 Q189 160 176 149Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M102 130 Q119 121 140 124 Q161 121 178 130 Q192 145 189 172 L181 224 Q176 255 140 260 Q104 255 99 224 L91 172 Q88 145 102 130Z" fill="url(#${modelId}-muscle)"/>
          <path d="M105 136 Q121 143 140 139 Q159 143 175 136 Q163 157 140 166 Q117 157 105 136Z" fill="#f2bea0" opacity=".28"/>
          <path d="M140 138 L140 256" stroke="#623c31" stroke-width="2" opacity=".58"/>
          <path d="M104 154 Q119 165 140 158 Q161 165 176 154" fill="none" stroke="#754638" stroke-width="2.4" opacity=".62"/>
          <path d="M102 181 Q120 192 140 184 Q160 192 178 181" fill="none" stroke="#754638" stroke-width="2" opacity=".54"/>
          <path d="M102 207 Q119 216 140 209 Q161 216 178 207" fill="none" stroke="#754638" stroke-width="1.8" opacity=".48"/>
          <path d="M105 230 Q120 238 140 232 Q160 238 175 230" fill="none" stroke="#754638" stroke-width="1.6" opacity=".42"/>
          <path d="M96 151 Q82 169 94 209" fill="none" stroke="#4d3028" stroke-width="8" opacity=".34"/>
          <path d="M184 151 Q198 169 186 209" fill="none" stroke="#422923" stroke-width="8" opacity=".38"/>

          <!-- upper arms, elbows and forearms -->
          <path d="M60 172 Q45 171 39 184 Q32 199 35 219 L42 250 Q46 263 57 264 Q68 265 72 253 L77 217 Q81 192 75 180 Q71 173 60 172Z" fill="url(#${modelId}-skin)"/>
          <path d="M220 172 Q235 171 241 184 Q248 199 245 219 L238 250 Q234 263 223 264 Q212 265 208 253 L203 217 Q199 192 205 180 Q209 173 220 172Z" fill="url(#${modelId}-skin)"/>
          <path d="M42 249 Q37 264 41 281 L47 322 Q50 333 60 334 Q70 334 73 323 L70 287 Q69 267 72 252Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M238 249 Q243 264 239 281 L233 322 Q230 333 220 334 Q210 334 207 323 L210 287 Q211 267 208 252Z" fill="url(#${modelId}-skin-light)"/>
          <path d="M47 321 Q43 333 46 347 Q49 358 59 358 Q68 358 72 347 L73 327Z" fill="url(#${modelId}-deep)"/>
          <path d="M233 321 Q237 333 234 347 Q231 358 221 358 Q212 358 208 347 L207 327Z" fill="url(#${modelId}-deep)"/>
          <path d="M52 355 Q47 365 51 375 Q55 381 62 379 Q68 376 68 367 L69 357Z" fill="#a9664e"/>
          <path d="M228 355 Q233 365 229 375 Q225 381 218 379 Q212 376 212 367 L211 357Z" fill="#955743"/>
          <path d="M48 192 Q55 208 47 235" fill="none" stroke="#f4c5a5" stroke-width="3" opacity=".26"/>
          <path d="M232 192 Q225 208 233 235" fill="none" stroke="#4a2d26" stroke-width="3" opacity=".32"/>

          <!-- pelvis and legs -->
          <path d="M99 239 Q116 252 140 250 Q164 252 181 239 L186 285 Q171 299 140 301 Q109 299 94 285Z" fill="url(#${modelId}-deep)"/>
          <path d="M99 277 Q109 268 124 272 Q129 278 130 294 L125 351 Q121 367 108 369 Q96 367 92 355 L88 304 Q87 291 99 277Z" fill="url(#${modelId}-skin)"/>
          <path d="M181 277 Q171 268 156 272 Q151 278 150 294 L155 351 Q159 367 172 369 Q184 367 188 355 L192 304 Q193 291 181 277Z" fill="url(#${modelId}-skin)"/>
          <path d="M94 347 Q104 339 119 347 L117 370 Q113 383 103 385 Q93 384 89 374Z" fill="url(#${modelId}-muscle)"/>
          <path d="M186 347 Q176 339 161 347 L163 370 Q167 383 177 385 Q187 384 191 374Z" fill="url(#${modelId}-muscle)"/>
          <path d="M91 371 Q103 364 117 372 L117 394 Q111 402 98 402 Q88 401 83 394Z" fill="url(#${modelId}-deep)"/>
          <path d="M189 371 Q177 364 163 372 L163 394 Q169 402 182 402 Q192 401 197 394Z" fill="url(#${modelId}-deep)"/>
          <path d="M93 294 Q107 305 123 295" fill="none" stroke="#f1b89a" stroke-width="2" opacity=".36"/>
          <path d="M187 294 Q173 305 157 295" fill="none" stroke="#482b24" stroke-width="2" opacity=".42"/>
          <path d="M91 347 Q105 355 117 347" fill="none" stroke="#754638" stroke-width="2" opacity=".48"/>
          <path d="M189 347 Q175 355 163 347" fill="none" stroke="#754638" stroke-width="2" opacity=".48"/>
        </g>

        <g opacity=".55" fill="none" stroke="#dfff38" stroke-width=".8">
          <path d="M140 22 L140 393"/>
          <path d="M72 160 L208 160"/>
          <circle cx="140" cy="200" r="100"/>
        </g>
      </svg>
      <span class="visual-status"><i></i>مجسم إنسان حقيقي بلا وجه · عرض فوري</span>
    </div>`;
}

function professionalVisualMarkup() {
  const visualId = `gram-analysis-${humanModelCounter++}`;
  return `
    <div class="result-visual analysis-visual" aria-hidden="true">
      <span class="visual-caption">GRAM PERFORMANCE ANALYSIS</span>
      <span class="scan-line"></span>
      <svg viewBox="0 0 320 340">
        <defs>
          <radialGradient id="${visualId}-core" cx=".38" cy=".32" r=".72">
            <stop offset="0" stop-color="#f7ffc7"/>
            <stop offset=".28" stop-color="#dfff38"/>
            <stop offset=".68" stop-color="#819500"/>
            <stop offset="1" stop-color="#303600"/>
          </radialGradient>
          <linearGradient id="${visualId}-beam" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#dfff38" stop-opacity=".9"/>
            <stop offset="1" stop-color="#dfff38" stop-opacity="0"/>
          </linearGradient>
          <filter id="${visualId}-glow" x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="7" result="blur"/>
            <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
          </filter>
          <filter id="${visualId}-shadow" x="-40%" y="-40%" width="180%" height="180%">
            <feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#000" flood-opacity=".58"/>
          </filter>
        </defs>

        <g opacity=".35" fill="none" stroke="#dfff38" stroke-width=".8">
          <circle cx="160" cy="170" r="132"/>
          <circle cx="160" cy="170" r="104"/>
          <circle cx="160" cy="170" r="76"/>
          <path d="M160 18 L160 322 M8 170 L312 170"/>
          <path d="M64 74 L256 266 M256 74 L64 266"/>
        </g>

        <g filter="url(#${visualId}-shadow)">
          <circle cx="160" cy="170" r="67" fill="#191a16" stroke="#dfff38" stroke-width="1.5"/>
          <circle cx="160" cy="170" r="52" fill="url(#${visualId}-core)" opacity=".94"/>
          <circle cx="160" cy="170" r="36" fill="#20211d" stroke="#dfff38" stroke-width="1" opacity=".96"/>
          <circle cx="160" cy="170" r="17" fill="#dfff38" filter="url(#${visualId}-glow)"/>
          <path d="M160 137 L160 203 M127 170 L193 170" stroke="#f7ffc7" stroke-width="2" opacity=".72"/>
          <circle cx="160" cy="170" r="9" fill="#171713"/>
        </g>

        <g class="analysis-orbit orbit-one" fill="none" stroke="#dfff38">
          <circle cx="160" cy="170" r="89" stroke-width="1.4" stroke-dasharray="5 12"/>
          <circle cx="249" cy="170" r="5" fill="#dfff38" stroke="none"/>
        </g>
        <g class="analysis-orbit orbit-two" fill="none" stroke="#9db000">
          <circle cx="160" cy="170" r="111" stroke-width="1" stroke-dasharray="2 17"/>
          <circle cx="160" cy="59" r="4" fill="#dfff38" stroke="none"/>
        </g>

        <g class="analysis-bars" fill="#dfff38">
          <rect x="42" y="252" width="6" height="34" rx="3" opacity=".28"/>
          <rect x="55" y="238" width="6" height="48" rx="3" opacity=".42"/>
          <rect x="68" y="226" width="6" height="60" rx="3" opacity=".58"/>
          <rect x="81" y="210" width="6" height="76" rx="3" opacity=".74"/>
          <rect x="94" y="195" width="6" height="91" rx="3" opacity=".9"/>
          <rect x="107" y="230" width="6" height="56" rx="3" opacity=".55"/>
          <rect x="120" y="248" width="6" height="38" rx="3" opacity=".38"/>
        </g>

        <g class="analysis-points" fill="#dfff38">
          <circle cx="50" cy="84" r="3"/><circle cx="75" cy="51" r="2"/>
          <circle cx="269" cy="84" r="3"/><circle cx="247" cy="52" r="2"/>
          <circle cx="282" cy="238" r="3"/><circle cx="247" cy="289" r="2"/>
          <circle cx="38" cy="238" r="3"/><circle cx="73" cy="289" r="2"/>
        </g>

        <path d="M20 290 C76 250, 98 290, 146 242 S222 224, 300 176"
          fill="none" stroke="url(#${visualId}-beam)" stroke-width="2"/>
        <path d="M20 304 C78 278, 112 298, 148 268 S222 254, 300 220"
          fill="none" stroke="#dfff38" stroke-width=".8" opacity=".32"/>

        <g font-family="Arial, sans-serif" fill="#d2d2ca" font-size="8">
          <text x="23" y="34">LIVE METRIC</text>
          <text x="238" y="34">GRAM / 01</text>
          <text x="220" y="309">PRECISION CORE</text>
        </g>
      </svg>
      <span class="visual-status"><i></i>تحليل ذكي · جاهز للنتيجة</span>
    </div>`;
}

function renderResultCard(id, config) {
  const target = document.getElementById(id);
  if (!target) return;
  const metrics = (config.metrics || []).map((item) =>
    `<div><span>${item.label}</span><strong>${item.value}</strong></div>`
  ).join("");
  target.innerHTML = `
    <div class="result-layout">
      ${professionalVisualMarkup()}
      <div class="result-details">
        <span class="result-label">${config.label}</span>
        <strong class="result-value">${config.value}</strong>
        <p class="result-summary">${config.summary}</p>
        ${metrics ? `<div class="result-metrics">${metrics}</div>` : ""}
        ${config.extra || ""}
      </div>
    </div>`;
}

function resetResultCards() {
  renderResultCard("daily-result", {
    label: "النتيجة اليومية",
    value: "جاهز للحساب",
    summary: "أدخل بياناتك للحصول على تقدير السعرات والبروتين.",
    metrics: [{ label: "الطريقة", value: "Mifflin" }, { label: "الهدف", value: "محدد" }]
  });
  renderResultCard("macros-result", {
    label: "توزيع الماكروز",
    value: "جاهز للتوزيع",
    summary: "أدخل السعرات اليومية لعرض نسب البروتين والكارب والدهون.",
    metrics: [{ label: "البروتين", value: "—" }, { label: "الكارب", value: "—" }, { label: "الدهون", value: "—" }]
  });
  renderResultCard("rm-result", {
    label: "تقدير القوة",
    value: "جاهز للرفع",
    summary: "أدخل الوزن والتكرارات للحصول على تقدير الـ1RM.",
    metrics: [{ label: "المعادلات", value: "3" }, { label: "النسب", value: "4" }]
  });
  renderResultCard("water-result", {
    label: "الهدف المائي",
    value: "جاهز للحساب",
    summary: "أدخل وزنك ونشاطك للحصول على هدف الماء اليومي.",
    metrics: [{ label: "الوزن", value: "كجم" }, { label: "النشاط", value: "يومي" }]
  });
}

function activateTool(toolId) {
  const tab = document.querySelector(`.tab[data-tool="${toolId}"]`);
  const panel = document.getElementById(toolId);
  if (!tab || !panel) return;

  document.querySelectorAll(".tab").forEach((item) => {
    item.classList.toggle("active", item === tab);
    item.setAttribute("aria-selected", String(item === tab));
  });
  document.querySelectorAll(".tool-panel").forEach((item) => {
    const active = item === panel;
    item.classList.toggle("active", active);
    item.hidden = !active;
  });
}

document.querySelectorAll(".tab").forEach((tab) => {
  tab.addEventListener("click", () => activateTool(tab.dataset.tool));
});

document.querySelectorAll("form[data-form]").forEach((form) => {
  form.addEventListener("input", saveCurrentData);
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(form).entries());
    const calculators = {
      daily: calculateDaily,
      macros: calculateMacros,
      rm: calculateRm,
      water: calculateWater
    };
    calculators[form.dataset.form]?.(values);
    saveCurrentData();
  });
});

function calculateDaily(values) {
  const weight = Number(values.weight);
  const height = Number(values.height);
  const age = Number(values.age);
  const bodyFat = Number(values.bodyFat);
  const mifflinBmr = 10 * weight + 6.25 * height - 5 * age + (values.gender === "male" ? 5 : -161);
  const katchBmr = bodyFat > 0
    ? 370 + 21.6 * weight * (1 - bodyFat / 100)
    : null;
  const bmr = katchBmr || mifflinBmr;
  const maintenance = bmr * Number(values.activity);
  const goalMultiplier = values.goal === "cut" ? 0.85 : values.goal === "bulk" ? 1.10 : 1;
  const calories = maintenance * goalMultiplier;
  const protein = weight * (values.goal === "cut" ? 2 : values.goal === "bulk" ? 1.8 : 1.6);
  const goalText = values.goal === "cut" ? "تنشيف" : values.goal === "bulk" ? "تضخيم" : "ثبات";
  const methodText = katchBmr ? "Katch-McArdle" : "Mifflin-St Jeor";
  renderResultCard("daily-result", {
    label: `نتيجة هدف ${goalText}`,
    value: `${formatNumber(calories)} سعرة`,
    summary: `تم الحساب باستخدام ${methodText}. راقب التقدم وعدّل تدريجياً.`,
    metrics: [
      { label: "البروتين", value: `${formatNumber(protein)} جم` },
      { label: "الطريقة", value: methodText },
      { label: "المعدل", value: `${Number(values.activity)}×` }
    ]
  });
}

function calculateMacros(values) {
  const calories = Number(values.calories);
  const proteinRatio = Number(values.proteinRatio) / 100;
  const fatRatio = Number(values.fatRatio) / 100;
  const carbsRatio = Math.max(0, 1 - proteinRatio - fatRatio);
  const protein = calories * proteinRatio / 4;
  const carbs = calories * carbsRatio / 4;
  const fat = calories * fatRatio / 9;
  renderResultCard("macros-result", {
    label: `توزيع ${formatNumber(calories)} سعرة`,
    value: `${formatNumber(protein)} جم بروتين`,
    summary: "توزيع يومي متوازن بحسب النسب المختارة.",
    metrics: [
      { label: "الكاربوهيدرات", value: `${formatNumber(carbs)} جم` },
      { label: "الدهون", value: `${formatNumber(fat)} جم` },
      { label: "إجمالي النسب", value: "100%" }
    ],
    extra: `<div class="macro-bars">
      <div><i class="protein" style="width:${proteinRatio * 100}%"></i><span>بروتين ${Math.round(proteinRatio * 100)}%</span></div>
      <div><i class="carbs" style="width:${carbsRatio * 100}%"></i><span>كاربوهيدرات ${Math.round(carbsRatio * 100)}%</span></div>
      <div><i class="fat" style="width:${fatRatio * 100}%"></i><span>دهون ${Math.round(fatRatio * 100)}%</span></div>
    </div>`
  });
}

function calculateRm(values) {
  const weight = Number(values.lifted);
  const reps = Number(values.reps);
  const epley = weight * (1 + reps / 30);
  const brzycki = weight * (36 / (37 - reps));
  const lombardi = weight * Math.pow(reps, 0.10);
  const oneRm = reps === 1 ? weight : (epley + brzycki + lombardi) / 3;
  const rows = [90, 85, 80, 75].map((percent) =>
    `<tr><td>${percent}%</td><td>${(oneRm * percent / 100).toFixed(1)} كجم</td></tr>`
  ).join("");
  renderResultCard("rm-result", {
    label: "متوسط ثلاث معادلات معتمدة",
    value: `${oneRm.toFixed(1)} كجم`,
    summary: "تقدير أقصى وزن لمرة واحدة مع أوزان تدريبية مقترحة.",
    metrics: [
      { label: "الوزن المرفوع", value: `${weight} كجم` },
      { label: "التكرارات", value: `${reps}` },
      { label: "المعادلات", value: "3" }
    ],
    extra: `<table class="rm-table"><tbody>${rows}</tbody></table>`
  });
}

function calculateWater(values) {
  const liters = (Number(values.weight) * 35 + Number(values.activity)) / 1000;
  renderResultCard("water-result", {
    label: "الهدف اليومي التقريبي",
    value: `${liters.toFixed(1)} لتر`,
    summary: "زد الكمية في الطقس الحار أو عند التعرق الشديد.",
    metrics: [
      { label: "الوزن", value: `${values.weight} كجم` },
      { label: "النشاط", value: `${Number(values.activity) / 1000} لتر` },
      { label: "القاعدة", value: "35 مل/كجم" }
    ]
  });
}

const clearButton = document.getElementById("clear-data");
if (clearButton) {
  clearButton.addEventListener("click", () => {
    try {
      const username = getSessionUser();
      localStorage.removeItem(username ? getUserDataKey(username) : STORAGE_KEY);
    } catch (error) {
      console.error("تعذر مسح بيانات GRAM:", error);
    }
    document.querySelectorAll("form[data-form]").forEach((form) => form.reset());
    resetResultCards();
  });
}

const timerDuration = document.getElementById("timer-duration");
const timerDisplay = document.getElementById("timer-display");
const timerStatus = document.getElementById("timer-status");
let remainingSeconds = 60;
let timerInterval = null;
let timerDeadline = 0;

function updateTimerDisplay() {
  if (!timerDisplay) return;
  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;
  timerDisplay.textContent =
    `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

function stopTimer() {
  clearInterval(timerInterval);
  timerInterval = null;
}

function resetTimer() {
  stopTimer();
  const minutes = Number(timerDuration?.value);
  const safeMinutes = Number.isFinite(minutes) && minutes >= 1 && minutes <= 1000000
    ? Math.floor(minutes)
    : 1;
  if (timerDuration) timerDuration.value = String(safeMinutes);
  remainingSeconds = safeMinutes * 60;
  updateTimerDisplay();
  if (timerStatus) timerStatus.textContent = "جاهز للبدء";
}

let timerAudioContext = null;

function ensureTimerAudioContext() {
  try {
    if (!timerAudioContext) {
      timerAudioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (timerAudioContext.state === "suspended") timerAudioContext.resume();
    return timerAudioContext;
  } catch (error) {
    console.warn("تعذر تشغيل تنبيه المؤقت:", error);
    return null;
  }
}

function playBeep() {
  const context = ensureTimerAudioContext();
  if (!context) return;
  const now = context.currentTime;
  [880, 1108, 1320].forEach((frequency, index) => {
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const start = now + index * .18;
    oscillator.frequency.value = frequency;
    gain.gain.setValueAtTime(.14, start);
    gain.gain.exponentialRampToValueAtTime(.001, start + .34);
    oscillator.connect(gain);
    gain.connect(context.destination);
    oscillator.start(start);
    oscillator.stop(start + .35);
  });
  if (navigator.vibrate) navigator.vibrate([120, 70, 120]);
}

document.getElementById("timer-start")?.addEventListener("click", () => {
  if (timerInterval) return;
  if (remainingSeconds <= 0) resetTimer();
  ensureTimerAudioContext();
  if (timerStatus) timerStatus.textContent = "الراحة جارية...";
  timerDeadline = performance.now() + remainingSeconds * 1000;
  timerInterval = setInterval(() => {
    remainingSeconds = Math.max(0, Math.ceil((timerDeadline - performance.now()) / 1000));
    updateTimerDisplay();
    if (remainingSeconds <= 0) {
      stopTimer();
      if (timerStatus) timerStatus.textContent = "انتهت الراحة!";
      playBeep();
    }
  }, 250);
});

document.getElementById("timer-stop")?.addEventListener("click", () => {
  stopTimer();
  if (timerStatus) timerStatus.textContent = "تم الإيقاف";
});
document.getElementById("timer-reset")?.addEventListener("click", resetTimer);
timerDuration?.addEventListener("input", () => {
  const minutes = Number(timerDuration.value);
  if (timerDuration.value !== "" && Number.isFinite(minutes) && minutes >= 1 && minutes <= 1000000) {
    resetTimer();
  } else if (timerDuration.value === "" && timerStatus) {
    timerStatus.textContent = "أدخل مدة من 1 إلى 1000000 دقيقة";
  }
});
timerDuration?.addEventListener("change", resetTimer);

const installButton = document.getElementById("install-app");
const installStatus = document.getElementById("install-status");
let installPrompt = null;

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
});

window.addEventListener("appinstalled", () => {
  installPrompt = null;
  if (installStatus) installStatus.textContent = "تمت إضافة المؤقت للشاشة الرئيسية.";
});

if (installButton) {
  const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
  const isAndroid = /Android/.test(navigator.userAgent);
  if (isIOS && installStatus) {
    installStatus.textContent = "على Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
  }
  installButton.addEventListener("click", async (event) => {
    if (installPrompt) {
      event.preventDefault();
      installPrompt.prompt();
      const choice = await installPrompt.userChoice;
      installPrompt = null;
      if (installStatus) {
        installStatus.textContent = choice.outcome === "accepted"
          ? "تمت إضافة المؤقت للشاشة الرئيسية."
          : "يمكنك المحاولة من قائمة المتصفح.";
      }
      return;
    }

    if (isIOS) {
      event.preventDefault();
      if (navigator.share) {
        try {
          await navigator.share({
            title: "GRAM Timer",
            text: "أضف مؤقت الراحة إلى الشاشة الرئيسية.",
            url: installButton.href
          });
        } catch (error) {
          if (error.name !== "AbortError" && installStatus) {
            installStatus.textContent = "من Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
          }
        }
      } else if (installStatus) {
        installStatus.textContent = "من Safari: اضغط مشاركة ثم «إضافة إلى الشاشة الرئيسية».";
      }
      return;
    }

    if (isAndroid) {
      event.preventDefault();
      if (installStatus) {
        installStatus.textContent = "من قائمة المتصفح (⋮) اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».";
      }
      return;
    }

    if (installStatus) installStatus.textContent = "من قائمة المتصفح اختر «تثبيت التطبيق».";
  });
}

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js").catch((error) => {
      console.error("تعذر تسجيل خدمة التطبيق:", error);
    });
  });
}

const sessionUser = getSessionUser();
updateAuthUI();
if (sessionUser) {
  restoreUserData(sessionUser);
} else {
  restoreSavedData();
}
resetTimer();
resetResultCards();

if (window.location.hash && document.getElementById(window.location.hash.slice(1))) {
  activateTool(window.location.hash.slice(1));
}
>>>>>>> 4c47b6dbd3be089b400aabc432c35125cd306faf
