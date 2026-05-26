import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout";
import Home from "./routes/Home";
import Tour from "./routes/Tour";
import Timeline from "./routes/Timeline";
import Map from "./routes/Map";
import Explorer from "./routes/Explorer";
import ProvisionDetail from "./routes/ProvisionDetail";
import Sources from "./routes/Sources";
import About from "./routes/About";
import NotFound from "./routes/NotFound";

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/tour" element={<Tour />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/map" element={<Map />} />
        <Route path="/explorer" element={<Explorer />} />
        <Route path="/explorer/:sectionId" element={<ProvisionDetail />} />
        <Route path="/sources" element={<Sources />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </Layout>
  );
}
