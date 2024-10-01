const str = 'hello'
const arr = [1, 2, 1, 3]
const obj = { x: 45, y: 75, radius: 24 }
const set = new Set()
const map = new Map()
set.add(1)
set.add(3)
set.add(4)
set.add(2)
map.set('a', 1)
map.set('b', 2)
map.set(3, 'c')
map.set(4, 'd')

const arrToSet = s => {return new Set(s)}
const arrToStr = s => {return  s.join('')}

const setToArr = s => {return  Array.from(s)}
const setToStr = s => {return  Array.from(s).join('')}
const strToArr = s => {return  [...s]}
const strToSet = s => {return  new Set(s)}
const mapToObj = s => {return Object.fromEntries(s)}

const objToArr = s => {return Object.values(s);}


const objToMap = s => {return  new Map(Object.entries(s))}
const arrToObj = s => {return  Object.assign({} , s)}

const strToObj = s => {
     s = strToArr(s)  
    return arrToObj(s)
}

function superTypeOf(x){
    if (x instanceof Map){
        return "Map"
    }
    
    if (x instanceof Function) {
        return "Function"
    }
    if (x instanceof Set) {
        return "Set"
    }
     if (x instanceof Array) {
        return "Array"
    }
    if (typeof x == "null" ) {
        return "null"
    }
    
    if (x instanceof Object) {
        return "Object"
    }
    if  (typeof x == "string" ) {
        return "String"
    }
    if (typeof x == "number" ) {
        return "Number"
    }

    
    return typeof x
    

} 
