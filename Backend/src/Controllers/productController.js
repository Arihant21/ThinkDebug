import Product from '../Models/Product.js';

// Create a new product
export const createProduct = async (req, res) => {
    try {
        const { name, description, price, images } = req.body;
        const sellerId = req.user._id; // Assuming user is authenticated and user ID is available in req.user
        const newProduct = new Product({
            name,
            description,    
            price,
            images,
            sellerId,
        });await newProduct.save();
        res.status(201).json(newProduct);
    } catch (error) {
        res.status(500).json({ message: 'Error creating product', error });
    }
};