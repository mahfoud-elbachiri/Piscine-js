export const compose = () => {

    document.onkeydown = function (clicked) {

        var k = clicked.key
        if (k.match(/[a-z]/)) {
            if (k === 'Escape') {
                document.querySelectorAll('div').forEach((x) => x.remove())
            } 
            if (k === 'Backspace') {
                let x = document.querySelectorAll('div')
                x[x.length-1].remove()
            } 
            if (k != 'Backspace' && k != 'Escape') {
            console.log(k);
            let d = document.createElement('div')
            d.className = 'note'

            d.style.height = window.screen.height
            d.textContent = k
            d.style.background = RGBcolor();
            document.body.append(d)
        }
    }

}
}


function RGBcolor() {
    var R = Math.floor(Math.random() * 100);
    var G = Math.floor(Math.random() * 120);
    var B = Math.floor(Math.random() * 120);
    var randomcolor = "rgb(" + R + "," + G + "," + B + ")";
    return randomcolor
}