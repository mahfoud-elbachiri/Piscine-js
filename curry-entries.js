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
        return Object.entries(obj).reduce((acc, [k, v]) => {
            return func(acc, [k, v]);

        }, i);
    };
}


function filterCurry(func) {
    return (obj) => {
        return Object.entries(obj).filter(([k, v]) => {

            return func([k, v])
        })
    }
}
/* const personnel = {
    lukeSkywalker: { id: 5, pilotingScore: 98, shootingScore: 56, isForceUser: true },
    sabineWren: { id: 82, pilotingScore: 73, shootingScore: 99, isForceUser: false },
    zebOrellios: { id: 22, pilotingScore: 20, shootingScore: 59, isForceUser: false },
    ezraBridger: { id: 15, pilotingScore: 43, shootingScore: 67, isForceUser: true },
    calebDume: { id: 11, pilotingScore: 71, shootingScore: 85, isForceUser: true },
}


console.log(reduceCurry((acc, [k, v]) => acc.concat(' ', `${k}:${v.id}`))(personnel, 'personnel:'));

//  'personnel: lukeSkywalker:5 sabineWren:82 zebOrellios:22 ezraBridger:15 calebDume:11',) */