import React from "react";

export default function Spinner() {
  return (
    <div className="mt-6 flex items-center gap-3 text-white">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-white/30 border-t-white" />
      <span>Loading...</span>
    </div>
  );
}
