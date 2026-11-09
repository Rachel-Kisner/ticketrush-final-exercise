const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('member tickets cost 292 including the service fee', function () { assertEq(calcTotal(1, true), 292); });
test('two member tickets cost 584', function () { assertEq(calcTotal(2, true), 584); });
test('members may buy up to 6 tickets', function () { assertEq(maxTickets(true), 6); });
test('six member tickets are allowed but seven are not', function () {
  assertEq(calcTotal(6, true), 1752);
  assertEq(calcTotal(7, true), null);
});
test('members receive the larger discount when both member and student', function () {
  assertEq(calcTotal(2, true, true), 584);
});
test('invalid quantities return null', function () {
  assertEq(calcTotal(0), null);
  assertEq(calcTotal(9), null);
  assertEq(calcTotal(1.5), null);
});
