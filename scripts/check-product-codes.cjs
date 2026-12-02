// Jalankan: node scripts/check-product-codes.cjs
const assert = require("node:assert/strict")
const fs = require("node:fs")
const path = require("node:path")
const vm = require("node:vm")
const ts = require("typescript")

const source = fs.readFileSync(path.join(__dirname, "../lib/product-code.ts"), "utf8")
const compiled = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
}).outputText
const sandbox = { exports: {} }
vm.runInNewContext(compiled, sandbox)
const { productCode, parseProductNumber, productSearchFilter } = sandbox.exports

assert.equal(productCode(2), "OP-002")
assert.equal(productCode(1000), "OP-1000")
assert.equal(productCode(undefined), null)
for (const input of ["OP-002", "op-002", "002", "2", " OP-002 "]) {
  assert.equal(parseProductNumber(input), 2)
  assert.ok(productSearchFilter(input).endsWith(",product_number.eq.2"))
}
for (const input of ["", "0", "OP-000", "-2", "2.5", "2147483648", "Laptop Stand", "2,title.eq.test"]) {
  assert.equal(parseProductNumber(input), null)
  assert.ok(!productSearchFilter(input).includes(",product_number.eq."))
}
assert.equal(productSearchFilter("Laptop Stand"), 'title.ilike."%Laptop Stand%",description.ilike."%Laptop Stand%"')
assert.equal(productSearchFilter('a",id.gt.0'), 'title.ilike."%a\\",id.gt.0%",description.ilike."%a\\",id.gt.0%"')
assert.equal(productSearchFilter("%_*"), 'title.ilike."%\\%\\_\\*%",description.ilike."%\\%\\_\\*%"')
console.log("Lulus: format kode, pencarian kode/nama, batas angka, dan escape filter.")
