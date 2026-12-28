import { BrowserRouter, Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/home" element={<h1>Hello</h1>} />
      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;
