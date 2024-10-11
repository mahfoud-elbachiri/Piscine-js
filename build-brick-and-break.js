

export const build = (num) => {
    let i = 1
    if (i == 55) {
        return
    }


    let x = setInterval(() => {

        if (i == 55) {
            clearInterval(x)
            return
        }


        let brick = document.createElement('div');
        brick.id = `brick-${i}`

        brick.innerHTML = i

        document.body.append(brick)

        if (i % 3 == 2) {
            brick.dataset.foundation = 'true'
        }

        i++
    }, 100)



}


export const repair = (...ids) => {

    for (let i = 0; i < ids.length; i++) {
        let brick = document.getElementById(ids[i])


        if (brick.dataset.foundation === 'true') {
            brick.dataset.repaired = 'in progress'
            brick.style.color = 'Balck'
        } else {
            brick.dataset.repaired = 'true'

        }

    }
}


export const destroy = () => {

    let x = document.getElementsByTagName('div')

    x[x.length-1].remove()


}

