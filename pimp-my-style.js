import { styles } from "./pimp-my-style.data.js"

let count = 0


export const pimp = () => {


    let button = document.querySelector('button')

    if (!button.classList.contains('unpimp')) {
        button.classList.add(styles[count])
        console.log(styles[count]);
        count++
    } else {
        if (count === 0) {
            button.classList.toggle('unpimp')
            button.classList.remove(styles[count])
        } else {

            button.classList.remove(styles[count])
            count--
        }
    }
    if (count === styles.length) {
        button.classList.toggle('unpimp')

    }



}