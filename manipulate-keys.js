const nutritionDB = {
    tomato: { calories: 18, protein: 0.9, carbs: 3.9, sugar: 2.6, fiber: 1.2, fat: 0.2 },
    vinegar: { calories: 20, protein: 0.04, carbs: 0.6, sugar: 0.4, fiber: 0, fat: 0 },
    oil: { calories: 48, protein: 0, carbs: 0, sugar: 123, fiber: 0, fat: 151 },
    onion: { calories: 0, protein: 1, carbs: 9, sugar: 0, fiber: 0, fat: 0 },
    garlic: { calories: 149, protein: 6.4, carbs: 33, sugar: 1, fiber: 2.1, fat: 0.5 },
    paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1, fiber: 0, fat: 12.89 },
    sugar: { calories: 387, protein: 0, carbs: 100, sugar: 100, fiber: 0, fat: 0 },
    orange: { calories: 49, protein: 0.9, carbs: 13, sugar: 12, fiber: 0.2, fat: 0.1 },
}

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


console.log(filterKeys(ctx.cart, (k) => k === 'onion'));