import { useEffect } from "react";
import App from "./App.jsx";
import Funds from "./Funds.jsx";
import Holdings from "./Holdings.jsx";
import Order from "./Order.jsx";
import Positions from "./Positions.jsx";
import Summary from "./Summary.jsx";
import WatchList from "./WatchList.jsx";
import { Routes, Route } from "react-router-dom";
import { GeneralContextProvider } from "./GeneralContext.jsx";
import { ClientServer } from "../ClientServer.js";

function Logout() {
    useEffect(() => {
        const performLogout = async () => {
            try {
                await ClientServer.post("/logout");
            } catch {
                // Proceed to login page even if logout request fails
            } finally {
                const loginUrl =
                    (import.meta.env && import.meta.env.VITE_LOGIN_URL) ||
                    "https://stock-trading-nwil.vercel.app/login";
                window.location.href = loginUrl;
            }
        };
        performLogout();
    }, []);

    return <div style={{ padding: "2rem", textAlign: "center" }}>Logging out...</div>;
}

export default function Dashboard() {
    return (
        <div className="dashboard-container">
            <GeneralContextProvider>
                <WatchList />
            </GeneralContextProvider>
            <div className="content">
                <Routes>
                    <Route path="/" element={<Summary />} />
                    <Route path="/Order" element={<Order />} />
                    <Route path="/Holdings" element={<Holdings />} />
                    <Route path="/funds" element={<Funds />} />
                    <Route path="/Positions" element={<Positions />} />
                    <Route path="/App" element={<App />} />
                    <Route path="/logout" element={<Logout />} />
                    <Route path="*" element={<Summary />} />
                </Routes>
            </div>
        </div>
    );
}
