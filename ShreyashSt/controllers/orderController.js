const Order = require('../models/Order');
const Product = require('../models/Product');
const ErrorResponse = require('../utils/errorResponse');

// @desc    Create new order
// @route   POST /api/order/new
// @access  Private
exports.newOrder = async (req, res, next) => {
    try {
        const {
            orderItems,
            shippingInfo,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paymentInfo
        } = req.body;

        const order = await Order.create({
            orderItems,
            shippingInfo,
            itemsPrice,
            taxPrice,
            shippingPrice,
            totalPrice,
            paymentInfo,
            paidAt: Date.now(),
            user: req.user._id
        });

        res.status(200).json({
            success: true,
            order
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get single order
// @route   GET /api/order/:id
// @access  Private
exports.getSingleOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id).populate(
            'user',
            'name email'
        );

        if (!order) {
            return next(
                new ErrorResponse(`No order found with this ID: ${req.params.id}`, 404)
            );
        }

        res.status(200).json({
            success: true,
            order
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/me
// @access  Private
exports.myOrders = async (req, res, next) => {
    try {
        const orders = await Order.find({ user: req.user.id });

        res.status(200).json({
            success: true,
            orders
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Get all orders - ADMIN
// @route   GET /api/admin/orders/
// @access  Private/Admin
exports.allOrders = async (req, res, next) => {
    try {
        const orders = await Order.find();

        let totalAmount = 0;
        orders.forEach(order => {
            totalAmount += order.totalPrice;
        });

        res.status(200).json({
            success: true,
            totalAmount,
            orders
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Update / Process order - ADMIN
// @route   PUT /api/admin/order/:id
// @access  Private/Admin
exports.updateOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return next(new ErrorResponse('Order not found with this ID', 404));
        }

        if (order.orderStatus === 'Delivered') {
            return next(new ErrorResponse('You have already delivered this order', 400));
        }

        // Update product stock
        if (req.body.status === 'Delivered') {
            order.orderItems.forEach(async item => {
                await updateStock(item.product, item.quantity);
            });
        }

        order.orderStatus = req.body.status;
        order.deliveredAt = Date.now();

        await order.save({ validateBeforeSave: false });

        res.status(200).json({
            success: true
        });
    } catch (err) {
        next(err);
    }
};

// @desc    Delete order
// @route   DELETE /api/admin/order/:id
// @access  Private/Admin
exports.deleteOrder = async (req, res, next) => {
    try {
        const order = await Order.findById(req.params.id);

        if (!order) {
            return next(new ErrorResponse('Order not found with this ID', 404));
        }

        await order.remove();

        res.status(200).json({
            success: true
        });
    } catch (err) {
        next(err);
    }
};

// Update product stock after order is placed
async function updateStock(id, quantity) {
    const product = await Product.findById(id);
    product.stock = product.stock - quantity;
    await product.save({ validateBeforeSave: false });
}
