export const getArchitects = () => {
    let Architect = [...document.getElementsByTagName('a')]
    let NonArchitect = [...document.getElementsByTagName('span')]



    return [Architect, NonArchitect]
}
export const getClassical = () => {
    let classical = [...document.querySelectorAll('a.classical')]
    let nonClassical = [...document.querySelectorAll('a:not(.classical)')]



    return [classical, nonClassical]
}
export const getActive = () => {
    let active = [...document.querySelectorAll('a.classical.active')]
    let nonActive = [...document.querySelectorAll('a.classical:not(.active)')]



    return [active, nonActive]
 }
export const getBonannoPisano = () => {
    let BonannoPisano = document.getElementById('BonannoPisano')
    let aca = [...document.querySelectorAll('a.classical.active:not(#BonannoPisano)')]



    return [BonannoPisano, aca]
 }
























