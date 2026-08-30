
import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import Button from "../component/Button";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const handleContactClick = () => {
    document
      .getElementById("contact")
      ?.scrollIntoView({ behavior: "smooth" });

    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-transparent py-5 z-50">
      <nav className="container mx-auto px-6 flex items-center justify-between">
        <a
          href="#"
          className="text-xl font-bold tracking-tight hover:text-primary transition-colors"
        >
          YP<span className="text-primary">.</span>
        </a>

        <div className="hidden md:flex items-center gap-1">
          <div className="bg-surface/50 backdrop-blur-md border border-border rounded-full px-2 py-1 flex items-center gap-1">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                className="px-4 py-2 text-sm font-medium text-muted-foreground hover:text-foreground rounded-full hover:bg-surface transition-all"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="hidden md:block">
          <Button
            size="md"
            className="bg-primary text-white hover:bg-opacity-90"
            onClick={handleContactClick}
          >
            Contact Me
          </Button>
        </div>

        <button
          className="md:hidden p-2 text-foreground cursor-pointer"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </nav>

      {isOpen && (
        <div className="md:hidden bg-background/95 backdrop-blur-lg border-b border-border absolute top-full left-0 w-full animate-fade-in">
          <div className="container mx-auto px-6 py-8 flex flex-col gap-6">
            {navLinks.map((link, index) => (
              <a
                href={link.href}
                key={index}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                {link.label}
              </a>
            ))}

            <Button
              size="md"
              className="bg-primary text-white w-full"
              onClick={handleContactClick}
            >
              Contact Me
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;