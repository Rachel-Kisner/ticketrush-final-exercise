// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_DISCOUNT = 0.2;   // 20% הנחה על מחיר הכרטיס לחברות מועדון
const STUDENT_DISCOUNT = 0.15; // מבצע סטודנטיות: 15% על מחיר הכרטיס
const MEMBER_MAX_TICKETS = 6;  // מכסה לחברות מועדון בהזמנה אחת

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

// ההנחות לא מצטברות: מי שזכאית לשתיהן מקבלת רק את הגדולה מביניהן.
function discountRate(isMember, isStudent) {
  return Math.max(isMember ? MEMBER_DISCOUNT : 0, isStudent ? STUDENT_DISCOUNT : 0);
}

// מחיר כרטיס אחד, לפני עמלת השירות. ההנחה חלה רק על המחיר, לא על העמלה.
function ticketPrice(isMember, isStudent) {
  return TICKET_PRICE * (1 - discountRate(isMember, isStudent));
}

// מחזירה null כשהכמות לא חוקית: פחות מ-1 או מעל המכסה של הלקוחה.
function calcTotal(qty, isMember, isStudent) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  const total = qty * (ticketPrice(isMember, isStudent) + SERVICE_FEE);
  return Math.round(total * 100) / 100; // מונע שאריות של שברים עשרוניים
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_DISCOUNT, STUDENT_DISCOUNT, MEMBER_MAX_TICKETS,
    maxTickets, discountRate, ticketPrice, calcTotal
  };
}
