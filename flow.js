function flow(arr) {
    return (...args) => {
        let x = arr[0](...args)
        for (const i of arr) {
            x = i(x)
        }

        return x         
    }
}
