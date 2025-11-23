

export interface Berita {
    id: string;
    nama: string;
    tanggal?: string;
    isi: string;
    gambar?: string;
}
export const beritaList: Berita[] = [
    {
        id: '1',
        nama: 'Lets join Cooking Class',
        tanggal: '2025-18-11',
        gambar: "/img/bking.jpeg",
        isi: 'A cooking class is a hands-on learning activity designed to help participants understand ingredients, techniques, and the steps involved in preparing various dishes. In these classes, students not only learn the theory behind cooking but also practice directly under the guidance of experienced instructors.'
    },
    {
        id: '2',
        nama: 'Shahada bakery is open now!',
        tanggal: '2025-17-11',
        gambar: "/img/bakers.jpeg",
        isi: 'Ini adalah isi dari berita kedua.'
    },
     {
        id: '3',
        nama: 'Lets meet with our new chef, Jenifer!',
        tanggal: '2024-19-11',
        gambar: "/img/profileee.jpeg",
        isi: 'Ini adalah isi dari berita ketiga.'
    },
]