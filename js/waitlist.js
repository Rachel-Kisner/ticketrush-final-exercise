function joinWaitlist(list, email) {
  const updatedList = list.slice();

  if (typeof email !== 'string') {
    return updatedList;
  }

  const normalizedEmail = email.trim().toLowerCase();
  const atIndex = normalizedEmail.indexOf('@');
  const dotIndex = normalizedEmail.indexOf('.', atIndex + 1);
  if (atIndex <= 0 || dotIndex <= atIndex + 1 || dotIndex === normalizedEmail.length - 1) {
    return updatedList;
  }

  const alreadyJoined = updatedList.some(function (existingEmail) {
    return existingEmail.trim().toLowerCase() === normalizedEmail;
  });
  if (!alreadyJoined) {
    updatedList.push(normalizedEmail);
  }

  return updatedList;
}

if (typeof module !== 'undefined') {
  module.exports = { joinWaitlist };
}
