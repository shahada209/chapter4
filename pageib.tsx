import { beritaList } from "@/data/berita";
import Image from "next/image";
import Link from "next/link";

type Props = Promise<{ id: string }>;

export default async function DetailBerita({ params }: { params: Props }) {
  const { id } = await params;
  const berita = beritaList.find((b) => b.id === id);

  if (!berita) {
    return (
      <div className="text-center text-red-600 text-xl font-semibold py-10">
        Berita tidak ditemukan.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#E8DCC3] pb-16">

      
      <div className="relative w-full h-[300px] overflow-hidden shadow-lg">
        <img
          src="/img/bking.jpeg"
          className="w-full h-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#4E342E]/40 to-[#E8DCC3]/10"></div>

        <h1 className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-4xl font-bold text-white drop-shadow-lg">
          {berita.nama}
        </h1>
      </div>

      
      <div className="max-w-4xl mx-auto mt-10 bg-white shadow-2xl p-8 rounded-xl">

        
        <h2 className="text-3xl font-bold text-[#4E342E] mb-4 text-center">
          {berita.nama}
        </h2>

        
        <div className="h-0.5 bg-[#4E342E]/40 w-32 mx-auto mb-6 rounded-full" />

        
        <p className="text-gray-800 leading-relaxed text-lg text-justify">
          {berita.isi}
        </p>

        
        <div className="text-center mt-10">
          <Link
            href="/berita"
            className="bg-[#4E342E] text-[#E8DCC3] px-6 py-2 rounded-lg shadow-md hover:bg-[#6D4C41] transition"
          >
            ← Kembali ke Daftar Berita
          </Link>
        </div>
      </div>
    </div>
  );
}
