import React, { useState } from 'react';

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onOpenTerminal?: () => void;
  onJoinPilot?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  setActiveTab,
  onOpenTerminal,
  onJoinPilot,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'pillars', label: 'Core Pillars', sectionId: 'pillars-section' },
    { id: 'stakeholders', label: 'Stakeholders', sectionId: 'stakeholders-section' },
    { id: 'architecture', label: 'Architecture', sectionId: 'architecture-section' },
    { id: 'product-proof', label: 'Product Proof', sectionId: 'product-proof-section' },
    { id: 'pilot', label: 'Pilot 01', sectionId: 'pilot-section' },
  ];

  const handleNavClick = (sectionId: string) => {
    if (activeTab !== 'public') {
      setActiveTab('public');
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        el?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(sectionId);
      el?.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#12201A] text-[#F3EEDF] border-b border-[#34483E]">
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 h-15 flex items-center justify-between gap-4 sm:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a 
          href="#top" 
          onClick={(e) => {
            e.preventDefault();
            setActiveTab('public');
            window.scrollTo({ top: 0, behavior: 'smooth' });
            setMobileMenuOpen(false);
          }}
          className="font-serif text-xl sm:text-2xl font-semibold tracking-tight text-[#F3EEDF] hover:text-[#E0C080] transition-colors whitespace-nowrap shrink-0"
        >
          Rental<span className="italic text-[#E0C080] font-normal">Mind</span> AI
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav className="hidden lg:flex items-center gap-6 text-sm font-medium text-[#C5CBC0]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.sectionId)}
              className="whitespace-nowrap shrink-0 transition-colors py-1 hover:text-[#F3EEDF] hover:underline underline-offset-4"
            >
              {link.label}
            </button>
          ))}
        </nav>

        {/* Zone 3: Actions */}
        <div className="flex items-center gap-2.5 shrink-0">
          {onOpenTerminal && (
            <button
              onClick={onOpenTerminal}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold text-[#E0C080] border border-[#7C5A2A] hover:bg-[#1B2D25] rounded transition-colors whitespace-nowrap shrink-0"
            >
              <span>Pilot 01 Terminal 🔒</span>
            </button>
          )}

          <button
            onClick={onJoinPilot}
            className="px-4 py-2 text-xs sm:text-sm font-semibold text-[#1C1B16] bg-[#E0C080] hover:bg-[#ECD39B] rounded transition-colors whitespace-nowrap shrink-0 shadow-xs"
          >
            Join Pilot 01
          </button>

          {/* Mobile Menu Toggle Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#C5CBC0] hover:text-[#F3EEDF]"
            aria-label="Toggle navigation menu"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {mobileMenuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#1B2D25] border-b border-[#34483E] px-4 py-4 space-y-1.5">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.sectionId)}
              className="block w-full text-left py-2.5 px-3 text-sm text-[#C5CBC0] hover:text-[#E0C080] hover:bg-[#12201A] rounded transition-colors"
            >
              {link.label}
            </button>
          ))}
          {onOpenTerminal && (
            <button
              onClick={() => {
                onOpenTerminal();
                setMobileMenuOpen(false);
              }}
              className="block w-full text-left py-2.5 px-3 text-sm text-[#E0C080] font-semibold border-t border-[#34483E] mt-2 pt-3"
            >
              Pilot 01 Terminal 🔒
            </button>
          )}
        </div>
      )}
    </header>
  );
};
