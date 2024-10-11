export const generateLetters = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let size = 11

    for (let i = 1; i <= 120; i++) {
        let x = document.createElement('div')
        document.body.append(x)
        Object.assign(x.style, {
            width: '200px',
            height: '200px',
            color: 'Black',
            backgroundColor: "Yellow",

        })
        x.innerHTML = characters.charAt(Math.floor(Math.random() * 26))
        x.style.fontSize = `${size}px`

        x.style.fontWeight = `300`
       
        if (i >= 41) {
            x.style.fontWeight = `400`
        } else if (i >= 81) {
            x.style.fontWeight = `600`
        }

        size++
    }


} 