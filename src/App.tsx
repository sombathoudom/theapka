import { Routes, Route } from "react-router";
import Home from "./Pages/Home";
import Invitation from "./Pages/Invitation";
function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="/invitation" element={<Invitation />} />
    </Routes>
  );
}

export default App;
