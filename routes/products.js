import { Router } from "express";
import Product from "../models/Product.js";
const router = Router()


router.post("/",async (req,res) => {
    const {name,price,image,description} = req.body
    

    const product = await Product.create({
        name,
        price,
        image,
        description
    })

    res.json(product)
})


router.get('/',async (req,res) => {
    const products = await Product.find()
    res.json(products)
})

export default router