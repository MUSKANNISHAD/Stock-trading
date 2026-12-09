import { OrderModel } from "../model/OrderModel.js";

export const createOrder = async (req, res) => {
    const { name, qty, price, mode } = req.body || {};

    const trimmedName = typeof name === "string" ? name.trim() : "";
    const parsedQty = Number(qty);
    const parsedPrice = Number(price);

    if (
        !trimmedName ||
        !Number.isFinite(parsedQty) ||
        parsedQty < 1 ||
        !Number.isFinite(parsedPrice) ||
        parsedPrice <= 0 ||
        !["BUY", "SELL"].includes(mode)
    ) {
        return res.status(400).json({
            message: "Invalid order payload",
            error: "VALIDATION_ERROR"
        });
    }

    const newOrder = await OrderModel.create({
        name: trimmedName,
        qty: parsedQty,
        price: parsedPrice,
        mode
    });
    res.status(201).json(newOrder);
};

export const getAllOrders = async (req, res) => {
    res.json(await OrderModel.find({}));
};