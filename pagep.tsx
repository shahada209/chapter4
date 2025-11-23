import Image from "next/image";
import Link from "next/link";

export default function ProfilePage() {
  return (
    <div className="min-h-screen bg-[#E6D3B3] flex justify-center p-6">
      <div className="w-full max-w-9xl bg-[#4E342E] shadow rounded-lg overflow-hidden">

        <div className="relative h-10 w-full">
          
        </div>

       
        <div className="p-3 flex items-center gap-5">

          <div className="relative w-30 h-30 -mt-2 border-4 border-white rounded-full overflow-hidden shadow-lg">
            <img src="/img/profileee.jpeg" alt="profile" className="w-full h-full object-cover" />
          </div>
            <div className="flex flex-col">
            <h1 className="text-5xl font-semibold">Jennifer Katie</h1>
            <div className="text-sm text-blue-400">
              <a href="#" className="mr-3">989 followers</a>
              <a href="#">2 following</a>
            </div>
            </div>
          

          

          <button className="ml-150 bg-blue-400 text-white px-4 py-2 rounded-md hover:bg-blue-200 transition colors durations-300 ease-in-out">
            Save changes
          </button>
        </div>

        <hr />

      
        <div className="p-6">
          <h3 className="text-lg font-semibold mb-4">Personal details</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

            <div className="flex flex-col">
              <label className="text-sm mb-1">First name</label>
              <input
                type="text"
                placeholder="Please enter your name"
                className="border rounded-md p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-1">Last name</label>
              <input
                type="text"
                placeholder="Please enter your name"
                className="border rounded-md p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-1">Mobile number</label>
              <input
                type="text"
                placeholder="Please enter your phone number"
                className="border rounded-md p-2"
              />
            </div>

            <div className="flex flex-col">
              <label className="text-sm mb-1">Email ID</label>
              <input
                type="email"
                placeholder="Please enter email"
                className="border rounded-md p-2"
              />
            </div>

            <div className="flex flex-col md:col-span-2">
              <label className="text-sm mb-1">Linkdeln URL</label>
              <input
                type="text"
                placeholder="Please enter"
                className="border rounded-md p-2"
              />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}