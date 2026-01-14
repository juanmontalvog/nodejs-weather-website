const path = require('path')
const express = require('express')
const hbs = require('hbs')
const weatherFunctions = require('./utils/geocode.js')

console.log(__dirname)
console.log(path.join(__dirname, '../public'))
const viewPath = path.join(__dirname, '../public/templates/views')
const partialsPath = path.join(__dirname, '../public/templates/partials')

const app = express()
const port = process.env.PORT || 3000

const name = 'Juan Montalvo Godina'
const title = 'Weather JMG App'

// Setup handelbars engine and view location
app.set('view engine', 'hbs')
app.set('views',viewPath)
hbs.registerPartials(partialsPath)


// Setup static directory to serve
app.use(express.static(path.join(__dirname, '../public')))

app .get('', (req, res) => {
    res.render('index', {
        title,
        name
    })
})

app .get('/about', (req, res) => {
    res.render('about', {
        title,
        name
    })
})

app .get('/help', (req, res) => {
    res.render('help', {
        title,
        name,
        message: 'This is a dynamic help message generated'
    })
})

app .get('/weather', (req, res) => {
    if(!req.query.address) {
        return res.send({
        error: "You must provide an address to search weather for"
    })
    }

    weatherFunctions.weather(req.query.address, (error, data) => {
        if(error) {
            return res.send({
                error: "There was an error getting the weather data for that location, please check you provided a valid address"
        })
        }  
        else {
            res.send({
                address: data.address,
                description: data.description,
                temp: data.temperature,
                lat: data.lat,
                lon: data.lon
    })
        }
            
    })

    
})

app.get('/products', (req,res) => {
    if(!req.query.search) {
        return res.send({
        error: "You must provide a search term"
    })
    }

    console.log(req.query.search)
    res.send({
        products: []
    })
})

app.get('*', (req,res) => {
    res.render('404', {
        title,
        name,
        message: 'This is a dynamic help message generated'
    })
})

app.listen(port, () => {
    console.log('Server is up on port ' + port)
})