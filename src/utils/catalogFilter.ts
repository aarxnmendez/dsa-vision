/**
 * Lowercases, strips accents and makes every space a plain one, so "busqueda" matches
 * "Búsqueda" and a typed "O(n log n)" matches the one that never breaks over two lines.
 */
export function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/\s/g, " ");
}
