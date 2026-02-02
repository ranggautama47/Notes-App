import { deleteNote, archiveNote, unarchiveNote } from '../api/notesApi.js';
import { fetchAndRenderNotes } from '../index.js';
import Swal from 'sweetalert2';

class NoteItem extends HTMLElement {
  constructor() {
    super();
  }

  set note(data) {
    this._note = data;
    this.render();
  }

  get note() {
    return this._note;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    if (!this._note) return;

    const { id, title, body, createdAt, archived } = this._note;

    const createdDate = new Date(createdAt).toLocaleDateString('id-ID', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    this.className = `note-card ${archived ? 'archived' : ''}`;
    this.setAttribute('data-id', id);
    this.setAttribute('data-archived', archived);

    this.innerHTML = `
      <h3 class="note-title">${this.escapeHtml(title)}</h3>
      <p class="note-date">${createdDate}</p>
      <p class="note-body">${this.escapeHtml(body)}</p>
      <div class="note-actions">
        <button class="btn-archive" data-id="${id}" data-archived="${archived}">
          ${archived ? '📤 Aktifkan' : '📥 Arsipkan'}
        </button>
        <button class="btn-delete" data-id="${id}">🗑️ Hapus</button>
      </div>
    `;

    this.attachEventListeners();
  }

  escapeHtml(text) {
    const div = document.createElement('div');
    div.appendChild(document.createTextNode(text));
    return div.innerHTML;
  }

  attachEventListeners() {
    const btnDelete = this.querySelector('.btn-delete');
    const btnArchive = this.querySelector('.btn-archive');

    if (btnDelete) {
      btnDelete.addEventListener('click', () => this.handleDelete());
    }

    if (btnArchive) {
      btnArchive.addEventListener('click', () => this.handleArchive());
    }
  }

  async handleDelete() {
    const result = await Swal.fire({
      title: 'Hapus Catatan?',
      text: 'Catatan yang dihapus tidak dapat dikembalikan!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#e74c3c',
      cancelButtonColor: '#95a5a6',
      confirmButtonText: 'Ya, Hapus!',
      cancelButtonText: 'Batal',
    });

    if (!result.isConfirmed) return;

    this.showLoading();
    try {
      await deleteNote(this._note.id);
      await fetchAndRenderNotes();

      Swal.fire({
        title: 'Berhasil!',
        text: 'Catatan berhasil dihapus.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Gagal menghapus note:', error);

      Swal.fire({
        title: 'Gagal!',
        text: 'Tidak dapat menghapus catatan. Silakan coba lagi.',
        icon: 'error',
        confirmButtonColor: '#667eea',
      });
    } finally {
      this.hideLoading();
    }
  }

  async handleArchive() {
    const isArchived = this._note.archived;

    this.showLoading();
    try {
      if (isArchived) {
        await unarchiveNote(this._note.id);
      } else {
        await archiveNote(this._note.id);
      }
      await fetchAndRenderNotes();

      Swal.fire({
        title: 'Berhasil!',
        text: `Catatan berhasil ${isArchived ? 'diaktifkan kembali' : 'diarsipkan'}.`,
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
    } catch (error) {
      console.error('Gagal archive/unarchive note:', error);

      Swal.fire({
        title: 'Gagal!',
        text: 'Tidak dapat mengubah status catatan. Silakan coba lagi.',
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

customElements.define('note-item', NoteItem);