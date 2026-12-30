const STORAGE_KEY = 'chembio_studio_db_v2';

const DEFAULT_DB = {
  darkMode: false,
  revisedNotes: ['bio-key-concepts'],
  watchedVideos: ['vid-bio-osmosis'],
  paperScores: { 'pp-2024-bio-1h': 3 },
  quizBestScore: 75,
  flashcardStatus: { fc1: 'mastered' },

  notes: [
    {
      id: 'bio-key-concepts',
      subject: 'bio',
      paper: 'Paper 1',
      topic: 'Topic 1: Key Concepts in Biology',
      title: 'Cells, Microscopes & Enzymes',
      summary: 'Eukaryotic vs prokaryotic cells, magnification calculations, and lock-and-key enzyme action.',
      content: 'Magnification = Image Size ÷ Actual Size. 1 mm = 1,000 μm. Electron microscopes have higher resolution than light microscopes.'
    },
    {
      id: 'chem-bonding',
      subject: 'chem',
      paper: 'Paper 1',
      topic: 'Topic 1: Bonding & Structure',
      title: 'Ionic, Covalent & Metallic Bonding',
      summary: 'Electron transfer vs sharing, giant lattices, simple molecules, and properties.',
      content: 'Ionic compounds conduct electricity only when molten or dissolved in water because ions are free to move.'
    }
  ],

  slides: [
    {
      id: 'sl-bio-1',
      subject: 'bio',
      topic: 'Topic 1: Cell Biology',
      title: 'Microscopy & Cell Structure Slides',
      url: 'https://example.com/cell-biology-slides.pdf',
      date: '2026-12-20'
    },
    {
      id: 'sl-chem-1',
      subject: 'chem',
      topic: 'Topic 1: Atomic Structure',
      title: 'Periodic Table & Isotopes Deck',
      url: 'https://example.com/atomic-structure-slides.pdf',
      date: '2026-12-22'
    }
  ],

  papers: [
    {
      id: 'pp-2024-bio-1h',
      subject: 'bio',
      year: '2024',
      paper: '1H',
      topic: 'Enzymes & Digestion',
      marks: 4,
      question: 'Explain why increasing the temperature from 37°C to 65°C causes the rate of an enzyme-controlled reaction to drop rapidly to zero.',
      markScheme: 'Kinetic energy increases → bonds break → active site changes shape (denatured) → substrate cannot bind.',
      fileUrl: ''
    },
    {
      id: 'pp-2024-chem-1h',
      subject: 'chem',
      year: '2024',
      paper: '1H',
      topic: 'Ionic & Covalent Bonding',
      marks: 4,
      question: 'Explain why solid sodium chloride does not conduct electricity, whereas molten sodium chloride does.',
      markScheme: 'Solid: ions fixed in giant lattice. Molten: lattice breaks down, ions free to move and carry charge.',
      fileUrl: ''
    }
  ],

  videos: [
    {
      id: 'vid-bio-osmosis',
      subject: 'bio',
      topic: 'Key Concepts in Biology',
      title: 'Osmosis, Diffusion & Active Transport Explained',
      duration: '11:42',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      summary: 'Complete visual breakdown of transport mechanisms with Edexcel Core Practical tips.'
    },
    {
      id: 'vid-chem-bonding',
      subject: 'chem',
      topic: 'Bonding & Structure',
      title: 'Dot-and-Cross Diagrams Masterclass',
      duration: '14:20',
      url: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ',
      summary: 'Step-by-step whiteboard walkthrough for ionic and covalent diagrams.'
    }
  ],

  quizzes: [
    {
      id: 'q1',
      subject: 'bio',
      topic: 'Key Concepts in Biology',
      question: 'Which organelle is responsible for aerobic respiration and the release of ATP?',
      options: ['Ribosome', 'Mitochondrion', 'Chloroplast', 'Vacuole'],
      answer: 1,
      explanation: 'Mitochondria are the site of aerobic respiration, transferring energy to ATP.'
    },
    {
      id: 'q2',
      subject: 'chem',
      topic: 'Atomic Structure',
      question: 'An atom has an atomic number of 11 and a mass number of 23. How many neutrons does it have?',
      options: ['11', '12', '23', '34'],
      answer: 1,
      explanation: 'Neutrons = Mass number − Atomic number = 23 − 11 = 12.'
    }
  ],

  flashcards: [
    { id: 'fc1', subject: 'chem', tag: 'Gas Test', front: 'Test for Hydrogen gas (H₂)?', back: 'Lit splint burns with a squeaky pop.' },
    { id: 'fc2', subject: 'bio', tag: 'Equation', front: 'Balanced equation for Photosynthesis?', back: '6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂' }
  ]
};

function getDB() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) return { ...DEFAULT_DB, ...JSON.parse(raw) };
  } catch (e) {
    console.error('DB Load error:', e);
  }
  saveDB(DEFAULT_DB);
  return structuredClone(DEFAULT_DB);
}

function saveDB(db) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(db));
}

function subjBadge(subject) {
  if (subject === 'bio') {
    return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-emerald-100 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">Biology</span>`;
  }
  return `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[11px] font-semibold bg-indigo-100 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300">Chemistry</span>`;
}

function showToast(msg, type = 'success') {
  let container = document.getElementById('toast-container');
  if (!container) return;
  const color = type === 'error' ? 'bg-rose-600' : type === 'info' ? 'bg-slate-900' : 'bg-emerald-600';
  const el = document.createElement('div');
  el.className = `${color} text-white px-4 py-2.5 rounded-xl shadow-lg text-sm font-medium animate-view`;
  el.textContent = msg;
  container.appendChild(el);
  setTimeout(() => el.remove(), 2600);
}

function applyTheme() {
  const db = getDB();
  document.documentElement.classList.toggle('dark', db.darkMode);
}

function toggleTheme() {
  const db = getDB();
  db.darkMode = !db.darkMode;
  saveDB(db);
  applyTheme();
}

// Download helper (Student o Teacher dujonei file/text download korte parbe)
function downloadTextFile(filename, content) {
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = filename;
  a.click();
  URL.revokeObjectURL(a.href);
  showToast(`Downloaded: ${filename}`);
}
