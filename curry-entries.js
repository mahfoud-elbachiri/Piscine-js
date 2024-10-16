function defaultCurry(o1) {

    return (o2) => {
        return { ...o1, ...o2 };
    };

}


function mapCurry(func) {
    return (obj) =>{
       return  Object.fromEntries(
             Object.entries(obj).map(func)
        )
    }

}

function reduceCurry(func) {
    return (obj) =>{
        return Object.fromEntries(
            Object.entries(obj).reduce((acc , [k, v], ci )  => {
                func(acc, v, ci)
            })
        )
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