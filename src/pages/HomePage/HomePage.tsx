import Header from "../../component/Header";
import InfoWidget from "../../feature/home/component/InfoWidget";
import HistoryTransaction from "../../feature/home/component/HistoryTransaction";
import SellingGraph from "../../feature/home/component/SellingGraph";




import TotelSellingIcon from "../../assets/TotalSellingIcon.svg";
import TotalIncomingGoodsIcon from "../../assets/TotalIncomingGoodsIcon.svg";
import StockDangerIcon from "../../assets/StockDangerIcon.svg";
import SalesProfitIcon from "../../assets/SalesProfit.svg";
import "./HomePage.css";

import type { Item } from "../../feature/home/types";
import type { Point } from "../../feature/home/types";

const items: Item[] = [
    { id: "#TRX-20241022-064", time: "09:15", total_item: 3, payment_method: "Cash", total_price: 54000 },
    { id: "#TRX-20241025-064", time: "09:42", total_item: 1, payment_method: "Cash", total_price: 18000 },
    { id: "#TRX-20241026-064", time: "10:05", total_item: 5, payment_method: "Cash", total_price: 112500 },
    { id: "#TRX-20241027-064", time: "10:30", total_item: 2, payment_method: "Cash", total_price: 36000 },
    { id: "#TRX-20241028-064", time: "11:10", total_item: 4, payment_method: "Cash", total_price: 87000 },
];

const data: Point[] = [
    { hour: "07:00", total: 20 },
    { hour: "08:00", total: 35 },
    { hour: "09:00", total: 50 },
    { hour: "10:00", total: 70 },
    { hour: "11:00", total: 95 },
    { hour: "12:00", total: 110 },
    { hour: "13:00", total: 100 },
    { hour: "14:00", total: 60 },
    { hour: "15:00", total: 40 },
    { hour: "16:00", total: 65 },
    { hour: "17:00", total: 85 },
    { hour: "18:00", total: 45 },
];


function HomePage() {
    return (
        <div className='background'>
            <Header></Header>
            <div className="padding">
                <div className="row ">
                    <InfoWidget title="Total Penjualanan Hari ini" content={<>Rp<br />1.000.000</>} icon={TotelSellingIcon} amount="64 Transaksi"></InfoWidget>
                    <InfoWidget title="Total Barang Masuk" content={<>Rp<br />1.000.000</>} icon={TotalIncomingGoodsIcon} amount="33 Transaksi"></InfoWidget>
                    <InfoWidget title="Laba Penjualanan" content={<>RP<br />1.000.000</>} icon={SalesProfitIcon} isGreen={true}></InfoWidget>
                    <InfoWidget title="Perlu Stock Item" content={<>6 SKU<br />Kritis</>} icon={StockDangerIcon} isGreen={false}></InfoWidget>
                </div>
                <HistoryTransaction items={items}/>
                <div>
                    <SellingGraph data={data}></SellingGraph>
                </div>
            </div>
        </div>
    )
}

export default HomePage