import "./HistoryTransaction.css";
import HistoryTransactionIcon from "../../../assets/HistoryTransactionIcon.svg"
import ArrowLeft from "../../../assets/ArrowLeftIcon.svg"
import type { Item } from "../types";
import { formatRupiah } from "../../../utils/FormatRupiah";

type Props = {
    items: Item[];
};

function HistoryTransaction({ 
    items 
}: Props) {
    return (
        <div className="container history-transaction">
            <div className="row">
                <img src={HistoryTransactionIcon} alt="" />
                <div className="type-body title">
                    Transaksi Terakhir
                </div>
                <div className="spacer"></div>
                <div className="type-body-sm open-history">Buka Semua Riwayat</div>
                <img src={ArrowLeft} alt="" />
            </div>
            <div className="gap history-transaction"></div>
            <table className="table">
                <thead>
                    <tr>
                        <th>
                            ID Transaksi
                        </th>
                        <th>
                            Waktu
                        </th>
                        <th>
                            Total Barang
                        </th>
                        <th>
                            Metode Pembayaran
                        </th>
                        <th className="right">
                            Total(Rp)
                        </th>
                    </tr>
                </thead>
                <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td className="id">
                                {item.id}
                            </td>
                            <td>
                                {item.time}
                            </td>
                            <td>
                                {item.total_item} Item
                            </td>
                            <td>
                                {item.payment_method}
                            </td>
                            <td className="right">
                                {formatRupiah(item.total_price)}
                            </td>
                        </tr>
                    )
                    )}
                </tbody>
            </table>
        </div>
    )
}

export default HistoryTransaction