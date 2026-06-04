export function getIdFromUrl(url) {
  const parts = url.replace(/\/$/, '').split('/');
  return parts[parts.length - 1];
}

export function formatId(id) {
  return `#${String(id).padStart(4, '0')}`;
}
