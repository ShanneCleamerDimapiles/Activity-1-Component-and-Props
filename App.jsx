import './App.css'
import './tailwind.css'
import EdocBackground from "./edocbackground";
import PersonalInfo from "./personalinfo";
function App() {
  

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black flex items-center justify-center p-6">
      <div className="w-full max-w-6xl space-y-8">


        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <PersonalInfo
            firstName="Shanne"
            middleName="Cleamer"
            lastName="Dimapiles"
            address="Brgy 7 Lumangbayan, Paluan, Occidental Mindoro"
            birthdate="January 08, 2005"
          />

          <EdocBackground
            elementary="Paluan Central School"
            elementaryYear="2016–2017"
            juniorHigh="Paluan National High School"
            juniorHighYear="2019–2020"
            seniorHigh="Paluan Senior High School"
            seniorHighYear="2022–2023"
            college="OMSC Mamburao Campus"
            collegeYear="2027–2028"
          />
        </div>
      </div>
    </div>
  );
}

export default App
