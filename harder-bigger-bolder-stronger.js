export const generateLetters = () => {
    const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
    let size = 11

    for (let i = 0; i < 120; i++) {
        let x = document.createElement('div')
       
        /* Object.assign(x.style, {
            width: '200px',
            height: '200px',
            color: 'Black',
            backgroundColor: "Yellow",

        }) */

        x.innerHTML = characters.charAt(Math.floor(Math.random() * 26))
        x.style.fontSize = `${size}px`

        x.style.fontWeight = `300`

        if (i >= 40) {
            x.style.fontWeight = `400`
        } 
        if (i >= 80) {
            x.style.fontWeight = `600`
        }

        document.body.append(x)
        size++
    }


} 