
function joinWaitlist(list, email) {
  // הסרת רווחים והפיכת המייל לאותיות קטנות
  const normalizedEmail = email.trim().toLowerCase();

  // בדיקת תקינות המייל
  const atIndex = normalizedEmail.indexOf('@');
  const dotIndex = normalizedEmail.indexOf('.', atIndex + 1);

  if (atIndex === -1 || dotIndex === -1) {
    return [...list];
  }

  // בדיקה אם המייל כבר קיים ברשימה
  const alreadyExists = list.some(
    existingEmail => existingEmail.trim().toLowerCase() === normalizedEmail
  );

  if (alreadyExists) {
    return [...list];
  }

  // הוספת המייל למערך חדש
  return [...list, normalizedEmail];
}

module.exports = { joinWaitlist };
