/**
 * Formats a price in PKR using Pakistani Lakh / Crore conventions.
 * 1 Crore = 10,000,000 PKR
 * 1 Lakh  = 100,000 PKR
 */
export function formatPkr(amount: number, isRent = false): string {
  let formatted: string;
  if (amount >= 10_000_000) {
    const crores = amount / 10_000_000;
    const clean = Number.isInteger(crores)
      ? crores.toString()
      : parseFloat(crores.toFixed(2)).toString();
    formatted = `PKR ${clean} Crore`;
  } else if (amount >= 100_000) {
    const lakhs = amount / 100_000;
    const clean = Number.isInteger(lakhs)
      ? lakhs.toString()
      : parseFloat(lakhs.toFixed(2)).toString();
    formatted = `PKR ${clean} Lakh`;
  } else {
    formatted = `PKR ${amount.toLocaleString("en-PK")}`;
  }
  return isRent ? `${formatted} / month` : formatted;
}
