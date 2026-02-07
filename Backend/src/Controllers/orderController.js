import Order from '../Models/orderModel.js';
import Product from '../Models/productModel.js';
import mongoose from 'mongoose';

// Create a new order
export const placeOrder = async (req, res) => {
   const session = await mongoose.startSession();
    session.startTransaction();
    try {
        let totalPrice = 0;
        for (let item of req.body.items) {
            const product = await Product.findById(item.productId).session(session);
            if (product.stock < item.quantity) {
                product.stock -= item.quantity;
                await product.save({ session });
                totalPrice += product.price * item.quantity;
            }
        }
        const order = new Order.create([{
            userId: req.user._id,
            items: req.body.items,
            totalAmount: totalPrice,
        }], { session });
        await session.commitTransaction();
        res.status(201).json(order);
    } catch (error) {
        await session.abortTransaction();
        res.status(500).json({ message: 'Failed to place order', error });
    } finally {        session.endSession();
    }
};