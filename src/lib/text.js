/** Lower case and without accents, so "energia" also finds "energía". */
export const plain = (text) => text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
