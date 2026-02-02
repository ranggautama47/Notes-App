import '../styles/styles.css';

// Import Web Components
import './components/app-header.js';
import './components/note-input.js';
import './components/loading-indicator.js';
import './components/note-item.js';
import './components/notes-list.js';

// Import API functions
import { getNotes, getArchivedNotes } from './api/notesApi.js';
import Swal from 'sweetalert2';

// =============================================
// INITIALIZATION — entry point utama aplikasi
// =============================================

async function initApp() {
  // Web Components sudah otomatis render lewat connectedCallback
  // Kita hanya perlu fetch dan render notes
  await fetchAndRenderNotes();
}

// Fungsi reusable untuk fetch + render notes
export async function fetchAndRenderNotes() {
  const loadingEl = document.querySelector('loading-indicator');
  if (loadingEl) loadingEl.show();

  try {
    // Fetch active notes dan archived notes secara paralel
    const [activeNotes, archivedNotes] = await Promise.all([
      getNotes(),
      getArchivedNotes(),
    ]);

    // Tandai archived notes dengan flag archived: true
    const markedArchivedNotes = archivedNotes.map((note) => ({
      ...note,
      archived: true,
    }));

    // Render ke masing-masing note-list component
    const activeNotesList = document.getElementById('active-notes-list');
    const archivedNotesList = document.getElementById('archived-notes-list');

    if (activeNotesList) {
      activeNotesList.notes = activeNotes;
    }

    if (archivedNotesList) {
      archivedNotesList.notes = markedArchivedNotes;
    }

    // Show/hide sections based on content
    const activeSection = document.getElementById('active-notes-section');
    const archivedSection = document.getElementById('archived-notes-section');

    if (activeSection) {
      activeSection.style.display = activeNotes.length > 0 ? 'block' : 'block';
    }

    if (archivedSection) {
      archivedSection.style.display = 'block';
    }
  } catch (error) {
    console.error('Gagal mengambil notes:', error);

    Swal.fire({
      title: 'Koneksi Gagal!',
      text: 'Tidak dapat mengambil data catatan dari server. Pastikan koneksi internet Anda aktif.',
      icon: 'error',
      confirmButtonColor: '#667eea',
    });
  } finally {
    if (loadingEl) loadingEl.hide();
  }
}

// Jalankan aplikasi
initApp();