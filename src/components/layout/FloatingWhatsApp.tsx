import { MessageCircle, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";

export default function FloatingWhatsApp() {
  const [showTooltip, setShowTooltip] = useState(true);
  const whatsappNumber = "971506124240"; // Replace with actual number
  const message = "Hi! I'm interested in your beige marble products.";

  const handleClick = () => {
    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
  };

  return (
    <>
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3 animate-fade-in">
        {showTooltip && (
          <div className="hidden md:flex items-center gap-2 bg-[#25D366] text-white px-4 py-3 rounded-lg shadow-lg animate-bounce">
            <span className="font-medium text-sm whitespace-nowrap">
              💬 Chat with us on WhatsApp!
            </span>
            <button
              onClick={() => setShowTooltip(false)}
              className="hover:bg-white/20 rounded-full p-1 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        )}
        
        <Button
          onClick={handleClick}
          size="lg"
          className="h-16 w-16 rounded-full bg-[#25D366] hover:bg-[#20BA5A] text-white shadow-2xl hover:scale-110 transition-all duration-300"
          aria-label="Contact us on WhatsApp"
        >
          <MessageCircle className="h-8 w-8" />
        </Button>
      </div>

      {/* Mobile tooltip */}
      {showTooltip && (
        <div className="md:hidden fixed bottom-24 right-6 z-50 animate-fade-in">
          <div className="bg-[#25D366] text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium flex items-center gap-2">
            <span>Chat Now!</span>
            <button
              onClick={() => setShowTooltip(false)}
              className="hover:bg-white/20 rounded-full p-1"
            >
              <X className="h-3 w-3" />
            </button>
          </div>
        </div>
      )}
    </>
  );
}
