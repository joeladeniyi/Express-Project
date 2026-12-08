const express = require('express')
const products =[{
    id : 1,
    name : 'yam'
},
{
    id: 2,
    name : 'beans'
},
{
    id : 3,
    name : "beevil"
},
{
    id : 4,
    name : "rice"
},
{
    id : 5,
    name : "millet"
}
]
const getallproducts = (req, res) =>{
    const allproduct = products.map((product)=> {
       const {id, name} = product
        return `<h1> ${id} </h1>  <h2> ${name} </h2>`
    })
    res.json(allproduct)
}

const createproduct = (req, res) =>{
    const {name} = req.body

    if(!name){
       return res.status(301).send('kindly provide product name')
    } 
    res.status(201).json({success:true, data : [...products, name]})
}
const updateproduct = (req, res) =>{
    const {id} = req.params
    const {name} = req.body
     const singleproduct = products.find((product)=> 
     product.id === Number(id)
    )
    if(!singleproduct){
            console.log(singleproduct)
        return res.status(404).send('Product does not exist')
    }
    const newproducts = products.map((product)=>{
        if(product.id === Number(id)){
            product.name = name
        }
        return product
    })
    res.status(201).json({success:true, data : [ newproducts]})
}

const deleteproduct = (req, res) =>{
    const {id} = req.params
     const singleproduct = products.find((product)=> 
     product.id === Number(id)
    )
    if(!singleproduct){
            console.log(singleproduct)
        return res.status(404).send('Product does not exist')
    }
    let newproducts = products.filter((product)=>{
        product.id ==  Number(id)
        
    })
    console.log(newproducts)
   return res.status(201).json({success:true, data : [ newproducts]})
}
const getsingleproduct = (req, res) =>{
    const {id} = req.params
    const singleproduct = products.find((product)=> 
     product.id === Number(id)
    )
    if(!singleproduct){
            console.log(singleproduct)
        return res.status(404).send('Product does not exist')
    }
      console.log(singleproduct)
   return res.json(singleproduct)
}
module.exports={
    createproduct, updateproduct,deleteproduct,getallproducts, getsingleproduct
}