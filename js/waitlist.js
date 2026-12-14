function joinWaitlist(list, email) {
  // 1. ניקוי: להסיר רווחים ולהפוך לאותיות קטנות
  const clean = email.trim().toLowerCase();

  // 2. אם המייל לא תקין – להחזיר עותק של הרשימה בלי שינוי
  const at = clean.indexOf('@');
  if (at < 1 || clean.indexOf('.', at) === -1) return list.slice();

  // 3. אם המייל כבר ברשימה – גם להחזיר עותק בלי שינוי
  if (list.includes(clean)) return list.slice();

  // 4. להחזיר מערך חדש עם המייל בסוף
  return list.concat([clean]);
}

module.exports = { joinWaitlist };