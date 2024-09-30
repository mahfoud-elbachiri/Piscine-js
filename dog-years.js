function dogYears(Planet, YearsInSecond ){
    const Planets = {
        earth: 1.0,
        mercury : 0.2408467,
        venus : 0.2408467,
        mars : 1.8808158,
        jupiter : 11.862615,
        saturn : 29.447498,
        uranus : 84.016846,
        neptune : 164.79132,
    }
    const OneEarthYearInSec = 31557600
    var YearInEarth = (YearsInSecond / OneEarthYearInSec) * 7
    
    return Math.round(( YearInEarth * Planets[Planet])*100)/100
}