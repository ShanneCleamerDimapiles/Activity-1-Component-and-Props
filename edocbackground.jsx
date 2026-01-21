function edocbackground({elementary,elementaryYear,juniorHigh,juniorHighYear,seniorHigh,seniorHighYear,college,collegeYear}) {
  

  return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-black p-6">
      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl rounded-2xl p-8 w-full max-w-md text-white">
        
       
        <div className="absolute -inset-1 bg-gradient-to-r from-purple-500 via-pink-500 to-indigo-500 opacity-30 blur-xl rounded-2xl"></div>

        <div className="relative">
          <h1 className="text-3xl font-extrabold text-center mb-8 tracking-wide">
             Educational Background
          </h1>

          <div className="space-y-5">
            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Elementary</p>
              <p className="text-sm">
                {elementary}
                <span className="text-gray-300"> ({elementaryYear})</span>
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Junior High School</p>
              <p className="text-sm">
                {juniorHigh}
                <span className="text-gray-300"> ({juniorHighYear})</span>
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">Senior High School</p>
              <p className="text-sm">
                {seniorHigh}
                <span className="text-gray-300"> ({seniorHighYear})</span>
              </p>
            </div>

            <div className="bg-white/10 rounded-xl p-4 hover:bg-white/20 transition">
              <p className="font-semibold text-purple-300">College</p>
              <p className="text-sm">
                {college}
                <span className="text-gray-300"> ({collegeYear})</span>
              </p>
            </div>
          </div>

        
        </div>
      </div>
    </div>
  );
}

export default edocbackground