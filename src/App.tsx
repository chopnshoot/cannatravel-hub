import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/hooks/useAuth";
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
import Lounges from "./pages/Lounges";
import Events from "./pages/Events";
import Guides from "./pages/Guides";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <AuthProvider>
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
              <Route path="/stays/:id" element={<NotFound />} />
              
              {/* Dispensaries Routes */}
              <Route path="/dispensaries" element={<Dispensaries />} />
              <Route path="/dispensaries/:id" element={<DispensaryDetail />} />
              
              {/* Lounges Routes */}
              <Route path="/lounges" element={<Lounges />} />
              <Route path="/lounges/:id" element={<NotFound />} />
              
              {/* Experiences Routes */}
              <Route path="/experiences" element={<Experiences />} />
              <Route path="/experiences/:id" element={<ExperienceDetail />} />
              
              {/* Events Routes */}
              <Route path="/events" element={<Events />} />
              <Route path="/events/:id" element={<NotFound />} />
              
              {/* Destinations Routes */}
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetail />} />
              
              {/* Guides Routes */}
              <Route path="/guides" element={<Guides />} />
              <Route path="/guides/:id" element={<NotFound />} />
              
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </BrowserRouter>
      </TooltipProvider>
    </AuthProvider>
  </QueryClientProvider>
);

export default App;
