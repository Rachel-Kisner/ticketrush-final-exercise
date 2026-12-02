const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });
test('members receive a ticket discount without discounting the service fee', function () {
  assertEq(calcTotal(2, true), 584);
});
test('members may buy up to 6 tickets', function () { assertEq(maxTickets(true), 6); });
test('members may buy 5 tickets at the member price', function () { assertEq(calcTotal(5, true), 1460); });
test('members may buy 6 tickets at the member price', function () { assertEq(calcTotal(6, true), 1752); });
test('member orders above the limit are rejected', function () { assertEq(calcTotal(7, true), null); });
test('orders below one ticket are rejected', function () { assertEq(calcTotal(0), null); });
test('orders above the regular limit are rejected', function () { assertEq(calcTotal(9), null); });
test('fractional ticket quantities are rejected', function () { assertEq(calcTotal(1.5), null); });
