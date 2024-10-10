function flow(arr) {
    return (...args) => {
        let x = arr[0](...args)
        for (const i of arr) {
            x = arr[i](x)
        }

        return x         
    }
}
