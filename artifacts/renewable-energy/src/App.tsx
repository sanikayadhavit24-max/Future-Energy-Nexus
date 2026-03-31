import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import NotFound from "@/pages/not-found";

import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import EnergyTypes from "@/components/energy-types";
import ImpactCounter from "@/components/impact-counter";
import WhyItMatters from "@/components/why-it-matters";
import GlobalOverview from "@/components/global-overview";
import ChallengesSolutions from "@/components/challenges-solutions";
import FutureInnovations from "@/components/future-innovations";
import Calculator from "@/components/calculator";
import Quiz from "@/components/quiz";
import Newsletter from "@/components/newsletter";
import Footer from "@/components/footer";

const queryClient = new QueryClient();

function Home() {
  return (
    <div className="min-h-screen w-full flex flex-col relative overflow-hidden text-foreground">
      <Navbar />
      <Hero />
      <EnergyTypes />
      <ImpactCounter />
      <WhyItMatters />
      <GlobalOverview />
      <ChallengesSolutions />
      <FutureInnovations />
      <Calculator />
      <Quiz />
      <Newsletter />
      <Footer />
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
