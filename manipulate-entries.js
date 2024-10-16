
function filterEntries(groc, v) {

    let res = {}

    for (const [key, val] of Object.entries(groc)) {

        if (v([key, val])) {
            res[key] = val
        }
    }
    return res
}

function mapEntries(groc, v) {


    let res = filterEntries(groc, v)

    for (let [key, val] of Object.entries(res)) {

        res[v[key]] = v([val]);
    }
    return res
}

function reduceEntries(groc, acc, cr = null) {

    let x = cr
    for (let [key, val] of Object.entries(groc)) {

        x = acc(x, [key, val])
        if (typeof x == 'number') {

            x = acc(x, key)
        }
    }

    return x
}

function totalCalories(obj) {
    let x = 0
    for (const [key, value] of Object.entries(obj)) {
        x += value
    }

    return x
}

/* function mapEntries(groc, v) {

    let res = filterEntries(groc, v)

    for (let [key, val] of Object.entries(res)) {

        res[v[key, val]] = val
        res[key] = v(val)
    }
    return res
} */

 let groceriesCart1 = { oil: '500', onion: '230', garlic: '220', paprika: '480' }

console.log(mapEntries(ctx.groceriesCart1, ([k, v]) => [
    v > 250 ? `✔️${k}` : `❌${k}`,
    v - 250,
  ]));
