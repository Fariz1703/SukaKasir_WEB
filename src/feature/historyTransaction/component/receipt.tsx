import './receipt.css'

function Receipt() {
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
                        TRXADA@8479281498731298
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Tanggal:
                    </div>
                    <div className='spacer'></div>
                    <div>
                        21/10/26 14:00:00
                    </div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                <div className='row'>
                    <div>
                        <div style={{ fontWeight: "var(--font-bold)" }}>
                            Teh Botol
                        </div>
                        <div>
                            2 x Rp 12.5000
                        </div>
                    </div>
                    <div className='spacer'></div>
                    <div style={{ fontWeight: "var(--font-bold)" }}>Rp 25.000</div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                <div className='row'>
                    <div>
                        Sub Total
                    </div>
                    <div className='spacer'></div>
                    <div>
                        Rp 10.000
                    </div>
                </div>
                <div className='row'>
                    <div className="type-h2" style={{ fontWeight: "var(--font-bold)" }}>
                        Total Akhir
                    </div>
                    <div className='spacer'></div>
                    <div className="type-h2">
                        Rp 10.000
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Bayar
                    </div>
                    <div className='spacer'></div>
                    <div>
                        Rp 10.000
                    </div>
                </div>
                <div className='row'>
                    <div>
                        Kembali
                    </div>
                    <div className='spacer'></div>
                    <div>
                        Rp 10.000
                    </div>
                </div>
                <div className='padding small'></div>
                <div className='divider-dashed-secondary'></div>
                <div className='padding small'></div>
                <div style={{textAlign:"center"}}>
                    <div className="type-h3" style={{fontWeight:"var(--font-bold)"}}>
                        * * * Terimakasih * * *
                    </div>
                    <div>
                        Barang yang telah dibeli tidak dapat ditukar/dikembalikan
                    </div>
                    <div style={{color:"var(--color-text-muted)"}}>Powered By SukaKasir</div>
                </div>
                <div className='padding'></div>
                <div className='divider-dashed'></div>
            </div>
        </div>
    )
}

export default Receipt