import { styles } from "./pimp-my-style.data.js"

let count = 0
export const pimp = () => {
    let style = styles

    let button = document.querySelector('button')
    if (count === style.length) {
        button.classList.toggle('unpimp')
        
    } 

    if (!button.classList.contains('unpimp')) {
        button.classList.add(style[count])
        console.log(style[count]);
        count++
    }else{
        if (count == 0) {
            button.classList.toggle('unpimp')
        button.classList.remove(style[count])
        }
        button.classList.remove(style[count])
        count--
    }



}