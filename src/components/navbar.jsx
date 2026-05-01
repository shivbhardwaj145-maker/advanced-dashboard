function Navbar() {
  return (
    <div className="bg-white p-5 rounded-xl shadow-md mb-6 flex justify-between">

      <h1 className="text-3xl font-bold">
        Advanced Dashboard
      </h1>

      <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">
        Logout
      </button>

    </div>
  );
}

export default Navbar;