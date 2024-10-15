
function pick(obj, arr) {
    let res = {}

    Object.keys(obj).forEach(key => {
        if (typeof arr == 'string') {
            if (arr === key) {
                res[key] = obj[key]
            }
        } else {

            for (const kStr of arr) {
                console.log(kStr);

                if (kStr === key) {
                    res[key] = obj[key]
                }
            }
        }
    });
    return res
}


function omit(obj, arr) {
    let res = {}

    Object.keys(obj).forEach(key => {
        if (typeof arr == 'string') {
            if (arr !== key) {
                res[key] = obj[key]
            }
        } else {

            for (const kStr of arr) {
                console.log(kStr);

                if (kStr !== key) {
                    res[key] = obj[key]
                }
            }
        }
    });
    return res
}
