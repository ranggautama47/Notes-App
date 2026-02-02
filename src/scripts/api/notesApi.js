const BASE_URL = 'https://notes-api.dicoding.dev/v2';

// --- GET: Ambil semua notes ---
export async function getNotes() {
  const response = await fetch(`${BASE_URL}/notes`);

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  const result = await response.json();

  // Log untuk debugging
  console.log('Response dari API (Active):', result);

  // Cek struktur response
  if (result.status === 'success' && result.data) {
    return result.data; // API v2 mengembalikan { status, data: [...] }
  }

  return []; // Return empty array jika tidak ada data
}

// --- GET: Ambil notes yang diarsipkan ---
export async function getArchivedNotes() {
  const response = await fetch(`${BASE_URL}/notes/archived`);

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  const result = await response.json();

  // Log untuk debugging
  console.log('Response dari API (Archived):', result);

  // Cek struktur response
  if (result.status === 'success' && result.data) {
    return result.data;
  }

  return [];
}

// --- POST: Tambah note baru ---
export async function addNote({ title, body }) {
  const response = await fetch(`${BASE_URL}/notes`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ title, body }),
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  const result = await response.json();
  console.log('Note berhasil ditambahkan:', result);

  return result.data; // API v2 mengembalikan { status, message, data: {...} }
}

// --- DELETE: Hapus note berdasarkan ID ---
export async function deleteNote(noteId) {
  const response = await fetch(`${BASE_URL}/notes/${noteId}`, {
    method: 'DELETE',
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  return true;
}

// --- POST: Archive note (opsional) ---
export async function archiveNote(noteId) {
  const response = await fetch(`${BASE_URL}/notes/${noteId}/archive`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  const result = await response.json();
  console.log('Note berhasil diarsipkan:', result);

  return true;
}

// --- POST: Unarchive note (opsional) ---
export async function unarchiveNote(noteId) {
  const response = await fetch(`${BASE_URL}/notes/${noteId}/unarchive`, {
    method: 'POST',
  });

  if (!response.ok) {
    throw new Error(`Error ${response.status}: ${response.statusText}`);
  }

  const result = await response.json();
  console.log('Note berhasil diaktifkan kembali:', result);

  return true;

}