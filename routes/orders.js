import express from 'express'
import {Router} from 'express'
import Order from '../models/Order.js'

const router = Router()


router.post('/',async (req,res) => {
    try {
        const {userId,items,total} = req.body
    
        const order = await Order.create({
            userId,
            items,
            total
        })
        res.status(201).json(order)
        
    } catch (error) {
        console.log(error)
        res.status(500).json({message: 'Error creating order', error: error.message})
    }
})


export default router
