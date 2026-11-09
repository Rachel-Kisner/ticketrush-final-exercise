const { joinWaitlist } = require('../js/waitlist');

test('adds a trimmed lowercase email without mutating the source list', function () {
  const list = ['first@example.com'];
  const updated = joinWaitlist(list, '  New.User@Example.COM  ');
  assertEq(JSON.stringify(updated), JSON.stringify(['first@example.com', 'new.user@example.com']));
  assertEq(JSON.stringify(list), JSON.stringify(['first@example.com']));
});

test('does not add invalid emails', function () {
  const list = ['first@example.com'];
  assertEq(JSON.stringify(joinWaitlist(list, 'not-an-email')), JSON.stringify(list));
  assertEq(JSON.stringify(joinWaitlist(list, 'user@example')), JSON.stringify(list));
});

test('does not add an existing email again', function () {
  const list = ['User@example.com'];
  assertEq(JSON.stringify(joinWaitlist(list, ' user@EXAMPLE.com ')), JSON.stringify(list));
});
