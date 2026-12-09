import { useNavigate } from "react-router-dom";
import "./BuyActionWindow.css";
import { GeneralContext } from "./GeneralContext.jsx";
import { useContext, useState } from "react";
import { ClientServer } from '../ClientServer.js';


export const BuyActionWindow = ({ uid }) => {

    const [stockQuantity, setStockQuantity] = useState(1);
    const [stockPrice, setStockPrice] = useState(0.0);
    const [errorMessage, setErrorMessage] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);

    const router = useNavigate();

    const { closeBuyWindow } = useContext(GeneralContext);

    const handleBuyClick = async () => {
        if (!Number.isFinite(stockQuantity) || stockQuantity < 1) {
            setErrorMessage("Quantity must be at least 1.");
            return;
        }
        if (!Number.isFinite(stockPrice) || stockPrice <= 0) {
            setErrorMessage("Price must be greater than 0.");
            return;
        }

        setErrorMessage("");
        setIsSubmitting(true);
        try {
            await ClientServer.post("/newOrder", {
                name: uid,
                qty: stockQuantity,
                price: stockPrice,
                mode: "BUY"
            });
            closeBuyWindow();
            router("/Order");
        } catch (error) {
            setErrorMessage(
                error.response?.data?.message || "Failed to place order. Please try again."
            );
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleCancelClick = () => {
        closeBuyWindow();
    };

    return (
        <div className="container" id="buy-window">
            <div className="regular-order">
                <div className="inputs">
                    <fieldset>
                        <legend>Qty.</legend>
                        <input
                            type="number"
                            name="qty"
                            id="qty"
                            min="1"
                            value={stockQuantity}
                            onChange={(e) => setStockQuantity(Number(e.target.value))}
                        />
                    </fieldset>
                    <fieldset>
                        <legend>Price</legend>
                        <input
                            type="number"
                            name="price"
                            id="price"
                            min="0.05"
                            step="0.05"
                            value={stockPrice}
                            onChange={(e) => setStockPrice(Number(e.target.value))}
                        />
                    </fieldset>
                </div>
                {errorMessage && (
                    <p style={{ color: "#d9534f", fontSize: "0.85rem", marginTop: "0.5rem" }}>
                        {errorMessage}
                    </p>
                )}
            </div>
            <div className="buttons">
                <span>
                    Margin required ₹{((stockQuantity || 0) * (stockPrice || 0)).toFixed(2)}
                </span>
                <button
                    type="button"
                    className="btn btn-blue"
                    disabled={isSubmitting}
                    onClick={handleBuyClick}
                >
                    {isSubmitting ? "Placing..." : "Buy"}
                </button>
                <button
                    type="button"
                    className="btn btn-grey"
                    disabled={isSubmitting}
                    onClick={handleCancelClick}
                >
                    Cancel
                </button>
            </div>
        </div>
    );
};
