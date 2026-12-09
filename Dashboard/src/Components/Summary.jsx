import { useEffect, useMemo, useState } from "react";
import { ClientServer } from "../ClientServer.js";

const formatINR = (amount) =>
    Number(amount || 0).toLocaleString("en-IN", {
        style: "currency",
        currency: "INR",
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    });

export default function Summary() {
    const [holdings, setHoldings] = useState([]);

    useEffect(() => {
        const fetchHoldings = async () => {
            try {
                const response = await ClientServer.get("/allHoldings");
                setHoldings(Array.isArray(response.data) ? response.data : []);
            } catch {
                // Keep empty fallback metrics if request fails
            }
        };
        fetchHoldings();
    }, []);

    const { totalInvestment, currentValue, totalPL, plPercentage, isProfit } = useMemo(() => {
        const investment = holdings.reduce(
            (acc, stock) => acc + (Number(stock.avg) || 0) * (Number(stock.qty) || 0),
            0
        );
        const value = holdings.reduce(
            (acc, stock) => acc + (Number(stock.price) || 0) * (Number(stock.qty) || 0),
            0
        );
        const pl = value - investment;
        const pct = investment > 0 ? (pl / investment) * 100 : 0;
        return {
            totalInvestment: investment,
            currentValue: value,
            totalPL: pl,
            plPercentage: pct,
            isProfit: pl >= 0,
        };
    }, [holdings]);

    return (
        <div className="summary-page">

            {/* Page Header */}
            <div className="summary-header">
                <div>
                    <h1>Good morning, User 👋</h1>
                    <p>Here's your portfolio overview for today.</p>
                </div>

                <div className="market-status">
                    <span className="status-dot"></span>
                    Market overview
                </div>
            </div>

            {/* Equity Section */}
            <section className="summary-section">

                <div className="section-heading">
                    <div>
                        <h2>Equity</h2>
                        <p>Your account balance and available funds</p>
                    </div>
                </div>

                <div className="summary-grid">

                    {/* Available Balance */}
                    <div className="summary-card balance-card">
                        <div className="card-label">
                            Available margin
                        </div>

                        <h3>₹3,740.00</h3>

                        <div className="card-footer">
                            <span className="card-icon">₹</span>
                            <span>Ready to invest</span>
                        </div>
                    </div>

                    {/* Opening Balance */}
                    <div className="summary-card">
                        <div className="card-label">
                            Opening balance
                        </div>

                        <h3>₹3,740.00</h3>

                        <div className="card-footer">
                            <span>Today's starting balance</span>
                        </div>
                    </div>

                    {/* Used Margin */}
                    <div className="summary-card">
                        <div className="card-label">
                            Margins used
                        </div>

                        <h3>₹0.00</h3>

                        <div className="card-footer">
                            <span className="neutral-badge">
                                0% utilized
                            </span>
                        </div>
                    </div>

                </div>
            </section>

            {/* Holdings Section */}
            <section className="summary-section">

                <div className="section-heading">
                    <div>
                        <h2>Holdings</h2>
                        <p>Your long-term investment portfolio</p>
                    </div>

                    <span className="holdings-count">
                        {holdings.length} {holdings.length === 1 ? "Stock" : "Stocks"}
                    </span>
                </div>

                <div className="summary-grid">

                    {/* Total P&L */}
                    <div className="summary-card pnl-card">
                        <div className="card-label">
                            Total P&L
                        </div>

                        <h3 className={isProfit ? "profit" : "loss"}>
                            {isProfit ? "+" : "-"}{formatINR(Math.abs(totalPL))}
                        </h3>

                        <span className={isProfit ? "profit-badge" : "loss-badge"}>
                            {isProfit ? "↗ +" : "↘ "}{plPercentage.toFixed(2)}%
                        </span>
                    </div>

                    {/* Current Value */}
                    <div className="summary-card">
                        <div className="card-label">
                            Current value
                        </div>

                        <h3>{formatINR(currentValue)}</h3>

                        <div className="card-footer">
                            <span>Market value of holdings</span>
                        </div>
                    </div>

                    {/* Investment */}
                    <div className="summary-card">
                        <div className="card-label">
                            Total investment
                        </div>

                        <h3>{formatINR(totalInvestment)}</h3>

                        <div className="card-footer">
                            <span>Amount invested</span>
                        </div>
                    </div>

                </div>
            </section>

            {/* Portfolio Insight */}
            <section className="portfolio-insight">

                <div className="insight-icon">
                    {isProfit ? "↗" : "↘"}
                </div>

                <div>
                    <h3>
                        {holdings.length === 0
                            ? "No holdings yet"
                            : isProfit
                                ? "Your portfolio is in profit!"
                                : "Your portfolio is currently in loss"}
                    </h3>
                    <p>
                        {holdings.length === 0 ? (
                            "Place a BUY order from the watchlist to build your portfolio."
                        ) : (
                            <>
                                Your holdings have generated a return of
                                <strong> {plPercentage.toFixed(2)}% </strong>
                                on your total investment.
                            </>
                        )}
                    </p>
                </div>

            </section>

        </div>
    );
}
