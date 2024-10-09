/* const arr = [1, 90, 90, 56, 213]

let map1 = arr.map((x) => x + 1)

console.log(map1);
console.log(arr); */


function citiesOnly(arr) {
  let cities = arr.map((x) => x.city)
  return cities
}

function upperCasingStates(arr) {
  let result = []
  let cap
  let cities = arr.map((x) => x.charAt(0).toUpperCase() + x.slice(1))
  for (let i = 0; i < cities.length; i++) {
    for (let j = 0; j < cities[i].length; j++) {
      if (cities[i][j] == ' ') {

        cap = cities[i][j + 1].toUpperCase()
        var elem = cities[i].replace(/ [a-z]/, ' ' + cap)
        result.push(elem)
        continue
      }
    }
    result.push(cities[i])
  }

  for (let i = 0; i < result.length; i++) {
    if (i == 2 || i == 4 || i == 6 || i == 9) {
      result.splice(i, 1)

    }
  }
  return result
}

function fahrenheitToCelsius(arr) {

  let c =  arr.map((x) => parseInt(x))
  let x = conv(c)
  return x
}

function conv(num){
  let res = []
  for (let i = 0; i < num.length; i++) {
      res.push(Math.floor((num[i] - 32) * 5/9)+'°C')     
  }
  return res
}
/* 
let obj = ['68°F', '59°F', '25°F']

console.log(fahrenheitToCelsius(obj)) 
 */