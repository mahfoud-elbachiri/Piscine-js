function get(obj, path){
    let res = obj
    let x = path.split(".")
    for(let i=0; i < x.length; i++){
        if (typeof res[x[i]] == "undefined"){

            return undefined
        }
        res = res[x[i]]
    }
    return res
}


console.log(get({ nested: { key: 'value' } }, 'nx.nx')) // -> 'peekaboo'