import React, { useEffect, useState } from "react";

const Loader = ({
  message = "Loading...",
  fullPage = false,
  slowDelay = 5000,
  slowMessage = "Taking longer than usual — the server may be waking up. Please wait...",
}) => {
  const [isSlow, setIsSlow] = useState(false);

  useEffect(() => {
    setIsSlow(false);
    const timer = setTimeout(() => setIsSlow(true), slowDelay);
    return () => clearTimeout(timer);
  }, [slowDelay, message]);

  return (
    <div
      className={`flex flex-col items-center justify-center gap-4 px-4 text-center ${
        fullPage ? "flex-1 min-h-[60vh] py-20" : "py-10"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="w-12 h-12 border-4 border-blue-200 border-t-blue-600 rounded-full animate-spin" />
      <p className="text-base md:text-lg font-medium text-gray-700">{message}</p>
      {isSlow && (
        <p className="text-sm text-gray-500 max-w-md animate-pulse">
          {slowMessage}
        </p>
      )}
    </div>
  );
};

export default Loader;
