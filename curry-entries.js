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
        return Object.keys(obj).reduce((acc, cur) =>

            func(acc, [cur, obj[cur]]), i);
    };
}




function filterCurry(func) {
    return (obj) => {
        return Object.fromEntries(Object.entries(obj).filter(([key, val]) =>
            func([key, val])));
    }
}


function filterForce(obj) {
    return filterCurry(([key, val]) =>
        val.isForceUser && val.shootingScore >= 80)(obj);
}

function reduceScore(obj, start = 0) {

    let forceUsers = Object.entries(obj).filter(([_, val]) => val.isForceUser);

    return forceUsers.reduce((total, [_, val]) => {

        return total + (val.pilotingScore || 0) + (val.shootingScore || 0);
    }, start);
}


function mapAverage(obj) {
    return Object.fromEntries(

        Object.entries(obj).map(([key, val]) => [
            key,
            {
                ...val,
                averageScore: (val.pilotingScore + val.shootingScore) / 2
            }
        ])
    );
};
