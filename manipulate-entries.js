
function filterEntries(groc, v) {

    let res = {}
    for (const [key, val] of Object.entries(groc)) {
        if (v(key)) {
            res[key] = val
        }
        if (v(val)) {
            res[key] = val
        }
    }
    return res
}

function mapEntries(groc, v,) {

    let res = filterValues(groc, v)

    for (let [key, val] of Object.entries(res)) {

        res[v(key)] = val
        res[key] = v(val)
    }
    return res
}

function reduceEntries(groc, acc, cr = null) {

    let x = cr
    console.log(cr);
    for (let [key, val] of Object.entries(groc)) {
        x = acc(x, val, )
        if (typeof x == 'number') {

            x = acc(x, key)
        } else {
            if (x !==null) {

                x = acc(x, key)
            }else{
                x = ''
                x +=  key
            }

        }

    }
    return x
}