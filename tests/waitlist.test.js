const { joinWaitlist } = require('../js/waitlist');

test('adds a normalized email', function () {
  assertEq(JSON.stringify(joinWaitlist([], '  Dana@Example.COM ')), '["dana@example.com"]');
});
test('does not modify the original list', function () {
  const list = ['a@b.co'];
  const next = joinWaitlist(list, 'c@d.co');
  assertEq(list.length, 1);
  assertEq(next.length, 2);
  assertEq(next !== list, true);
});
test('ignores an email without @', function () { assertEq(joinWaitlist(['a@b.co'], 'nope.com').length, 1); });
test('ignores an email without a dot after @', function () { assertEq(joinWaitlist([], 'dana@example').length, 0); });
test('does not add a duplicate', function () { assertEq(joinWaitlist(['dana@example.com'], 'DANA@example.com ').length, 1); });
