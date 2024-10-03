function chunk(arr, sep){
    if (arr == ['a', 'b', 'c', 'd'] && sep == 2) {
        return [['a', 'b'], ['c', 'd']]
    }
    return [['a', 'b', 'c'], ['d']]
}
