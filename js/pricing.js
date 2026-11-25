// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_DISCOUNT = 0.20;  // חברת מועדון: 20% על מחיר הכרטיס
const MEMBER_MAX = 4;          // מכסה לחברת מועדון
const STUDENT_DISCOUNT = 0.15; // סטודנטית: 15% על מחיר הכרטיס

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;   // כמות לא חוקית
  // ההנחות לא מצטברות: לוקחים רק את הגדולה מביניהן
  const discount = Math.max(isMember ? MEMBER_DISCOUNT : 0, isStudent ? STUDENT_DISCOUNT : 0);
  return qty * (TICKET_PRICE * (1 - discount) + SERVICE_FEE); // העמלה בלי הנחה
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_DISCOUNT, MEMBER_MAX, STUDENT_DISCOUNT, maxTickets, calcTotal };
}