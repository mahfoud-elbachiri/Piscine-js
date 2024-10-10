

function citiesOnly(arr) {
  let cities = arr.map((x) => x.city)
  return cities
}

function toUper(str) {
  let s = str.split(' ')
  for (let i = 0; i < s.length; i++) {
    s[i] = s[i][0].toUpperCase() + s[i].slice(1)
  }
  return s.join(' ')
}

function upperCasingStates(arr) {
  return arr.map(toUper)
}
function convert(FtoC) {
  return Math.floor((FtoC - 32) * (5 / 9));
}
function fahrenheitToCelsius(arr) {
  let x = arr.map(tmp => {
    let c = parseInt(tmp)
    return convert(c) + "°C"
  })

  return x
}
function trimTemp(arr) {

  let x = arr.map(obj => {
    obj.temperature = obj.temperature.replace(/\s/g, '')
    return obj
  })
  return x
}



function tempForecasts(arr) {

  return arr.map(obj => {


    obj.temperature = convert(parseInt(obj.temperature))


    obj.state = toUper(obj.state)
    
    return `${obj.temperature}°Celsius in ${obj.city}, ${obj.state}`
  })
}