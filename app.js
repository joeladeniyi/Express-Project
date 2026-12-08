const express = require('express')

app = express()
const product = require('./products')
app.use(express.json())
app.use(express.urlencoded({extended:true}))
app.use('/productapi', product)
app.listen(5000, ()=> {
    console.log ('server is listening on port 5000')
})

const logger =((req, res, next)=> {
    const {user} = req.query
    if(user !== 'femi'){
       return res.status(200).send('Unauthorized user')
    }
    next()
})
app.get('/', (req, res) =>{
    res.send('server listening on port 5000')
})
