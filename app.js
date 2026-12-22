document.addEventListener("DOMContentLoaded", () => {
  // Жыл автоматты түрде жаңарады
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();

  // Мобильді мәзір
  const menuToggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (menuToggle && nav) {
    menuToggle.addEventListener("click", () => {
      const opened = nav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(opened));
      menuToggle.textContent = opened ? "✕" : "☰";
    });
  }

  // Кеңестер тізімі және сүзгі
  const tips = [
    { icon: "💧", category: "tips", label: "КҮНДЕЛІКТІ ӘДЕТ", title: "Суды үнемде", text: "Тісті тазалағанда немесе сабынданғанда кранды жауып қой. Суды босқа ағызба." },
    { icon: "🍾", category: "sorting", label: "ҚАЛДЫҚТЫ СҰРЫПТАУ", title: "Пластикті бөлек жина", text: "Пластик бөтелкелерді босатып, мүмкін болса шайып, арнайы контейнерге сал." },
    { icon: "🔌", category: "tips", label: "ЭНЕРГИЯ", title: "Жарықты сөндір", text: "Бөлмеден шыққанда жарықты өшіріп, күндіз табиғи жарықты пайдалан." },
    { icon: "♻️ ", category: "sorting", label: "ҚАЙТА ӨҢДЕУ", title: "Қағазды жина", text: "Қағаз бен картонды басқа қалдықтардан бөліп, қайта өңдеуге өткіз." },
    { icon: "📦", category: "tips", label: "САНАЛЫ ТҰТЫНУ", title: "Көп рет қолдан", text: "Дүкенге барғанда өзіңмен бірге мата сөмке алып жүр." },
    { icon: "🗑️", category: "sorting", label: "ҚАУІПТІ ҚАЛДЫҚ", title: "Батарейканы бөлек тапсыр", text: "Пайдаланылған батарейкаларды арнайы қабылдау орнына өткіз." }
  ];
  const tipsContainer = document.querySelector("#tips-container");
  function renderTips(filter = "all") {
    if (!tipsContainer) return;
    const visible = tips.filter(item => filter === "all" || item.category === filter);
    tipsContainer.innerHTML = visible.map(item => `
      <article class="eco-card">
        <div class="eco-icon">${item.icon}</div>
        <span class="eco-category">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>`).join("");
  }
  renderTips();
  document.querySelectorAll("#filter-buttons [data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("#filter-buttons [data-filter]").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      renderTips(button.dataset.filter);
    });
  });

  // Экологиялық жобалар және сүзгі
  const projects = [
    { icon: "", category: "cleanup", label: "ҚОРШАҒАН ОРТА", title: "Таза қала", text: "Аула, саябақ және қоғамдық орындарды таза ұстауға бағытталған бастама." },
    { icon: "", category: "recycling", label: "ҚАЙТА ӨҢДЕУ", title: "Қалдыққа екінші өмір", text: "Пластик, қағаз және әйнекті бөлек жинау мәдениетін дамыту." },
    { icon: "", category: "cleanup", label: "КӨГАЛДАНДЫРУ", title: "Жасыл аула", text: "Ағаштар мен гүлдер отырғызып, айналаны көгалдандыру." },
    { icon: "", category: "recycling", label: "САНАЛЫ ТҰТЫНУ", title: "Эко-жинақ", text: "Қайта пайдалануға болатын заттарды жинау және қолдануды насихаттау." },
    { icon: "", category: "cleanup", label: "ТАБИҒАТТЫ ҚОРҒАУ", title: "Таза жағалау", text: "Су айдындарының маңын таза ұстау туралы ақпарат тарату." },
    { icon: "", category: "recycling", label: "ЭКО БІЛІМ", title: "Эко сабақ", text: "Оқушыларға қалдықтарды сұрыптау және ресурстарды үнемдеу туралы түсіндіру." }
  ];
  const projectsContainer = document.querySelector("#projects-container");
  function renderProjects(filter = "all") {
    if (!projectsContainer) return;
    const visible = projects.filter(item => filter === "all" || item.category === filter);
    projectsContainer.innerHTML = visible.map(item => `
      <article class="eco-card">
        <div class="eco-icon">${item.icon}</div>
        <span class="eco-category">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>`).join("");
  }
  renderProjects();
  document.querySelectorAll("#project-filter-buttons [data-filter]").forEach(button => {
    button.addEventListener("click", () => {
      document.querySelectorAll("#project-filter-buttons [data-filter]").forEach(b => b.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });

  // Экологиялық тест
  const testForm = document.querySelector("#test-form");
  if (testForm) {
    testForm.addEventListener("submit", event => {
      event.preventDefault();
      const ids = ["q1", "q2", "q3"];
      if (ids.some(id => document.querySelector(`#${id}`).value === "0")) {
        document.querySelector("#test-result").textContent = "Барлық сұраққа жауап беріңіз.";
        return;
      }
      const score = ids.reduce((sum, id) => sum + Number(document.querySelector(`#${id}`).value), 0);
      const message = score === 6 ? "Керемет! Сен экологияны жақсы білесің! 🌿" :
        score >= 4 ? "Жақсы нәтиже! Біліміңді әрі қарай дамыт. 🌱" :
        "Жақсы бастама! Эко кеңестерді оқып, біліміңді толықтыр.";
      document.querySelector("#test-result").textContent = `Нәтиже: ${score}/6 балл. ${message}`;
      localStorage.setItem("ecoTestResult", String(score));
    });
  }

  // Эко калькулятор
  const calcButton = document.querySelector("#calc-btn");
  if (calcButton) {
    calcButton.addEventListener("click", () => {
      const plasticInput = document.querySelector("#plastic-count");
      const paperInput = document.querySelector("#paper-kg");
      const plastic = Number(plasticInput.value);
      const paper = Number(paperInput.value);
      const resultBox = document.querySelector("#calc-result");
      if (plasticInput.value === "" || paperInput.value === "" || plastic < 0 || paper < 0 || !Number.isFinite(plastic + paper)) {
        resultBox.textContent = "Нөлден кем емес дұрыс мән енгізіңіз.";
        return;
      }
      const score = plastic * 0.1 + paper * 0.5;
      resultBox.textContent = `Шартты эко ұпайыңыз: ${score.toFixed(1)} ұпай. Жақсы әдеттерді жалғастырыңыз!`;
      localStorage.setItem("ecoCalculatorResult", score.toFixed(1));
      const summary = document.querySelector("#saved-summary");
      if (summary) summary.textContent = `${score.toFixed(1)} ұпай`;
    });
  }

  // Форма өрістерін тексеру
  const joinForm = document.querySelector("#join-form");
  if (joinForm) {
    joinForm.addEventListener("submit", event => {
      event.preventDefault();
      const name = document.querySelector("#user-name").value.trim();
      const email = document.querySelector("#user-email").value.trim();
      const note = document.querySelector("#user-note").value.trim();
      const nameError = document.querySelector("#name-error");
      const emailError = document.querySelector("#email-error");
      const noteError = document.querySelector("#note-error");
      nameError.textContent = emailError.textContent = noteError.textContent = "";
      let valid = true;
      if (name.length < 2) { nameError.textContent = "Атыңызды енгізіңіз (кемінде 2 таңба)."; valid = false; }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { emailError.textContent = "Email мекенжайын дұрыс жазыңыз."; valid = false; }
      if (note.length < 5) { noteError.textContent = "Ұсынысыңызды кемінде 5 таңбамен жазыңыз."; valid = false; }
      const status = document.querySelector("#form-status");
      if (valid) {
        status.textContent = "Рақмет! Форма сәтті тексерілді. 🌿";
        joinForm.reset();
      } else {
        status.textContent = "Қате өрістерді түзетіп, қайта жіберіңіз.";
      }
    });
  }
});
