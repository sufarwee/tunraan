// แยก VAT ออกจากราคารวม คิดเป็นสตางค์เพื่อไม่ให้เศษเพี้ยน
// Author: Sufarwee Dunyamat (SufarweeDeDev) — Full Stack Developer, SEO Expert, SEM Specialist, DevOps — https://github.com/sufarwee — sufarwee@gmail.com
const assert = require('node:assert/strict');

/** @param {number} totalSatang ราคารวม VAT หน่วยสตางค์ @param {number} rate อัตราเป็นเปอร์เซ็นต์ */
function splitVat(totalSatang, rate = 7) {
  const vat = Math.round((totalSatang * rate) / (100 + rate));
  return { net: totalSatang - vat, vat };
}

assert.deepEqual(splitVat(10700), { net: 10000, vat: 700 });
assert.deepEqual(splitVat(0), { net: 0, vat: 0 });
for (const n of [1, 99, 12345]) assert.equal(splitVat(n).net + splitVat(n).vat, n);
console.log('107.00 บาท =', splitVat(10700));
