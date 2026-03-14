// === Dress Drew - App.js ===

const STORAGE_KEY = 'dressDrewProfile';
const COLORS = ['Black', 'White', 'Navy', 'Grey', 'Brown', 'Beige', 'Blue', 'Green', 'Red', 'Orange'];
const VIBES = ['Casual', 'Smart Casual', 'Business', 'Athletic', 'Fashion-Forward'];

// --- State ---
let photos = []; // array of data URLs
let profile = loadProfile();

// === Init ===
document.addEventListener('DOMContentLoaded', () => {
  populateDropdowns();
  renderChips('colors-liked', COLORS);
  renderChips('colors-disliked', COLORS);
  renderRadioPills('style-vibe', VIBES);
  restoreProfile();
  setupUploadZone();
  setupEventListeners();
});

// === Profile Storage ===

function loadProfile() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || defaultProfile();
  } catch {
    return defaultProfile();
  }
}

function defaultProfile() {
  return {
    photos: [],
    styleNotes: '',
    sizes: { top: '', bottom: '', shoe: '' },
    budget: '',
    colorsLiked: [],
    colorsDisliked: [],
    styleVibe: '',
    brandsLiked: ''
  };
}

function saveProfile() {
  profile.photos = photos;
  profile.sizes = {
    top: document.getElementById('top-size').value,
    bottom: document.getElementById('bottom-size').value,
    shoe: document.getElementById('shoe-size').value
  };
  profile.budget = document.getElementById('budget').value;
  profile.colorsLiked = getSelectedChips('colors-liked');
  profile.colorsDisliked = getSelectedChips('colors-disliked');
  profile.styleVibe = getSelectedRadio('style-vibe');
  profile.brandsLiked = document.getElementById('brands-liked').value.trim();

  localStorage.setItem(STORAGE_KEY, JSON.stringify(profile));

  const status = document.getElementById('save-status');
  status.textContent = '✅ Profile saved!';
  setTimeout(() => { status.textContent = ''; }, 2500);
}

function restoreProfile() {
  photos = profile.photos || [];
  renderPhotoPreviews();
  updateAnalyzeButton();

  document.getElementById('top-size').value = profile.sizes?.top || '';
  document.getElementById('bottom-size').value = profile.sizes?.bottom || '';
  document.getElementById('shoe-size').value = profile.sizes?.shoe || '';
  document.getElementById('budget').value = profile.budget || '';
  document.getElementById('brands-liked').value = profile.brandsLiked || '';

  setSelectedChips('colors-liked', profile.colorsLiked || []);
  setSelectedChips('colors-disliked', profile.colorsDisliked || []);
  setSelectedRadio('style-vibe', profile.styleVibe || '');

  if (profile.styleNotes) {
    showStyleNotes(profile.styleNotes);
  }
}

// === Dropdowns ===

function populateDropdowns() {
  const bottomSelect = document.getElementById('bottom-size');
  for (let i = 26; i <= 44; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    bottomSelect.appendChild(opt);
  }

  const shoeSelect = document.getElementById('shoe-size');
  for (let i = 5; i <= 15; i++) {
    const opt = document.createElement('option');
    opt.value = i;
    opt.textContent = i;
    shoeSelect.appendChild(opt);
  }
}

// === Chips ===

function renderChips(containerId, items) {
  const container = document.getElementById(containerId);
  items.forEach(item => {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'chip';
    chip.textContent = item;
    chip.dataset.value = item;
    chip.addEventListener('click', () => chip.classList.toggle('selected'));
    container.appendChild(chip);
  });
}

function getSelectedChips(containerId) {
  const chips = document.querySelectorAll(`#${containerId} .chip.selected`);
  return Array.from(chips).map(c => c.dataset.value);
}

function setSelectedChips(containerId, values) {
  const chips = document.querySelectorAll(`#${containerId} .chip`);
  chips.forEach(chip => {
    chip.classList.toggle('selected', values.includes(chip.dataset.value));
  });
}

// === Radio Pills ===

function renderRadioPills(containerId, items) {
  const container = document.getElementById(containerId);
  items.forEach(item => {
    const pill = document.createElement('button');
    pill.type = 'button';
    pill.className = 'radio-pill';
    pill.textContent = item;
    pill.dataset.value = item;
    pill.addEventListener('click', () => {
      container.querySelectorAll('.radio-pill').forEach(p => p.classList.remove('selected'));
      pill.classList.add('selected');
    });
    container.appendChild(pill);
  });
}

function getSelectedRadio(containerId) {
  const selected = document.querySelector(`#${containerId} .radio-pill.selected`);
  return selected ? selected.dataset.value : '';
}

function setSelectedRadio(containerId, value) {
  const pills = document.querySelectorAll(`#${containerId} .radio-pill`);
  pills.forEach(p => p.classList.toggle('selected', p.dataset.value === value));
}

// === Upload Zone ===

function setupUploadZone() {
  const zone = document.getElementById('upload-zone');
  const input = document.getElementById('file-input');

  zone.addEventListener('dragover', (e) => {
    e.preventDefault();
    zone.classList.add('dragover');
  });

  zone.addEventListener('dragleave', () => {
    zone.classList.remove('dragover');
  });

  zone.addEventListener('drop', (e) => {
    e.preventDefault();
    zone.classList.remove('dragover');
    handleFiles(e.dataTransfer.files);
  });

  input.addEventListener('change', (e) => {
    handleFiles(e.target.files);
    input.value = ''; // reset so same file can be re-added
  });
}

function handleFiles(fileList) {
  Array.from(fileList).forEach(file => {
    if (!file.type.startsWith('image/')) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      photos.push(e.target.result);
      renderPhotoPreviews();
      updateAnalyzeButton();
    };
    reader.readAsDataURL(file);
  });
}

function renderPhotoPreviews() {
  const container = document.getElementById('photo-previews');
  container.innerHTML = '';

  photos.forEach((dataUrl, index) => {
    const thumb = document.createElement('div');
    thumb.className = 'photo-thumb';

    const img = document.createElement('img');
    img.src = dataUrl;
    img.alt = `Photo ${index + 1}`;

    const removeBtn = document.createElement('button');
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = '×';
    removeBtn.addEventListener('click', () => {
      photos.splice(index, 1);
      renderPhotoPreviews();
      updateAnalyzeButton();
    });

    thumb.appendChild(img);
    thumb.appendChild(removeBtn);
    container.appendChild(thumb);
  });
}

function updateAnalyzeButton() {
  const btn = document.getElementById('analyze-btn');
  btn.style.display = photos.length > 0 ? 'inline-block' : 'none';
}

// === Style Analysis ===

function analyzeStyle() {
  const btn = document.getElementById('analyze-btn');
  btn.disabled = true;
  btn.textContent = '⏳ Analyzing...';

  // Simulated analysis since we can't call an AI from the browser
  // In production, this would hit an API endpoint
  setTimeout(() => {
    const notes = generateStyleNotes();
    profile.styleNotes = notes;
    showStyleNotes(notes);
    btn.disabled = false;
    btn.textContent = '✨ Analyze Style';
  }, 1500);
}

function generateStyleNotes() {
  const vibes = [
    'Your photos show a preference for clean, minimal aesthetics with earthy tones.',
    'Looks like you gravitate toward relaxed fits with a smart-casual edge.',
    'Your style leans classic with modern touches — nice balance of comfort and polish.',
    'You seem to favor layered looks with neutral bases and subtle pops of color.'
  ];
  return vibes[Math.floor(Math.random() * vibes.length)] +
    ' Consider exploring structured outerwear and quality basics to elevate your wardrobe.';
}

function showStyleNotes(notes) {
  const container = document.getElementById('style-notes');
  container.innerHTML = `<div class="note-box">📝 <strong>Style Notes:</strong> ${notes}</div>`;
}

// === Search ===

function handleSearch() {
  const input = document.getElementById('search-input');
  const query = input.value.trim();
  const results = document.getElementById('search-results');

  if (!query) {
    results.innerHTML = '';
    return;
  }

  // Placeholder results for MVP
  results.innerHTML = `
    <div class="result-placeholder">
      🔍 Searching for "<strong>${escapeHtml(query)}</strong>"...<br>
      <small>Search results will appear here once the backend is connected.</small>
    </div>
  `;
}

function escapeHtml(str) {
  const div = document.createElement('div');
  div.textContent = str;
  return div.innerHTML;
}

// === Event Listeners ===

function setupEventListeners() {
  document.getElementById('save-profile-btn').addEventListener('click', saveProfile);
  document.getElementById('analyze-btn').addEventListener('click', analyzeStyle);
  document.getElementById('search-btn').addEventListener('click', handleSearch);
  document.getElementById('search-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') handleSearch();
  });
}
