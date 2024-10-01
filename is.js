const is = {}
is.num = function(x){
    if (typeof x === "number") {
        return true;
    }
        return false
}

is.nan = function(x){
    if (is.num(x)) {
        return false;
    }
        return true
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
    if (typeof x === "object") {

        return true;
    }
    return false
}

is.obj = function(x){
    if (typeof x === "object" || x === null) {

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
    if (typeof x == true) {

        return true;
    }
    return false
}

is.falsy = function(x){
    if (typeof x == false) {

        return true;
    }
    return false
}

console.log(is.nan("NAN"))