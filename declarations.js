const escapeStr = "`, \\ , /, \" '"
const arr = [4, '2']
Object.freeze(arr)
const obj = {str:'', num:0, bool:true, undef:undefined}
Object.freeze(obj)
const nested = { 
    arr: [
        4, undefined ,'2'
    ],

    obj: {
        str:'', num:0, bool:true
    }
};
Object.freeze(nested, nested.arr, nested.obj)
/* arrays are special kind of objects (variables contain many values) */
/* Car = Object, Car.Red = Object.Properties, Car.Start = Object.Method  */
console.log(Object.isFrozen(nested))