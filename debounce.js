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
let arr = ['1', '2', '3', '4', '5']

let res = []

function t() {
    for (let i = 0; i < arr.length; i++) {
        res.push(arr[i])
        
    }
   
    console.log(res);


}


opDebounce(t, 1000, false)
  */