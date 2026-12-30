requireRole('student');
applyTheme();

let activeView = 'dashboard';
let fcIndex = 0;
let fcFlipped = false;

const STUDENT_TABS = [
  { id: 'dashboard', label: 'Dashboard', icon: 'layout-dashboard' },
  { id: 'notes', label: 'Books & Notes', icon: 'book-open' },
  { id: 'slides', label: 'Slides', icon: 'presentation' },
  { id: 'papers', label: 'Past Papers', icon: 'file-text' },
  { id: 'videos', label: 'Videos', icon: 'play-circle' },
  { id: 'quizzes', label: 'Quizzes', icon: 'brain-circuit' },
  { id: 'flashcards', label: 'Flashcards', icon: 'layers' }
];

function renderStudentNav() {
  document.getElementById('student-nav').innerHTML = STUDENT_TABS.map(t => `
    <button onclick="activeView='${t.id}'; renderStudent();" class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
      activeView === t.id ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
    }">
      <i data-lucide="${t.icon}" class="w-4 h-4"></i> ${t.label}
    </button>
  `).join('');
}

function renderStudent() {
  renderStudentNav();
  const db = getDB();
  const main = document.getElementById('student-main');

  if (activeView === 'dashboard') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <div class="p-6 rounded-2xl bg-gradient-to-br from-slate-900 to-emerald-950 text-white">
          <h1 class="text-2xl font-extrabold">Welcome to ChemBio Studio!</h1>
          <p class="text-sm text-slate-300 mt-1">Teacher-er upload kora shob Notes, Slides, Videos, Past Papers o Quizzes ekhane pabe.</p>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><p class="text-xs text-slate-500">Notes</p><p class="text-2xl font-bold mt-1">${db.notes.length}</p></div>
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><p class="text-xs text-slate-500">Slides</p><p class="text-2xl font-bold mt-1">${db.slides.length}</p></div>
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><p class="text-xs text-slate-500">Past Papers</p><p class="text-2xl font-bold mt-1">${db.papers.length}</p></div>
          <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800"><p class="text-xs text-slate-500">Video Lessons</p><p class="text-2xl font-bold mt-1">${db.videos.length}</p></div>
        </div>
      </div>`;
  } else if (activeView === 'notes') {
    main.innerHTML = `
      <div class="space-y-4 animate-view">
        <h2 class="text-xl font-bold">Books & Revision Notes</h2>
        <div class="grid md:grid-cols-2 gap-4">
          ${db.notes.map(n => `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div class="flex items-center justify-between">${subjBadge(n.subject)}<span class="text-xs text-slate-400">${n.paper}</span></div>
              <h3 class="font-bold text-base">${n.title}</h3>
              <p class="text-xs text-slate-500">${n.summary}</p>
              <p class="text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-100 dark:border-slate-800">${n.content}</p>
              <button onclick="downloadTextFile('${n.title.replace(/[^a-z0-9]/gi, '_')}.txt', 'Topic: ${n.topic}\\n\\n${n.summary}\\n\\n${n.content}')" class="mt-2 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Download Note
              </button>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (activeView === 'slides') {
    main.innerHTML = `
      <div class="space-y-4 animate-view">
        <h2 class="text-xl font-bold">Lecture Slides</h2>
        <div class="space-y-3">
          ${db.slides.map(s => `
            <div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
              <div>
                <div class="flex items-center gap-2 mb-1">${subjBadge(s.subject)}<span class="text-xs text-slate-400">${s.topic} • ${s.date}</span></div>
                <p class="font-bold text-sm">${s.title}</p>
              </div>
              <a href="${s.url}" target="_blank" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700 shrink-0">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Open / Download
              </a>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (activeView === 'papers') {
    main.innerHTML = `
      <div class="space-y-4 animate-view">
        <h2 class="text-xl font-bold">Topic-wise Past Papers</h2>
        <div class="space-y-3">
          ${db.papers.map(p => `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div class="flex items-center gap-2">${subjBadge(p.subject)}<span class="text-xs text-slate-400">${p.year} • Paper ${p.paper} • ${p.marks} marks</span></div>
              <h3 class="font-bold text-base">${p.topic}</h3>
              <p class="text-sm text-slate-700 dark:text-slate-300">${p.question}</p>
              <details class="pt-2">
                <summary class="text-xs font-semibold text-indigo-600 cursor-pointer">Reveal Mark Scheme</summary>
                <p class="text-xs text-emerald-700 dark:text-emerald-300 mt-1 p-3 rounded-xl bg-emerald-50 dark:bg-emerald-500/10">${p.markScheme}</p>
              </details>
              <button onclick="downloadTextFile('${p.year}_${p.paper}_${p.topic.replace(/[^a-z0-9]/gi, '_')}.txt', 'Question: ${p.question}\\n\\nMark Scheme: ${p.markScheme}')" class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-xs font-semibold">
                <i data-lucide="download" class="w-3.5 h-3.5"></i> Download Paper
              </button>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (activeView === 'videos') {
    main.innerHTML = `
      <div class="space-y-4 animate-view">
        <h2 class="text-xl font-bold">Video Lessons</h2>
        <div class="grid md:grid-cols-2 gap-4">
          ${db.videos.map(v => `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-2">
              <div class="flex items-center justify-between">${subjBadge(v.subject)}<span class="text-xs text-slate-400">${v.duration}</span></div>
              <h3 class="font-bold text-base">${v.title}</h3>
              <p class="text-xs text-slate-500">${v.summary || v.topic}</p>
              <a href="${v.url}" target="_blank" class="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-700">
                <i data-lucide="play" class="w-3.5 h-3.5"></i> Watch Video
              </a>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (activeView === 'quizzes') {
    main.innerHTML = `
      <div class="space-y-4 animate-view">
        <h2 class="text-xl font-bold">Interactive Quizzes</h2>
        <div class="space-y-4">
          ${db.quizzes.map((q, qi) => `
            <div class="p-5 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 space-y-3">
              <div class="flex items-center gap-2">${subjBadge(q.subject)}<span class="text-xs text-slate-400">${q.topic}</span></div>
              <p class="font-bold text-sm">${qi + 1}. ${q.question}</p>
              <div class="grid sm:grid-cols-2 gap-2">
                ${q.options.map((opt, idx) => `
                  <button onclick="checkAns(this, ${idx === q.answer}, '${q.explanation.replace(/'/g, "\\'")}')" class="text-left px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-medium hover:border-indigo-400">${opt}</button>
                `).join('')}
              </div>
              <p class="ans-feedback text-xs hidden"></p>
            </div>`).join('')}
        </div>
      </div>`;
  } else if (activeView === 'flashcards') {
    const c = db.flashcards[fcIndex % db.flashcards.length];
    main.innerHTML = `
      <div class="max-w-lg mx-auto space-y-5 animate-view">
        <h2 class="text-xl font-bold text-center">Revision Flashcards</h2>
        <div class="perspective-1000 h-64 cursor-pointer" onclick="fcFlipped=!fcFlipped; renderStudent();">
          <div class="relative w-full h-full transition-transform duration-500 transform-style-3d ${fcFlipped ? 'rotate-y-180' : ''}">
            <div class="absolute inset-0 backface-hidden rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg p-6 flex flex-col justify-between">
              <div class="flex justify-between">${subjBadge(c.subject)}<span class="text-xs text-slate-400">${c.tag}</span></div>
              <p class="text-lg font-bold text-center">${c.front}</p>
              <p class="text-xs text-center text-slate-400">Tap to flip</p>
            </div>
            <div class="absolute inset-0 backface-hidden rotate-y-180 rounded-3xl bg-slate-900 text-white shadow-lg p-6 flex flex-col justify-center items-center">
              <p class="text-base text-center">${c.back}</p>
            </div>
          </div>
        </div>
        <div class="flex justify-center">
          <button onclick="fcFlipped=false; fcIndex++; renderStudent();" class="px-5 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-sm font-semibold">Next Card →</button>
        </div>
      </div>`;
  }

  lucide.createIcons();
}

function checkAns(btn, isCorrect, explanation) {
  const card = btn.closest('div.p-5');
  const fb = card.querySelector('.ans-feedback');
  fb.classList.remove('hidden');
  if (isCorrect) {
    btn.classList.add('bg-emerald-100', 'border-emerald-500', 'text-emerald-900');
    fb.className = 'ans-feedback text-xs font-semibold text-emerald-600';
    fb.textContent = 'Correct! ' + explanation;
  } else {
    btn.classList.add('bg-rose-100', 'border-rose-500', 'text-rose-900');
    fb.className = 'ans-feedback text-xs font-semibold text-rose-600';
    fb.textContent = 'Not quite. ' + explanation;
  }
}

renderStudent();
