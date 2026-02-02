class AppHeader extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = `
      <div class="app-header-content">
        <h1>Notes App</h1>
        <p>Aplikasi pencatatan sederhana</p>
      </div>
    `;
  }
}

customElements.define('app-header', AppHeader);