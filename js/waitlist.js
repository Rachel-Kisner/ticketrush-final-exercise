function joinWaitlist(list, email) {
  const updatedList = list.slice();
  const normalizedEmail = typeof email === 'string' ? email.trim().toLowerCase() : '';
  const atIndex = normalizedEmail.indexOf('@');

  if (atIndex <= 0 || normalizedEmail.indexOf('.', atIndex + 1) === -1) return updatedList;

  const alreadyJoined = list.some(function (entry) {
    return typeof entry === 'string' && entry.trim().toLowerCase() === normalizedEmail;
  });
  if (!alreadyJoined) updatedList.push(normalizedEmail);
  return updatedList;
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
