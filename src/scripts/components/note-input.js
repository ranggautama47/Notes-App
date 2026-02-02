import { addNote } from '../api/notesApi.js';
import { fetchAndRenderNotes } from '../index.js';
import Swal from 'sweetalert2';

class NoteInput extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    this.attachEventListeners();
  }

  render() {
    this.innerHTML = `
      <h2>Tambah Catatan</h2>
      <div class="input-form">
        <input type="text" id="note-title" placeholder="Judul catatan..." maxlength="100" />
        <textarea id="note-body" placeholder="Isi catatan..."></textarea>
        <button id="btn-add-note">Tambah Catatan</button>
      </div>
    `;
  }

  attachEventListeners() {
    const btnAdd = this.querySelector('#btn-add-note');
    btnAdd.addEventListener('click', () => this.handleAddNote());
  }

  async handleAddNote() {
    const titleInput = this.querySelector('#note-title');
    const bodyInput = this.querySelector('#note-body');

    const title = titleInput.value.trim();
    const body = bodyInput.value.trim();

    // Validasi
    if (!title) {
      Swal.fire({
        title: 'Oops!',
        text: 'Judul catatan tidak boleh kosong!',
        icon: 'warning',
        confirmButtonColor: '#667eea',
      });
      return;
    }

    if (!body) {
      Swal.fire({
        title: 'Oops!',
        text: 'Isi catatan tidak boleh kosong!',
        icon: 'warning',
        confirmButtonColor: '#667eea',
      });
      return;
    }

    // Show loading
    this.showLoading();

    try {
      await addNote({ title, body });

      // Reset form
      titleInput.value = '';
      bodyInput.value = '';

      // Refresh daftar notes
      await fetchAndRenderNotes();

      // Success message
      Swal.fire({
        title: 'Berhasil!',
        text: 'Catatan baru berhasil ditambahkan.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Gagal menambahkan note:', error);

      Swal.fire({
        title: 'Gagal!',
        text: 'Tidak dapat menambahkan catatan. Silakan coba lagi.',
        icon: 'error',
        confirmButtonColor: '#667eea',
      });
    } finally {
      this.hideLoading();
    }
  }

  showLoading() {
    const loadingEl = document.querySelector('loading-indicator');
    if (loadingEl) loadingEl.show();
  }

  hideLoading() {
    const loadingEl = document.querySelector('loading-indicator');
    if (loadingEl) loadingEl.hide();
  }
}

customElements.define('note-input', NoteInput);