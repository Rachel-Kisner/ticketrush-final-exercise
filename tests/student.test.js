const { calcTotal } = require('../js/pricing');

test('student discount applies after the member flag', function () { assertEq(calcTotal(2, false, true), 619); });
test('no discount for regular price', function () { assertEq(calcTotal(2, false, false), 724); });
test('members receive only the larger discount when also students', function () {
  assertEq(calcTotal(2, true, true), 584);
});
