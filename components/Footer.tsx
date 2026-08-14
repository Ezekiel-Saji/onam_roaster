import React from "react";

export function Footer() {
  return (
    <footer className="w-full border-t border-gray-200 bg-gray-50 py-8 px-4 text-center mt-12">
      <div className="max-w-md mx-auto space-y-3">
        {/* Application Name */}
        <div className="font-bold text-gray-800 text-base">
          Onam Unfiltered
        </div>

        {/* IEDC Branding */}
        <div className="text-xs text-gray-500 font-medium">
          Powered by <span className="font-semibold text-gray-700">IEDC</span>
        </div>

        {/* Footer Info Placeholder */}
        <p className="text-xs text-gray-400">
          [ Placeholder Footer Info: Terms • Privacy • Onam 2026 Special ]
        </p>
      </div>
    </footer>
  );
}

export default Footer;
