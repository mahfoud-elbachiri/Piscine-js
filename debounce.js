function debounce(func, wait) {
    let x

    return (...args) => {

        clearTimeout(x)

        x = setTimeout(() => {

            func(...args)

        }, wait)
    }
}



function opDebounce(func, wait, option = { leading: false }) {


    let x

    return (...args) => {

        if (option.leading && !x) {

            func(...args)
        }


        clearTimeout(x)

        x = setTimeout(() => {

            func(...args)

        }, wait)
    }


}
/* 

let arr = []
let x = []
function t() {

    arr.push('1')
    console.log(arr);


}


opDebounce(t, 1000)
 */