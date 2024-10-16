function filterKeys(groc, v) {

    
    let res = {}
    for (const [key, val] of Object.entries(groc)) {
        if (v(key)) {
            res[key] = val
        }
    }
    return res
}

function mapKeys(groc, v) {

    let res = filterKeys(groc, v)

    for (let [key, val] of Object.entries(res)) {

        res[v(key)] = val
    }
    return res
}

function reduceKeys(groc, acc, cr = 0) {

    let x = cr
    for (let [key, val] of Object.entries(groc)) {
        
        x = acc(x, key)

    }
    return x
}
