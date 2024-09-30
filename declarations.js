const escapeStr = "`, \\ , /, \" '"
const arr = [4, '2']
const obj = {str:'', num:0, bool:true, undef:undefined}
const nested = { 
    arr: [
        4, undefined ,'2'
    ],

    obj: {
        str:'', num:0, bool:true
    }
};
Object.freeze(nested)
Object.freeze(nested.arr)
Object.freeze(nested.obj)
/* arrays are special kind of objects (variables contain many values) */
/* Car = Object, Car.Red = Object.Properties, Car.Start = Object.Method  */
console.log(Object.isFrozen(nested))