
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

    //let res = filterEntries(groc, v)
    let res = {}

    let hold = []
    let r
    for (let [key, val] of Object.entries(groc)) {

        let x = v([key, val])
        //console.log(x);

        hold.push(x)

        r = hold.reduce((a, v) => ({ ...a, [v[0]]: v[1] }), {})



        /* res = hold
        hold = {} */
    }

    return r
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
function lowCarbs(obj) {
    let res = {}

    for (const [key, val] of Object.entries(obj)) {
        for (const [k, v] of Object.entries(nutritionDB)) {
            if (key === k) {
                for (const [keeey, value] of Object.entries(v)) {

                    if (keeey == 'carbs') {
                        let x = (val / 100) * value
                        if (x < 50) {
                            res[k] = val
                        }
                    }
                }
            }
        }
    }
    return res
}


/* const nutritionDB = {
    tomato: { calories: 18, protein: 0.9, carbs: 3.9, sugar: 2.6, fiber: 1.2, fat: 0.2 },
    vinegar: { calories: 20, protein: 0.04, carbs: 0.6, sugar: 0.4, fiber: 0, fat: 0 },
    oil: { calories: 48, protein: 0, carbs: 0, sugar: 123, fiber: 0, fat: 151 },
    onion: { calories: 0, protein: 1, carbs: 9, sugar: 0, fiber: 0, fat: 0 },
    garlic: { calories: 149, protein: 6.4, carbs: 33, sugar: 1, fiber: 2.1, fat: 0.5 },
    paprika: { calories: 282, protein: 14.14, carbs: 53.99, sugar: 1, fiber: 0, fat: 12.89 },
    sugar: { calories: 387, protein: 0, carbs: 100, sugar: 100, fiber: 0, fat: 0 },
    orange: { calories: 49, protein: 0.9, carbs: 13, sugar: 9, fiber: 0.2, fat: 0.1 },
}


let groceriesCart1 = { oil: 500, onion: 230, garlic: 220, paprika: 480 }

console.log(lowCarbs(groceriesCart1)/*  { vinegar: 120, tomato: 700 } */