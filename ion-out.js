function ionOut(str) {
    let regex = /[\w]+(t)(?=ion)/g
    const found = str.match(regex)

    if (found == null) {
        return []
    }
    return found


}