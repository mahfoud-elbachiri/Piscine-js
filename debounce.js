function debounce(func, wait) {
    let x = setTimeout(() => {
        func()
        clearTimeout(x)
    }, wait)
   

}



function opDebounce(func, wait, leading = false) {
    if (leading) {
        func()
    } else (setTimeout(() => {
        func()
        clearTimeout(x)
    }, wait))
}



/*  let arr = []
 let x = 0
function t() {

    x = arr.push('1')
    console.log('2');
    
}
console.log(x);

opDebounce(t, 1000, false)
  */