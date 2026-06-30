export default function Favorites() {
  return (
    <div className="text-center mt-10 pb-2">
      <p className="text-2xl font-bold">Aww ..Snap. Your wish list is empty!</p>
      <div className="text-center pb-5">
        <p className="text-1xl ">Check out our latest arrivals and stay up to date with our latest styles!</p>
      </div>
      <div className="items-center justify-center pb-10">
        <button className="w-125  h-10 bg-black text-white px-4 py-2 rounded-md hover:bg-gray-800">
          Start Shopping
        </button>
      </div>
    </div>

  );
}