function dogYears(Planet, YearsInSecond ){
    const Planets = {
        earth: 1.0,
        mercury : 0.2408467,
        venus : 0.61519726,
        mars : 1.8808158,
        jupiter : 11.862615,
        saturn : 29.447498,
        uranus : 84.016846,
        neptune : 164.79132,
    }
    const OneEarthYearInSec = 31557600 / 7
    var YearInEarth = (YearsInSecond / OneEarthYearInSec)
    
    return Math.round(( YearInEarth / Planets[Planet])*100)/100 
}

console['log'](dogYears('mercury', 2134835688))
console['log'](dogYears('venus', 189839836))