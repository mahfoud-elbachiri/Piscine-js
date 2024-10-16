function filterValues(groc, v) {

    
    let res = {}
    for (const [key, val] of Object.entries(groc)) {
        if (v(val)) {
            res[key] = val
        }
    }
    return res
}

function mapValues(groc, v,) {

    let res = filterValues(groc, v)

    for (let [key, val] of Object.entries(res)) {

        res[key] = v(val)
    }
    return res
}

function reduceValues(groc, acc, cr) {

    let x = 0
    for (let [key, val] of Object.entries(groc)) {

        x = acc(x, val)

    }
    return x
}

