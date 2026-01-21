function personalinfo({firstName,lastName,middleName,address,birthdate}) {
  

  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-black p-6">
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md text-white">

      
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 opacity-30 blur-xl rounded-2xl"></div>

        <div className="relative">
          <h1 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
            Personal Information
          </h1>

          <div className="space-y-5">
            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">First Name:</p>
              <p className="text-sm">{firstName}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Middle Name:</p>
              <p className="text-sm">{middleName}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Last Name:</p>
              <p className="text-sm">{lastName}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Address:</p>
              <p className="text-sm">{address}</p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Birthdate:</p>
              <p className="text-sm">{birthdate}</p>
            </div>
          </div>

          
        </div>
      </div>
    </div>
  );
}

export default personalinfo