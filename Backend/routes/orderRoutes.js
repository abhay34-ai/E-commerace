import express from 'express'
import isAuth from '../middleware/isAuth.js'
import {placeOrder,userOrders,updateStatus,allOrders} from '../controller/orderController.js'
import adminAuth from '../middleware/adminAuth.js'
const orderRoutes = express.Router()

//for User
orderRoutes.post("/placeorder",isAuth,placeOrder)
orderRoutes.post("/userorders",isAuth,userOrders)

 
orderRoutes.post("/list",adminAuth,allOrders)
orderRoutes.post("/status",adminAuth,updateStatus)


export default orderRoutes