import "./global.css";

import { Toaster } from "@/components/ui/toaster";
import { createRoot } from "react-dom/client";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Header from "@/components/Header";
import Navigation from "@/components/Navigation";
import Index from "./pages/Index";
import Religion from "./pages/Religion";
import QuranReader from "./pages/QuranReader";
import Culture from "./pages/Culture";
import History from "./pages/History";
import Chatbot from "./pages/Chatbot";
import Profile from "./pages/Profile";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const Layout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen bg-gradient-to-br from-background via-accent/20 to-secondary/30">
    <Header />
    <main className="pb-20">
      {children}
    </main>
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <Navigation />
    </div>
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Layout>
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/religion" element={<Religion />} />
            <Route path="/quran-reader" element={<QuranReader />} />
            <Route path="/quran-reader/:surahNumber" element={<QuranReader />} />
            <Route path="/culture" element={<Culture />} />
            <Route path="/history" element={<History />} />
            <Route path="/chatbot" element={<Chatbot />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

createRoot(document.getElementById("root")!).render(<App />);
