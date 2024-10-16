
function filterKeys(groc, v) {

    let res = {}
    for (const [key, val] of Object.entries(groc)) {
        if (v(key)) {
            res[key] = val
        }
    }
    return res
}

function mapKeys(groc, v,) {

    let res = {}

    for (let [key, val] of Object.entries(groc)) {

        res[v(key)] = val
    }
    return res
}

function reduceKeys(groc, acc, cr = null) {

    let x = cr
    console.log(cr);
    for (let [key, val] of Object.entries(groc)) {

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
/* let cart = {
    vinegar: 80,
    sugar: 100,
    oil: 50,
    onion: 200,
    garlic: 22,
    paprika: 4,
}

console.log(reduceKeys(cart, (acc, cr) => (acc += (cr.length <= 4) & 1), 0));
console.log(reduceKeys(cart, (acc, cr) => acc.concat(', ', cr)));
 */