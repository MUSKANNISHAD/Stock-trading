import { useEffect, useState } from 'react';
import { ClientServer } from '../ClientServer.js';

export default function Positions() {
  const [allPositions, setAllPositions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPositions = async () => {
      try {
        const response = await ClientServer.get("/allPositions");
        setAllPositions(Array.isArray(response.data) ? response.data : []);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load positions.");
      } finally {
        setLoading(false);
      }
    };

    fetchPositions();
  }, []);

  if (loading) {
    return <p className="title">Loading positions...</p>;
  }

  if (error) {
    return <p className="title" style={{ color: "#d9534f" }}>{error}</p>;
  }

  return (
    <>
      <h3 className='title'>
        Positions({allPositions.length})
      </h3>

      {allPositions.length === 0 ? (
        <p>No open positions.</p>
      ) : (
        <div className='order-table'>
          <table>

            <thead>
              <tr>
                <th>Product</th>
                <th>Instrument</th>
                <th>Qty.</th>
                <th>Avg.</th>
                <th>LTP</th>
                <th>P&L</th>
                <th>Chg.</th>
              </tr>
            </thead>

            <tbody>
              {allPositions.map((stock) => {
                const qty = Number(stock.qty) || 0;
                const avg = Number(stock.avg) || 0;
                const price = Number(stock.price) || 0;
                const curValue = price * qty;
                const pnl = curValue - avg * qty;

                const isProfit = pnl >= 0.0;
                const profClass = isProfit ? "profit" : "loss";
                const dayClass = stock.isLoss ? "loss" : "profit";

                return (
                  <tr key={stock._id || `${stock.product}-${stock.name}`}>
                    <td>{stock.product}</td>

                    <td>{stock.name}</td>

                    <td>{qty}</td>

                    <td>{avg.toFixed(2)}</td>

                    <td>{price.toFixed(2)}</td>

                    <td className={profClass}>
                      {pnl.toFixed(2)}
                    </td>

                    <td className={dayClass}>
                      {stock.day}
                    </td>
                  </tr>
                );
              })}
            </tbody>

          </table>
        </div>
      )}
    </>
  );
}