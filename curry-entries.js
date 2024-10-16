function defaultCurry(o1) {

    return (o2) => {
        return { ...o1, ...o2 };
    };

}


function mapCurry(func) {
    return (obj) => {
        return Object.fromEntries(
            Object.entries(obj).map(func)
        )
    }

}

function reduceCurry(func) {
    return (obj) => {

        return Object.fromEntries(
            Object.entries(obj).reduce((acc, [k, v], ci) => {
                let res = func(acc, v, k, ci)
                acc.push[k , res]
                return acc
            }, [])
        )

    }
}


function filterCurry(func) {
    return (obj) => {
        return Object.entries(obj).filter(([k, v]) => {

            func(v)
        })
    }
}

/* console.log(defaultCurry({
    http: 403,
    connection: 'close',
    contentType: 'multipart/form-data',
})({
    http: 200,
    connection: 'open',
    requestMethod: 'GET'
}));
 */