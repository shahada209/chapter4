import Sidebar from "@/components/Sidebar";

export default function Home() {
  return (
    <Sidebar title="">
      
      <div className="min-h-screen  bg-[#E8DCC3]">

        
        <div className="relative w-full h-full overflow-hidden rounded-b-xl shadow-lg mx-auto ">
          <img
            src="/img/bgg.jpeg"
            className="w-full h-full object-cover opacity-80"
          />

          
          <div className="absolute inset-0 bg-linear-to-b from-[#4E342E]/40 to-[#E8DCC3]/10"></div>

          
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-5">
            <h1 className="text-4xl md:text-5xl font-bold italic text-[#4E342E] drop-shadow-lg">
              Welcome To Shahada's Kitchen
            </h1>
            <p className="text-[#4E342E] mt-3 text-lg max-w-2xl">
              Want to try baking but still don't know how? Just look for the recipe in Shahada's kitchen!
            </p>
          </div>
        </div>

        
        <div className="max-w-6xl mx-auto p-6 mt-10 bg-[#5D4037] rounded-xl shadow-2xl">

          <h2 className="text-center text-3xl font-semibold text-[#E8DCC3] mb-8">
            Popular Recipes
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/img/cookies.jpeg" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#4E342E] mb-2">
                  Chocolate Chip Cookies
                </h3>
                <p className="text-gray-700 text-sm">
                  A classic American dessert with buttery flavor and rich chocolate chips. 🍪
                </p>
              </div>
            </div>

            
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/img/Lemon.jpeg" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#4E342E] mb-2">
                  Lemon Cake
                </h3>
                <p className="text-gray-700 text-sm">
                  Dense, flavorful lemon cake with soft texture and refreshing aroma. 🍋
                </p>
              </div>
            </div>

            
            <div className="bg-white rounded-xl overflow-hidden shadow-lg hover:scale-105 transition duration-300 cursor-pointer">
              <img src="/img/Bomboloni.jpeg" className="w-full h-48 object-cover" />
              <div className="p-4">
                <h3 className="text-xl font-bold text-[#4E342E] mb-2">
                  Bomboloni
                </h3>
                <p className="text-gray-700 text-sm">
                  Italian soft doughnuts with sweet fillings and sugar dusting. 🍩
                </p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </Sidebar>
  );
}
