// רשימת המתנה לכרטיסים שאזלו

// מייל תקין: יש בו @, ואחרי ה-@ יש נקודה.
function isValidEmail(email) {
  const at = email.indexOf('@');
  return at > 0 && email.indexOf('.', at + 1) > at + 1;
}

// מחזירה מערך חדש עם המייל המנורמל (בלי רווחים, באותיות קטנות).
// מייל לא תקין, או מייל שכבר ברשימה, משאירים את הרשימה כמו שהיא.
// המערך שהתקבל לא משתנה אף פעם.
function joinWaitlist(list, email) {
  const current = Array.isArray(list) ? list : [];
  if (typeof email !== 'string') return current.slice();
  const normalized = email.trim().toLowerCase();
  if (!isValidEmail(normalized) || current.includes(normalized)) {
    return current.slice();
  }
  return current.concat(normalized);
}

module.exports = { joinWaitlist };
