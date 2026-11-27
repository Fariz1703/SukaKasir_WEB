import "./ListItem.css"
import Test from "../../../assets/MoneyIcon.svg"
import CheckOutIcon from "../../../assets/CheckOutIcon.svg"

function ListItem() {
    return (
        <div className="listItem-container box-shadow">

            <div className="padding">
                            <div className="row">
                                <img src={CheckOutIcon} alt="" />  
                                <div>Daftar Produk Dibeli</div>
            </div>
                <table className="table">
                    <thead>
                        <tr>
                            <th>
                                Gambar
                            </th>
                            <th>
                                Item/SKU
                            </th>
                            <th>
                                Harga Satuan
                            </th>
                            <th>
                                QTY
                            </th>
                            <th className="right">
                                SubTotal
                            </th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td><img src={Test} alt="" /></td>
                            <td>121232132131</td>
                            <td className="type-mono">Rp 10.000</td>
                            <td>10</td>
                            <td className="right type-mono">RP 10.000</td>
                        </tr>
                        {/* {items.map((item) => (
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
                                    )} */}
                    </tbody>
                </table>
            </div>
        </div>
    )
}

export default ListItem