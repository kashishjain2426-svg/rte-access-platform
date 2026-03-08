import { useState } from "react";
import NavBar from "@/components/NavBar";
import HeroSection from "@/components/HeroSection";
import SearchCard from "@/components/SearchCard";
import SchoolResults from "@/components/SchoolResults";
import ChatBot from "@/components/ChatBot";
import HelpSection from "@/components/HelpSection";
import DashboardPage from "@/components/DashboardPage";
import { LanguageProvider } from "@/contexts/LanguageContext";

const Index = () =>  {
  const [activeTab, setActiveTab] = useState<"parents" | "dashboard">("parents");
  const [showResults, setShowResults] = useState(false);

  return (
    <LanguageProvider>
      <div className="min-h-screen bg-background">
        <NavBar activeTab={activeTab} onTabChange={setActiveTab} />

        {activeTab === "parents" ? (
          <>
            <HeroSection />
            <SearchCard onSearch={() => setShowResults(true)} />
            <SchoolResults visible={showResults} />
            <ChatBot />
            <HelpSection />
          </>
        ) : (
          <DashboardPage />
        )}

        <footer className="border-t border-border py-6 text-center text-sm text-muted-foreground">
          © 2026 RTE Access AI — Empowering equitable education
        </footer>
      </div>
    </LanguageProvider>
  );
};

export default Index;
