import React from "react";

export function Header() {
  return (
    <header className="w-full border-b border-gray-200 bg-white py-4 px-6">
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* IEDC Logo Placeholder */}
        <div className="flex items-center space-x-2">
          <div className="w-10 h-10 bg-amber-500 rounded-md flex items-center justify-center font-bold text-white text-sm">
            IEDC
          </div>
          <span className="text-xs text-gray-500 font-medium">
            [ IEDC Logo Placeholder ]
          </span>
        </div>

        {/* Application Name Placeholder */}
        <div className="text-lg font-bold text-gray-800">
          Onam Unfiltered <span className="text-xs font-normal text-gray-400">(v0.1 Scaffold)</span>
        </div>
      </div>
    </header>
  );
}

export default Header;
