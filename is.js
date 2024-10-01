// const is = {}

is.num = function(x){
    if (typeof x === "number") {
        return true;
    }
        return false
}

is.nan = function(x){
    
    if (Number.isNaN(x)) {
        return true;
    }
        return false
}

is.str = function(x){
    if (typeof x === "string") {

        return true;
    }
    return false
}

is.bool = function(x){
    if (typeof x === "boolean") {
        return true;
    }
    return false
}

is.undef = function(x){
    if (typeof x === "undefined") {

        return true;
    }
    return false
}  

is.def = function(x){
    if (!is.undef) {

        return true;
    }
    return false
}

is.arr = function(x){
    if (Array.isArray(x)) {

        return true;
    }
    return false
}

is.obj = function(x){
    if (typeof x === "object" && !Array.isArray(x) && x != null) {

        return true;
    }
    return false
}


is.fun = function(x){
    if (typeof x === "function") {

        return true;
    }
    return false
}

is.truthy = function(x){
    if (typeof x == true && Array.truthy(x) && x != null) {

        return true;
    }
    return false
}

is.falsy = function(x){
    if (typeof x == false && Array.falsy(x) && x == null && x == 0 && is.undef(x)) {

        return true;
    }
    return false
}
