function get(obj, path){
    let res = obj
    let x = path.split(".")
    for(let i=0; i < x.length; i++){
        res = res[x[i]]
    }
    return res
}

const src = { nested: { key: 'peekaboo' } }
const path = 'nested.key'
console.log(get(src, path)) // -> 'peekaboo'