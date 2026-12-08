const express = require('express')
const router = express.Router()
const {getallproducts,getsingleproduct, createproduct,
    updateproduct,deleteproduct} 
= require('./controllers')

router.get('/products', getallproducts )

router.post('/products',createproduct )

router.put('/products/:id', updateproduct)
router.delete('/products/:id', deleteproduct)
router.get('/products/:id', getsingleproduct)

router.get('/products/v1/query', (req, res) =>{
    const {search, limit} = req.query
    let sortedproduct = [...products]
    
    if(search){
       const sortedproduct = products.filter((product)=> 
     product.name.startsWith(search)
    )     
        return res.status(404).send(sortedproduct)
    }
       if(limit){
       const sortedproduct = products.slice(0, Number(limit))
         
         res.status(404).send(sortedproduct)
    }
      console.log(sortedproduct)
   return res.json(sortedproduct)
})

module.exports = router