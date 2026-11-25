const { calcTotal, maxTickets } = require('../js/pricing');
test('two member tickets cost 584', function () { assertEq(calcTotal(2, true), 584); });
test('members may buy up to 4', function () { assertEq(maxTickets(true), 4); });
test('5 member tickets is invalid', function () { assertEq(calcTotal(5, true), null); });
test('0 tickets is invalid', function () { assertEq(calcTotal(0), null); });
test('9 regular tickets is invalid', function () { assertEq(calcTotal(9), null); });