import "./AddProductModal.css"
import { useState, useRef, useEffect, useMemo } from "react";
import type { Dispatch, SetStateAction } from "react";
import AddCartIcon from "../../../../assets/AddCartIcon.svg"
import UploadIcon from "../../../../assets/UploadIcon.svg"
import CameraIcon from "../../../../assets/CameraIcon.svg"
import TrashIcon from "../../../../assets/TrashIcon.svg?react"
import AppButton from "../../../../component/AppButton";
import type { Categories, Units } from "../../types";
import Spinner from "../../../../component/spinner";
import { useCreateProduct } from "../../hooks/createProductHook";
import { formatRupiah } from "../../../../utils/FormatRupiah";

type AddProductModalPromps = {
    open: boolean
    close: Dispatch<SetStateAction<boolean>>
    categories: Categories
    units: Units
    categoryLoading?: boolean
    unitLoading?: boolean
}



function AddProductModal({ open, close, categories, units, categoryLoading, unitLoading }: AddProductModalPromps) {




    const { mutate, isPending } = useCreateProduct();


    const [file, setFile] = useState<File | null>(null);
    const fileInputRef = useRef<HTMLInputElement>(null);


     const previewUrl = useMemo(() => (file ? URL.createObjectURL(file) : null), [file]);

    useEffect(() => {
        return () => {
            if (previewUrl) URL.revokeObjectURL(previewUrl);
        };
    }, [previewUrl]);


    const [form, setForm] = useState({
        sku: "",
        nama: "",
        kategori: "",
        unit: "",
        hargaBeli: "",
        hargaJual: "",
    });

    function removeFile() {
        setFile(null);
        if (fileInputRef.current) fileInputRef.current.value = "";
    }

    function handleSubmit() {
        const errors: string[] = [];

        if (!form.sku.trim()) errors.push("Kode SKU");
        if (!form.nama.trim()) errors.push("Nama Produk");
        if (!form.kategori) errors.push("Kategori");
        if (!form.unit) errors.push("Satuan Unit");
        if (!form.hargaJual || Number(form.hargaJual) <= 0) errors.push("Harga Jual");
        if (!file) errors.push("Foto Produk");

        if (errors.length > 0) {
            alert(`Data berikut belum diisi:\n- ${errors.join("\n- ")}`);
            return;
        }

        const data = new FormData();
        data.append("name", form.nama);
        data.append("category_id", form.kategori);
        data.append("unit_id", form.unit);
        data.append("sku", form.sku);
        data.append("unit_size", form.unit);
        data.append("sell_price", form.hargaJual);
        data.append("upload_file", file!);

        mutate(data, { onSuccess: () => close(false) });
    }
    function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
        const { name, value } = e.target;
        setForm((prev) => ({ ...prev, [name]: value }));
    }


    function handlePriceChange(e: React.ChangeEvent<HTMLInputElement>) {
        const digits = e.target.value.replace(/\D/g, "");
        setForm((prev) => ({ ...prev, hargaJual: digits }));
    }

    if (!open) return null

    return (
        <div className="modal-overlay">
            <div className="modal">
                <div className="modal-body">
                    <div className="row">
                        <img src={AddCartIcon}></img>
                        <div>
                            <div className="type-h3">Tambah Produk Baru</div>
                            <div className="type-body-sm" style={{ fontWeight: "var(--font-thin)" }}>Menambah produk baru ke dalam sistem</div>
                        </div>
                        <div className="spacer"></div>
                        <AppButton
                            shrink={true}
                            app="critical"
                            onClick={() => { close(false) }}
                            children={
                                <div className="type-body">Batal</div>
                            }></AppButton>

                    </div>
                    <div className="divider" style={{ margin: 16 }}></div>
                    <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Foto Produk<span className="required">*</span></div>
                    <div className="container input">
                        <div>
                            <div className="row" style={{ alignItems: "start" }}>
                                <div className="photoplace">
                                    <img src={file ? URL.createObjectURL(file) : undefined} alt="" />
                                </div>

                                <div>
                                    <div className="row">
                                        <div>
                                            <div style={{ height: 4 }}></div>
                                            <input
                                                ref={fileInputRef}
                                                type="file"
                                                accept="image/png,image/jpeg"
                                                hidden
                                                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                                            />
                                            <AppButton
                                                shrink={true}
                                                onClick={() => fileInputRef.current?.click()}
                                                children={
                                                    <div className="row">
                                                        <img src={UploadIcon} alt="" />
                                                        <div className="type-body-sm">Unggah Foto</div>
                                                    </div>
                                                }
                                            />
                                        </div>
                                        <div>
                                            <div style={{ height: 4 }}></div>
                                            <AppButton
                                                shrink={true}
                                                app="info"
                                                children={
                                                    <div className="row">
                                                        <img src={CameraIcon} alt="" />
                                                        <div className="type-body-sm">Buka Kamera</div>
                                                    </div>
                                                }
                                            ></AppButton>
                                        </div>
                                        <div>
                                            <div style={{ height: 4 }}></div>
                                            <AppButton
                                                onClick={removeFile}
                                                shrink={true}
                                                app="critical"
                                                children={
                                                    <div className="row">
                                                        <TrashIcon></TrashIcon>
                                                        <div className="type-body-sm">Hapus</div>
                                                    </div>
                                                }
                                            ></AppButton>
                                        </div>
                                        <div className="spacer"></div>
                                        <div className="type-body-sm" style={{ fontWeight: "var(--font-thin)" }}>PNG, JPG maks. 2MB </div>
                                    </div>
                                    <div className="spacer"></div>
                                    <div className="type-body-sm" style={{ fontWeight: "var(--font-thin)" }} >Rekomendasi rasio 1:1 (min. 400x400 px) dengan latar belakang polos agar katalog kasir
                                        tampil jernih.</div>
                                </div>
                            </div>
                        </div>

                    </div>
                    <div style={{ height: 16 }}></div>
                    <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Kode SKU<span className="required">*</span></div>
                    <input name="sku" onChange={handleChange} className="container input type-body" style={{ fontWeight: "var(--font-bold)" }} placeholder="Kode SKU"></input>
                    <div style={{ height: 16 }}></div>
                    <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Nama Produk Lengkap<span className="required">*</span></div>
                    <input name="nama" onChange={handleChange} className="container input type-body" style={{ width: "100%" }} placeholder="Nama Produk Lengkap"></input>
                    <div>
                        <div style={{ height: 16 }}></div>
                        <div className="row" style={{ display: "flex" }}>
                            <div className="spacer" style={{ height: "fit-content" }}>
                                <div className="row">
                                    <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Kategori Product<span className="required">*</span></div>
                                    {categoryLoading ? <Spinner></Spinner> : ""}
                                </div>
                                <select
                                    name="kategori"
                                    className="container type-body select category"
                                    value={form.kategori}
                                    disabled={categoryLoading}
                                    onChange={handleChange}
                                >
                                    <option value="" disabled>{categoryLoading ? "Memuat Kategori" : "Pilih Kategori"}</option>
                                    {categories.map((category) =>
                                        <option key={category.id} value={category.id}>{category.name}</option>
                                    )}
                                </select>
                            </div>
                            <div className="spacer" style={{ height: "fit-content" }}>
                                <div className="row">
                                    <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Satuan Unit<span className="required">*</span></div>
                                    {unitLoading ? <Spinner></Spinner> : ""}
                                </div>
                                <select
                                    name="unit"
                                    className="container type-body select category"
                                    value={form.unit}
                                    disabled={unitLoading}
                                    onChange={handleChange}
                                >
                                    <option value="" disabled>
                                        {unitLoading ? "Memuat Unit" : "Pilih Unit"}</option>
                                    {units.map((unit) =>
                                        <option key={unit.id} value={unit.id}>{unit.name}</option>
                                    )}
                                </select>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div style={{ height: 16 }}></div>
                        <div className="row" style={{ display: "flex" }}>
                            <div className="spacer" style={{ height: "fit-content" }}>
                                <div className="type-body-sm" style={{ fontWeight: "var(--font-semibold)" }}>Harga Jual<span className="required">*</span></div>
                                <input name="hargaJual"
                                    type="text"
                                    value={form.hargaJual ? formatRupiah(Number(form.hargaJual)) : ""} onChange={handlePriceChange} className="container input type-body" placeholder="Harga Jual">
                                </input>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="modal-footer ">
                    <div className="row">
                        <div className="spacer"></div>
                        <AppButton
                            onClick={handleSubmit}
                            shrink={true}
                            disable={isPending}
                            children={
                                <div className="type-body">{isPending ? <Spinner></Spinner> : "Simpan"}</div>
                            }></AppButton>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default AddProductModal