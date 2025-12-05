import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import Vendors from "./pages/Vendors";
import Rfps from "./pages/Rfps";
import Proposals from "./pages/Proposals";
import Compare from "./pages/Compare";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route path="/" element={<Layout />}>
          <Route path="vendors" element={<Vendors />} />
          <Route path="rfps" element={<Rfps />} />
          <Route path="proposals" element={<Proposals />} />
          <Route path="compare" element={<Compare />} />
        </Route>

      </Routes>
    </BrowserRouter>
  );
}
