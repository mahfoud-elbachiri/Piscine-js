/* const arr = [1, 90, 90, 56, 213]

let map1 = arr.map((x) => x + 1)

console.log(map1);
console.log(arr); */


function citiesOnly (arr){
    let cities = arr.map((x) => x.city )
    return  cities
}

function upperCasingStates(arr){
    let cities = arr.map((x) => x.charAt(0).toUpperCase() + x.slice(1) )
    return cities
}
/* 
 function fahrenheitToCelsius(arr){
    
    let elem = arr.map((x) => x ) 
    let newElem = map.call(elem, e => e+1) {
         return newElem
    }
}  */
/* let obj = [
  'alabama',
  'new Jersey',
  'alaska',
  'new York',
  'california',
  'new Hampshire',
  'ohio',
  'texas',
  'west Virginia',
]

console.log(upperCasingStates(obj)) */
