function pick(obj, arr) {
    let res = {}

    Object.keys(obj).forEach(key => {
        for (const kStr of arr) {
            if (kStr === key) {
                res[key] = obj[key]
            }
        }
    });
    return res
}


function omit(obj, arr) {
    let res = {}

    Object.keys(obj).forEach(key => {
        for (const kStr of arr) {
            if (kStr !== key) {
                res[key] = obj[key]
            }
        }
    });
    return res
}
