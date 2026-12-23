/**
 * Chuyển đổi chuỗi ngày YYYY-MM-DD sang định dạng hiển thị DD/MM/YYYY.
 */
export function formatDateVN(isoDate) {
  if (!isoDate || typeof isoDate !== 'string') return '';
  const parts = isoDate.split('-');
  if (parts.length !== 3) return isoDate;
  const [year, month, day] = parts;
  return `${day}/${month}/${year}`;
}
