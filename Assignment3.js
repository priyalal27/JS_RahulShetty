let productPrices=[30,80,60,55,3]
let discountedPrices=productPrices.map(a=>a-a*(0.10))
console.log(discountedPrices)
let affordableProducts=discountedPrices.filter(a=>a<50)
console.log(affordableProducts)
let sum=affordableProducts.reduce((a,b)=>a+b)
console.log(sum)