export function renderDetail(id) {
  return `
    <main>
      <h1>Detail Buku</h1>
      <p>ID buku: ${escapeHTML(id)}</p>
      <a href="#/katalog">Kembali ke Katalog</a>
    </main>
  `;
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}
