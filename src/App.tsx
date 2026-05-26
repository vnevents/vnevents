import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Routes, Route } from "react-router-dom";
import SiteLayout from "@/components/SiteLayout";
import Index from "@/routes/index";
import About from "@/routes/about";
import Services from "@/routes/services";
import ServiceDetail from "@/routes/services.$slug";
import Gallery from "@/routes/gallery";
import Contact from "@/routes/contact";
import NotFound from "@/routes/not-found";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route element={<SiteLayout />}>
          <Route index element={<Index />} />
          <Route path="about" element={<About />} />
          <Route path="services" element={<Services />} />
          <Route path="services/:slug" element={<ServiceDetail />} />
          <Route path="gallery" element={<Gallery />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </QueryClientProvider>
  );
}
