function debounce(func, wait) {
    let x

    return (...args) => {

        clearTimeout(x)

        x = setTimeout(() => {

            func(...args)

        }, wait)
    }
}



function opDebounce(func, wait, option = {}) {
    if (option.leading) {
        func()
    } else (setTimeout(() => {
        let x
        return (...args) => {

            clearTimeout(x)
    
            x = setTimeout(() => {
    
                func(...args)
    
            }, wait)
        }
    }, wait))
}


/* 
 let arr = []
let x = []
function t() {

    arr.push('1')
    console.log(arr);


}


debounce(t, 1000)
  */