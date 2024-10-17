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
    return (obj, i) => {
        return Object.keys(obj).reduce((acc, cur) => {(
            func(acc, [cur, obj[cur]]), i);

        }, i);
    };
}


function filterCurry(func) {
    return (obj) => {
        return Object.entries(obj).filter(([k, v]) => {

            func([k, v])
        })
    }
}


