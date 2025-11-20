async function API() {
    
    const divResultElem= document.getElementById("result")
    const city =selecterElem.value
    console.log(city)
    const call = `https://api.weatherapi.com/v1/current.json?key=cd81c3462b434ed7ac704127252011&q=${city}&aqi=no`
    const response = await fetch(call); 
    const model = await response.json()
    const time=model.location.localtime.split(" ")[1];
    divResultElem.innerHTML= `<ul><li>Time: ${time}</li><li>Temp: ${model.current.temp_c} c&deg;</li><li>Wind Speed: ${model.current.wind_kph} kph</li></ul>`
}
const selecterElem =document.getElementById("city-name")
selecterElem.addEventListener("change",API)


API() 