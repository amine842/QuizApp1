import { Route, Routes } from "react-router-dom";
import Acceuill from "./components/acceuill";
import Quiz from "./components/quiz";
function App() {
  return (
    <div className="App">
      <Routes>
        <Route path="/acceuill" element={<Acceuill/>} />
        <Route path="/quiz/:id" element={<Quiz/>} />
      </Routes>
        
    </div>
  );
}

export default App;
