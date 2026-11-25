// רשימת המתנה להופעה כשהכרטיסים אזלו
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at > 0 && email.indexOf('.', at) > at + 1;   // יש @ ויש נקודה אחריו
}

function joinWaitlist(list, email) {
  const clean = String(email).trim().toLowerCase();    // בלי רווחים, אותיות קטנות
  if (!isValidEmail(clean)) return list;               // לא תקין: הרשימה כמו שהיא
  if (list.includes(clean)) return list;               // כבר ברשימה: לא מוסיפים
  return list.concat(clean);                           // מערך חדש, לא נוגעים במקורי
}

module.exports = { joinWaitlist };