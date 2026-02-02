class LoadingIndicator extends HTMLElement {
  constructor() {
    super();
  }

  connectedCallback() {
    this.render();
    this.hide(); // Hidden by default
  }

  render() {
    this.innerHTML = `
      <p>Loading...</p>
    `;
  }

  show() {
    this.classList.remove('hidden');
  }

  hide() {
    this.classList.add('hidden');
  }
}

customElements.define('loading-indicator', LoadingIndicator);
