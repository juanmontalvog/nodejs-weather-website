const request = require('request')

const geocode = (address, callback) => {
    const url = 'http://api.weatherstack.com/current?access_key=d529a5baf4b9865e2407431fa5728233&query=' + encodeURIComponent(address)
    request({url, json: true}, (error, response) => {
        if(error) {
            callback('There was an error with the second request', undefined)
        } else if (response.body.location === undefined) {
            callback('There are no results for your location', undefined)
        } else {
            const {lat, lon} = response.body.location
            callback(undefined, address + ' - Latitude = ' + lat  + ' Longitude = ' + lon)
        }
    }
)
}

const weather = (address, callback) => {
    const url = 'http://api.weatherstack.com/current?access_key=d529a5baf4b9865e2407431fa5728233&query=' + encodeURIComponent(address)
    request({url, json: true}, (error, response) => {
        if(error) {
            callback('There was an error with the second request', undefined)
        } else if (response.body.location === undefined) {
            callback('There are no results for your location', undefined)
        } else {
            const {temperature, precip} = response.body.current
            const {lat, lon} = response.body.location
            callback(undefined, {
                                    address,
                                    description: response.body.current.weather_descriptions[0],
                                    temperature,
                                    precip,
                                    lat, 
                                    lon})
        }
    }
)
}

module.exports = {
    geocode: geocode,
    weather: weather
}