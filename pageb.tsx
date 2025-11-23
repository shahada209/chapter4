import Image from "next/image";
import Link from "next/link";
import { beritaList } from "@/data/berita";


export default function BeritaPage() {
return (
<div className="min-h-screen bg-[#E6D3B3] pb-20">
<div className="text-center pt-20">
<h1 className="text-[#4E342E] text-5xl font-bold mb-5">Find Your Recipes!</h1>
<div className="flex justify-center gap-3">
<button className="bg-white text-black px-6 py-2 rounded-md font-semibold shadow-md">
Whats New?
</button>
</div>
</div>


<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 px-10 mt-16">
{beritaList.map((berita) => (
<Link
key={berita.id}
href={`/berita/${berita.id}`}
className="bg-white p-4 rounded-xl shadow-lg transform -rotate-2 hover:rotate-0 transition duration-300"
>
<div>
<div className="w-full h-64 rounded-lg mb-3 overflow-hidden">
{berita.gambar ? (
<Image
src={berita.gambar}
alt={berita.nama}
width={600}
height={400}
className="object-cover w-full h-full"
/>
) : (
<div className="w-full h-full bg-gray-200 flex items-center justify-center text-gray-600">
Foto Belum Tersedia
</div>
)}
</div>


<div className="text-sm text-gray-800">News</div>
<h3 className="font-bold text-lg text-[#4E342E]">{berita.nama}</h3>


{berita.tanggal && (
<p className="text-xs text-[#4E342E] mt-1">{berita.tanggal}</p>
)}
</div>
</Link>
))}
</div>
</div>
);
}