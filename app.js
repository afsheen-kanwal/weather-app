let getDiv = document.getElementById("parent")
let getSearch = document.getElementById('inp')
function search() {
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${getSearch.value}&units=metric&appid=56d67265e5fa2c9145cb3b032f6b3d46`)


        .then(function (data) {
            return data.json()
        })


        .then(function (data) {
            let weather = data.main
            getDiv.innerHTML = `
    
    <div>
    <p id="name">${data.name}</p>
    
    <p id="tem">Temperature:${weather.temp} °C 🌡️🌡️</p>
    <p class="set">⬆️${weather.temp_max} °C</p>
    <p class="set">⬇️${weather.temp_min} °C</p>
    
    <p class="net">Feels like:${weather.feels_like}°C</p>
    <p class="net">Humidity:${weather.humidity}%</p>

    
    </div>
    `
            getSearch.value = "";
        })


        .catch(function (err) {
            console.log(err)
        })


}

