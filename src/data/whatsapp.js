export const WHATSAPP_NUMBER = '919347167456';

export function buildWhatsappUrl(message) {
  if (message) {
    return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text=${encodeURIComponent(message)}&type=phone_number&app_absent=0`;
  }
  return `https://api.whatsapp.com/send/?phone=${WHATSAPP_NUMBER}&text&type=phone_number&app_absent=0`;
}

export function formatINR(amount) {
  return '₹' + Number(amount || 0).toLocaleString('en-IN');
}

export function calcMonthlyEmi(amount, months = 24) {
  return Math.round(Number(amount || 0) / months);
}
