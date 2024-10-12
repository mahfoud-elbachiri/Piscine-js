import { colors } from "./fifty-shades-of-cold.data.js"


export const generateClasses = () => {
    const theHead = document.head
    let style = document.createElement('style')
    for (const color of colors) {

        // style.className = `${color}`
        // style.classList.add(`${color}`)
        style.append(`.${color} { background: ${color};}`)
    }

    theHead.append(style)
}


export const generateColdShades = () => {
    const theBody = document.body
    for (const color of colors) {

        if (color.includes('aqua') || color.includes('blue') || color.includes('turquoise') || color.includes('green') ||
            color.includes('cyan') || color.includes('navy') || color.includes('purple')) {
            let div = document.createElement('div')
            div.className = `${color}`
            //div.style.background = `${color}`
            div.innerHTML = color
            theBody.append(div)
        }
    }
}


export const choseShade = (shade) => {
   
    const theBody = document.body

    let div = theBody.querySelectorAll('div')

    console.log(shade);
    for (const d of div) {
            d.className = shade  
    }

}