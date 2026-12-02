import "./App.css"
import { Routes, Route } from "react-router-dom";
import HistoryTranscationPage from "../pages/HistoryTransactionPage/HistoryTransactionPage";
import ScanPage from "../pages/ScanPage/ScanPage";
import HomePage from "../pages/HomePage/HomePage";
import Sidebar from "../component/sidebar"

export default function App() {
  return (
    <>
      <div className="layout">
        <Sidebar />
        <main className="content">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/Scan" element={<ScanPage />} />
            <Route path="/history_transaction" element={<HistoryTranscationPage />} />
            <Route path="*" element={<h1>404 - Tidak ditemukan</h1>} />
          </Routes>
        </main>
      </div>
    </>
  );
}