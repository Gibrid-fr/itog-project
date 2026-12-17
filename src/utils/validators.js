export function validateFullName(v) {
  if (!v.trim()) return "Введите ФИО";
  if (v.trim().length < 3) return "Слишком короткое имя";
  return "";
}

export function validateEmail(v) {
  if (!v.trim()) return "Введите email";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return "Некорректный email";
  return "";
}

export function validatePhone(v) {
  if (!v.trim()) return "Введите телефон";
  if (!/^\+?\d{10,15}$/.test(v.replace(/[\s()-]/g, ""))) return "Некорректный телефон";
  return "";
}

export function validateAddress(v) {
  if (!v.trim()) return "Введите адрес";
  return "";
}