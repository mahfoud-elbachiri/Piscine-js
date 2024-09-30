const escapeStr = "`, \\ , /, \" '"
const arr = [4, '2']
const obj = {str:'', num:0, bool:true, undef:undefined}
const nested = [arr, obj]
Object.freeze(arr)
Object.freeze(obj)
Object.freeze(nested)
/* arrays are special kind of objects (variables contain many values) */
/* Car = Object, Car.Red = Object.Properties, Car.Start = Object.Method  */