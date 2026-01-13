console.log('Client side JS file is loaded')



const weatherForm = document.querySelector('form')
const search = document.querySelector('input')
const msg1 = document.querySelector('#location')
const description = document.querySelector('#description')

weatherForm.addEventListener('submit', (event) => {
    event.preventDefault()
    const address = search.value

    fetch('http://api.weatherstack.com/current?access_key=d529a5baf4b9865e2407431fa5728233&query='+ address).then((response) => {
    response.json().then((data) => {

        if (data.error) {
            msg1.textContent = 'There was an error with your location, please validate the address provided'
        }
        else {
            msg1.textContent = 'Your address : ' + data.location.name + ',' + data.location.country
            description.textContent = data.current.weather_descriptions[0]
        }
    })
    })

})