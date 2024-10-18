function throttle(func, delay) {
    let timer
    let wait = false
    var hold

    return (...args) => {

        if (wait) {
            setTimeout(func, delay)
            hold = args
            wait = false
        }
        func(...args)
        wait = true
    }
}

