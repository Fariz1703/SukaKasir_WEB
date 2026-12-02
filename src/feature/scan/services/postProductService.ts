
export async function createProduct(data: FormData) {
    const res = await fetch(`https://suka-kasir-backend.vercel.app/web/api/products`, {
        method: "POST",
        body: data,
    });

    if (!res.ok) {
        throw new Error(`Gagal menyimpan produk (${res.status})`);
    }
    return res.json();
}