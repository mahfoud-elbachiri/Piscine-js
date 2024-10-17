function deepCopy(obj) {
    let res = {}

    if (typeof obj !== 'object') {
        return obj
    }

    if (Array.isArray(obj)) {
        return obj.map((val) => deepCopy(val))
    }


    for (const key in obj) {

        if (obj.hasOwnProperty(key)) {

            res[key] = deepCopy(obj[key])
        }
    }
    return res
}