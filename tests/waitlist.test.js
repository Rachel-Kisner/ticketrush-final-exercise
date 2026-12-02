const { joinWaitlist } = require('../js/waitlist');

test('adds a trimmed lowercase email to a new list', function () {
  const list = ['one@example.com'];
  const result = joinWaitlist(list, '  TWO@Example.COM  ');
  assertEq(JSON.stringify(result), JSON.stringify(['one@example.com', 'two@example.com']));
  assertEq(JSON.stringify(list), JSON.stringify(['one@example.com']));
});
test('returns a new unchanged list for an email without @', function () {
  const list = ['one@example.com'];
  const result = joinWaitlist(list, 'invalid.example.com');
  assertEq(JSON.stringify(result), JSON.stringify(list));
  assertEq(result === list, false);
});
test('returns a new unchanged list for an email without a dot after @', function () {
  const list = ['one@example.com'];
  const result = joinWaitlist(list, 'two@example');
  assertEq(JSON.stringify(result), JSON.stringify(list));
  assertEq(result === list, false);
});
test('does not add an email already present with different casing or whitespace', function () {
  const list = [' Two@Example.com '];
  const result = joinWaitlist(list, 'two@example.com');
  assertEq(JSON.stringify(result), JSON.stringify(list));
  assertEq(result === list, false);
});
