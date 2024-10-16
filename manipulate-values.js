function filterValues(groc, v) {

    let res = {}
    for (const [key, val] of Object.entries(groc)) {
        if (v(val)) {
            res[key] = val
        }
    }
    return res
}

function mapValues(groc, v, ele) {

    let res = {}
    for (let [key, val] of Object.entries(groc)) {
        if (v(val)) {

            val = ele(val)
            res[key] = val
        }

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
/* 

let groceriesCart = {
    tomato: 200,
    vinegar: 80,
    oil: 50,
    onion: 220,
    garlic: 22,
}

console.log(reduceValues({ a: 1, b: 2, c: 3 }, (acc, cr) => acc + cr)); */