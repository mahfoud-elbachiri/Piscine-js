function flow(arr) {
    for (let i = 0; i < arr.length; i++) {
         arr[i+2](arr[i+1](arr[i]))       
    }
}