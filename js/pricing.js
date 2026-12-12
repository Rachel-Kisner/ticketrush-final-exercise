// מחירון TicketRush
const TICKET_PRICE = 350; // ₪ לכרטיס
const SERVICE_FEE = 12;   // ₪ עמלת שירות לכל כרטיס
const MAX_TICKETS = 8;    // מקסימום כרטיסים להזמנה
const MEMBER_DISCOUNT = 0.2;   // 20% הנחה על מחיר הכרטיס לחברות מועדון
const MEMBER_MAX_TICKETS = 4;  // מכסה לחברות מועדון בהזמנה אחת

function maxTickets(isMember) {
  return isMember ? MEMBER_MAX_TICKETS : MAX_TICKETS;
}

// מחיר כרטיס אחד, לפני עמלת השירות. ההנחה חלה רק על המחיר, לא על העמלה.
function ticketPrice(isMember) {
  return isMember ? TICKET_PRICE * (1 - MEMBER_DISCOUNT) : TICKET_PRICE;
}

// מחזירה null כשהכמות לא חוקית: פחות מ-1 או מעל המכסה של הלקוחה.
function calcTotal(qty, isMember) {
  if (!Number.isInteger(qty) || qty < 1 || qty > maxTickets(isMember)) {
    return null;
  }
  return qty * (ticketPrice(isMember) + SERVICE_FEE);
}

if (typeof module !== 'undefined') {
  module.exports = {
    TICKET_PRICE, SERVICE_FEE, MAX_TICKETS, MEMBER_DISCOUNT, MEMBER_MAX_TICKETS,
    maxTickets, ticketPrice, calcTotal
  };
}
