// מחירון TicketRush
const TICKET_PRICE = 350;       // ₪ לכרטיס
const SERVICE_FEE = 12;         // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;          // מקסימום כרטיסים – לקוחה רגילה
const MEMBER_MAX_TICKETS = 6;   // מקסימום כרטיסים – חברת מועדון
const STUDENT_DISCOUNT = 0.15;  // מבצע סטודנטיות: 15% על מחיר הכרטיס

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

function calcTotal(qty, isMember, isStudent) {
  if (qty < 1 || qty > maxTickets(isMember)) return null;

  // ההנחות לא מצטברות – מקבלים רק את הגדולה
  const discount = Math.max(isMember ? 0.2 : 0, isStudent ? STUDENT_DISCOUNT : 0);
  const ticket = TICKET_PRICE * (1 - discount);

  return qty * (ticket + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = { TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, STUDENT_DISCOUNT, maxTickets, calcTotal };
}