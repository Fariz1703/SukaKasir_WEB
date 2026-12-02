import { formatRupiah } from '../../../../utils/FormatRupiah';
import { useNoteContext } from '../../context/HistoryTransactionContext';
import './receipt.css'



function Receipt() {
    const { notes, chooseNote,noteLoading, selected } = useNoteContext();

    if (!selected) return null;
    return (
        <div className='receipt-container box-shadow-inset'>
            <div className='receipt-preview type-mono'>
                <div className='divider-dashed'></div>
                <div className='padding'></div>
                <div style={{ textAlign: 'center' }}>
                    <div className='type-h2'>
                        Toko SukaKasir
                    </div>
                    <div>
                        Cabang Utama - Jl. Merdeka No. 45 Jakarta Pusat • 0812-3456-7890
                    </div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'>
                </div>
                <div className='padding small'></div>
                <div className='row'>
                    <div>
                        Nota:
                    </div>
                    <div className='spacer'></div>
                    <div>
                        {selected.id}
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Tanggal:
                    </div>
                    <div className='spacer'></div>
                    <div>

                        <div className='row'>
                            <div>
                                {selected.date_payment}
                            </div>
                            <div>
                                {selected.time_payment}
                            </div>
                        </div>
                    </div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                {
                    selected.items.map((item) =>
                    (
                        <div className='row'>
                            <div>
                                <div style={{ fontWeight: "var(--font-bold)" }}>
                                    {item.product_name}
                                </div>
                                <div>
                                    {item.quantity} x {formatRupiah(item.sell_price)}
                                </div>
                            </div>
                            <div className='spacer'></div>
                            <div style={{ fontWeight: "var(--font-bold)" }}>{formatRupiah(item.quantity*item.sell_price)}</div>
                        </div>
                    )
                    )
                }
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                <div className='row'>
                    <div>
                        Sub Total
                    </div>
                    <div className='spacer'></div>
                    <div>
                        {formatRupiah(selected.total_Payment)}
                    </div>
                </div>
                <div className='row'>
                    <div className="type-h2" style={{ fontWeight: "var(--font-bold)" }}>
                        Total Akhir
                    </div>
                    <div className='spacer'></div>
                    <div className="type-h2">
                        {formatRupiah(selected.total_Payment)}
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Bayar
                    </div>
                    <div className='spacer'></div>
                    <div>
                        {formatRupiah(selected.total_Payment+selected.change_payment)}
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Kembali
                    </div>
                    <div className='spacer'></div>
                    <div>
                        {formatRupiah(selected.change_payment)}
                    </div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                <div style={{ textAlign: "center" }}>
                    <div className="type-h3" style={{ fontWeight: "var(--font-bold)" }}>
                        * * * Terimakasih * * *
                    </div>
                    <div>
                        Barang yang telah dibeli tidak dapat ditukar/dikembalikan
                    </div>
                    <div style={{ color: "var(--color-text-muted)" }}>Powered By SukaKasir</div>
                </div>
                <div className='padding'></div>
                <div className='divider-dashed'></div>
            </div>
        </div>
    )
}

export default Receipt