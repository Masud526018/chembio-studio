requireRole('teacher');
applyTheme();

let activeTab = 'overview';

const TABS = [
  { id: 'overview', label: 'Overview', icon: 'layout-dashboard' },
  { id: 'videos', label: 'Videos', icon: 'play-circle' },
  { id: 'slides', label: 'Slides', icon: 'presentation' },
  { id: 'papers', label: 'Past Papers', icon: 'file-text' },
  { id: 'notes', label: 'Books & Notes', icon: 'book-open' },
  { id: 'quizzes', label: 'Quizzes', icon: 'brain-circuit' }
];

function renderNav() {
  document.getElementById('teacher-nav').innerHTML = TABS.map(t => `
    <button onclick="activeTab='${t.id}'; renderTeacher();" class="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold whitespace-nowrap transition-colors ${
      activeTab === t.id ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800'
    }">
      <i data-lucide="${t.icon}" class="w-4 h-4"></i> ${t.label}
    </button>
  `).join('');
}

function renderTeacher() {
  renderNav();
  const db = getDB();
  const main = document.getElementById('teacher-main');

  if (activeTab === 'overview') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <div>
          <h1 class="text-2xl font-extrabold">Teacher Control Center</h1>
          <p class="text-sm text-slate-500">Ekhane ja add ba delete korbe, sheta Student Dashboard-e sathe sathe sync hoye jabe.</p>
        </div>
        <div class="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          ${statCard('Videos', db.videos.length, 'play-circle', 'indigo')}
          ${statCard('Slides', db.slides.length, 'presentation', 'amber')}
          ${statCard('Past Papers', db.papers.length, 'file-text', 'emerald')}
          ${statCard('Notes', db.notes.length, 'book-open', 'sky')}
          ${statCard('Quizzes', db.quizzes.length, 'brain-circuit', 'rose')}
        </div>
      </div>`;
  } else if (activeTab === 'videos') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <h2 class="text-xl font-bold">Manage Video Lessons</h2>
        <form onsubmit="addVideo(event)" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
          <input name="title" required placeholder="Video Title" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="topic" required placeholder="Topic (e.g. Bonding)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="subject" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="bio">Biology</option><option value="chem">Chemistry</option>
          </select>
          <input name="duration" required placeholder="Duration (e.g. 12:30)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="url" required placeholder="YouTube / Video Link" class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <textarea name="summary" placeholder="Short summary..." class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"></textarea>
          <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">+ Upload Video</button>
        </form>
        <div class="space-y-2">${db.videos.map(v => itemRow(v.title, `${v.topic} • ${v.duration}`, v.subject, () => `deleteItem('videos','${v.id}')`)).join('')}</div>
      </div>`;
  } else if (activeTab === 'slides') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <h2 class="text-xl font-bold">Manage Presentation Slides</h2>
        <form onsubmit="addSlide(event)" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
          <input name="title" required placeholder="Slide Deck Title" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="topic" required placeholder="Topic" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="subject" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="bio">Biology</option><option value="chem">Chemistry</option>
          </select>
          <input name="url" required placeholder="Google Slides / PDF Link" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">+ Upload Slide</button>
        </form>
        <div class="space-y-2">${db.slides.map(s => itemRow(s.title, `${s.topic} • ${s.date}`, s.subject, () => `deleteItem('slides','${s.id}')`)).join('')}</div>
      </div>`;
  } else if (activeTab === 'papers') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <h2 class="text-xl font-bold">Manage Past Papers</h2>
        <form onsubmit="addPaper(event)" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
          <input name="topic" required placeholder="Topic" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="subject" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="bio">Biology</option><option value="chem">Chemistry</option>
          </select>
          <input name="year" required placeholder="Year (e.g. 2025)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="paper" required placeholder="Paper (e.g. 1H)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="marks" type="number" required placeholder="Marks (e.g. 4)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="fileUrl" placeholder="PDF Link (optional)" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <textarea name="question" required placeholder="Exam Question..." class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"></textarea>
          <textarea name="markScheme" required placeholder="Mark Scheme Answer..." class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"></textarea>
          <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">+ Add Past Paper</button>
        </form>
        <div class="space-y-2">${db.papers.map(p => itemRow(p.topic, `${p.year} • Paper ${p.paper} • ${p.marks} marks`, p.subject, () => `deleteItem('papers','${p.id}')`)).join('')}</div>
      </div>`;
  } else if (activeTab === 'notes') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <h2 class="text-xl font-bold">Manage Books & Notes</h2>
        <form onsubmit="addNote(event)" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
          <input name="title" required placeholder="Chapter Title" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="topic" required placeholder="Topic Name" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="subject" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="bio">Biology</option><option value="chem">Chemistry</option>
          </select>
          <select name="paper" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="Paper 1">Paper 1</option><option value="Paper 2">Paper 2</option>
          </select>
          <input name="summary" required placeholder="Short Summary" class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <textarea name="content" required placeholder="Full note details..." rows="3" class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm"></textarea>
          <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">+ Add Note</button>
        </form>
        <div class="space-y-2">${db.notes.map(n => itemRow(n.title, `${n.paper} • ${n.topic}`, n.subject, () => `deleteItem('notes','${n.id}')`)).join('')}</div>
      </div>`;
  } else if (activeTab === 'quizzes') {
    main.innerHTML = `
      <div class="space-y-6 animate-view">
        <h2 class="text-xl font-bold">Manage Quiz Questions</h2>
        <form onsubmit="addQuiz(event)" class="p-5 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 grid sm:grid-cols-2 gap-3">
          <input name="topic" required placeholder="Topic" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="subject" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="bio">Biology</option><option value="chem">Chemistry</option>
          </select>
          <input name="question" required placeholder="Question text" class="sm:col-span-2 px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="opt0" required placeholder="Option A" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="opt1" required placeholder="Option B" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="opt2" required placeholder="Option C" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <input name="opt3" required placeholder="Option D" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <select name="answer" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm">
            <option value="0">Correct: Option A</option>
            <option value="1">Correct: Option B</option>
            <option value="2">Correct: Option C</option>
            <option value="3">Correct: Option D</option>
          </select>
          <input name="explanation" required placeholder="Short explanation" class="px-3 py-2 rounded-xl bg-slate-50 dark:bg-slate-800 border text-sm" />
          <button type="submit" class="sm:col-span-2 py-2.5 rounded-xl bg-indigo-600 text-white font-semibold text-sm hover:bg-indigo-700">+ Add Quiz Question</button>
        </form>
        <div class="space-y-2">${db.quizzes.map(q => itemRow(q.question, q.topic, q.subject, () => `deleteItem('quizzes','${q.id}')`)).join('')}</div>
      </div>`;
  }

  lucide.createIcons();
}

function statCard(label, count, icon, color) {
  return `<div class="p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
    <p class="text-xs font-semibold text-slate-500">${label}</p>
    <p class="text-2xl font-extrabold mt-1">${count}</p>
  </div>`;
}

function itemRow(title, sub, subj, onDelete) {
  return `<div class="p-4 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
    <div class="min-w-0">
      <div class="flex items-center gap-2 mb-1">${subjBadge(subj)}<span class="text-xs text-slate-400 truncate">${sub}</span></div>
      <p class="text-sm font-bold truncate">${title}</p>
    </div>
    <button onclick="${onDelete()}" class="px-3 py-1.5 rounded-lg bg-rose-50 hover:bg-rose-100 text-rose-600 text-xs font-semibold shrink-0">Delete</button>
  </div>`;
}

function addVideo(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const db = getDB();
  db.videos.unshift({ id: 'vid-' + Date.now(), subject: f.get('subject'), topic: f.get('topic'), title: f.get('title'), duration: f.get('duration'), url: f.get('url'), summary: f.get('summary') });
  saveDB(db); showToast('Video added & synced to Student Dashboard!'); renderTeacher();
}

function addSlide(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const db = getDB();
  db.slides.unshift({ id: 'sl-' + Date.now(), subject: f.get('subject'), topic: f.get('topic'), title: f.get('title'), url: f.get('url'), date: new Date().toISOString().slice(0, 10) });
  saveDB(db); showToast('Slide added & synced!'); renderTeacher();
}

function addPaper(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const db = getDB();
  db.papers.unshift({ id: 'pp-' + Date.now(), subject: f.get('subject'), year: f.get('year'), paper: f.get('paper'), topic: f.get('topic'), marks: Number(f.get('marks')), fileUrl: f.get('fileUrl'), question: f.get('question'), markScheme: f.get('markScheme') });
  saveDB(db); showToast('Past Paper added & synced!'); renderTeacher();
}

function addNote(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const db = getDB();
  db.notes.unshift({ id: 'note-' + Date.now(), subject: f.get('subject'), paper: f.get('paper'), topic: f.get('topic'), title: f.get('title'), summary: f.get('summary'), content: f.get('content') });
  saveDB(db); showToast('Note added & synced!'); renderTeacher();
}

function addQuiz(e) {
  e.preventDefault();
  const f = new FormData(e.target);
  const db = getDB();
  db.quizzes.unshift({ id: 'q-' + Date.now(), subject: f.get('subject'), topic: f.get('topic'), question: f.get('question'), options: [f.get('opt0'), f.get('opt1'), f.get('opt2'), f.get('opt3')], answer: Number(f.get('answer')), explanation: f.get('explanation') });
  saveDB(db); showToast('Quiz question added & synced!'); renderTeacher();
}

function deleteItem(collection, id) {
  const db = getDB();
  db[collection] = db[collection].filter(x => x.id !== id);
  saveDB(db);
  showToast('Item deleted!', 'error');
  renderTeacher();
}

renderTeacher();
