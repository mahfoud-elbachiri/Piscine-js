function fusion(o1, o2) {


    for (let [key, value] of Object.entries(o1)) {

        for (let [k, val] of Object.entries(o2)) {


            if (key === k) {

                if (Array.isArray(value)) {

                    o2[key] = value.concat(val)

                } else if (typeof value == 'string' && typeof val == 'string') {
                    o2[key] = value + " " + val
                } else if (typeof value == 'number' && typeof val == 'number') {

                    o2[key] = value + val

                } else if (typeof value == 'object' && typeof val == 'object') {
                    fusion(value, val)
                } else {
                    o2[key] = val
                }

            }

        }
    }

    if (Object.keys(o1).length > Object.keys(o2).length) {
        var last = Object.keys(o1)
        last = last[last.length - 1]

        o2[last] = o1[last]
    }


    return o2
}
/* console.log(fusion(
    { arr: [], arr1: [1] },

    { arr: [12, 3], arr1: [2, 3], arr2: ['2', '1'] }

)); */