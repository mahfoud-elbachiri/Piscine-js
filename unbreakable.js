function split(str, sep) {
    var hold = [];

    if (sep.length == 0){
        for (var i = 0; i < str.length; i++){

            hold.push(str.charAt(i))
        }
        return hold
    }
    if (str.length == 0){
        hold.push('')
        return hold
    }
    var Arr = [];
    var j = 0;


    for (var i = 0; i < str.length; i++) {
        if (!Arr[j]){
            Arr[j] = '';
            
        } 
        if (str.substring(i, i+sep.length) == sep) {
            j++;
            i = i + sep.length-1
            continue
        } else {
            Arr[j] += str[i]; 
        }
    }
    if (str.substring(str.length - sep.length, str.lenght) == sep){
        Arr.push('')
    }
    return Arr;
}

function join(arr, sep){
    let hold = arr[0]
    for (var i = 1; i < arr.length; i++) {
        hold += sep + arr[i] 
    }
   
    return hold

}

// console.log(split('Riad', ''))