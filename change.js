 function get(key, value){
    return sourceObject[key] = value
}

function set(key, value){
    sourceObject.key = value
    return sourceObject.key
}

console.log(get('num', 55))