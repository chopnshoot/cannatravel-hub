import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
import { LocationProvider } from "@/contexts/LocationProvider";
import Index from "./pages/Index";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Experiences from "./pages/Experiences";
import ExperienceDetail from "./pages/ExperienceDetail";
import Destinations from "./pages/Destinations";
import DestinationDetail from "./pages/DestinationDetail";
import Dispensaries from "./pages/Dispensaries";
import DispensaryDetail from "./pages/DispensaryDetail";
import Stays from "./pages/Stays";
import StayDetail from "./pages/StayDetail";
import Lounges from "./pages/Lounges";
import LoungeDetail from "./pages/LoungeDetail";
import Events from "./pages/Events";
import EventDetail from "./pages/EventDetail";
import Guides from "./pages/Guides";
import GuideDetail from "./pages/GuideDetail";
import FatGuyBurgerGame from "./pages/FatGuyBurgerGame";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
      <LocationProvider>
        <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <div className="dark">
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/auth" element={<Auth />} />
              <Route path="/dashboard" element={<Dashboard />} />
              
              {/* Stays Routes */}
              <Route path="/stays" element={<Stays />} />
              <Route path="/stays/:id" element={<StayDetail />} />
              
              {/* Dispensaries Routes */}
              <Route path="/dispensaries" element={<Dispensaries />} />
              <Route path="/dispensaries/:id" element={<DispensaryDetail />} />
              
              {/* Lounges Routes */}
              <Route path="/lounges" element={<Lounges />} />
              <Route path="/lounges/:id" element={<LoungeDetail />} />
              
              {/* Experiences Routes */}
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/experiences/:id" element={<ExperienceDetail />} />
              
              {/* Events Routes */}
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<EventDetail />} />
              
              {/* Destinations Routes */}
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetail />} />
              
              {/* Guides Routes */}
              <Route path="/guides" element={<Guides />} />
              <Route path="/guides/:id" element={<GuideDetail />} />

              {/* Game Route */}
              <Route path="/game" element={<FatGuyBurgerGame />} />

              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
        </TooltipProvider>
      </LocationProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
