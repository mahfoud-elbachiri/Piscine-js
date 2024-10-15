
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


let tools = { drill: 'bosh', grinders: 'DeWalt', saws: ' Makita' }

    console.log(omit(tools, ['grinders', 'saws']));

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
