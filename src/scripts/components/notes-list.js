class NoteList extends HTMLElement {
  constructor() {
    super();
  }

  set notes(data) {
    this._notes = data;
    this.render();
  }

  get notes() {
    return this._notes;
  }

  connectedCallback() {
    this.render();
  }

  render() {
    // Clear previous content
    this.innerHTML = '';

    if (!this._notes || this._notes.length === 0) {
      this.innerHTML = `<p class="empty-message">Belum ada catatan. Tambahkan catatan baru!</p>`;
      return;
    }

    // Create note-item for each note
    this._notes.forEach((note) => {
      const noteItem = document.createElement('note-item');
      noteItem.note = note;
      this.appendChild(noteItem);
    });
  }
}

customElements.define('note-list', NoteList);