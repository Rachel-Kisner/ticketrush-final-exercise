const { calcTotal, maxTickets } = require('../js/pricing');

test('two tickets cost 724', function () { assertEq(calcTotal(2), 724); });
test('one ticket costs 362', function () { assertEq(calcTotal(1), 362); });
test('regular customers may buy up to 8', function () { assertEq(maxTickets(), 8); });

// מכירה מוקדמת לחברות מועדון (FEATURE.md)
test('member pays discounted price, fee not discounted', function () { assertEq(calcTotal(2, true), 584); });
test('regular customer price unchanged with isMember=false', function () { assertEq(calcTotal(2, false), 724); });
test('members may buy up to 4', function () { assertEq(maxTickets(true), 4); });
test('member quantity above quota is null', function () { assertEq(calcTotal(5, true), null); });
test('zero tickets is null', function () { assertEq(calcTotal(0, false), null); });
test('regular quantity above 8 is null', function () { assertEq(calcTotal(9, false), null); });
