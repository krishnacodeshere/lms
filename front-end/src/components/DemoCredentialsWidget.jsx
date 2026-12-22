import React, { useState } from "react";
import { KeyRound, X, Copy, Check, Shield, GraduationCap, BookOpen } from "lucide-react";

// Replace these with your actual seeded/demo account credentials from MongoDB.
const DEMO_ACCOUNTS = [
  {
    role: "Admin",
    icon: Shield,
    badgeClass: "bg-rose-100 text-rose-700 border-rose-200",
    email: "admin@devdojo.demo",
    password: "ChangeMe123!",
  },
  {
    role: "Educator (Trainer)",
    icon: GraduationCap,
    badgeClass: "bg-blue-100 text-blue-700 border-blue-200",
    email: "trainer@devdojo.demo",
    password: "ChangeMe123!",
  },
  {
    role: "Learner",
    icon: BookOpen,
    badgeClass: "bg-emerald-100 text-emerald-700 border-emerald-200",
    email: "learner@devdojo.demo",
    password: "ChangeMe123!",
  },
];

const DemoCredentialsWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [copiedKey, setCopiedKey] = useState(null);

  const handleCopy = async (value, key) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // Fallback for older browsers / restricted clipboard contexts
      const textArea = document.createElement("textarea");
      textArea.value = value;
      textArea.style.position = "fixed";
      textArea.style.opacity = "0";
      document.body.appendChild(textArea);
      textArea.select();
      document.execCommand("copy");
      document.body.removeChild(textArea);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1500);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      {/* Expanded Credentials Card */}
      {isOpen && (
        <div
          role="dialog"
          aria-label="Demo Login Credentials"
          className="mb-3 w-80 max-w-[calc(100vw-3rem)] rounded-2xl border border-gray-200 bg-white shadow-2xl overflow-hidden"
        >
          <div className="flex items-center justify-between bg-slate-900 px-4 py-3 text-white">
            <div className="flex items-center gap-2">
              <KeyRound className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-semibold">Demo Login IDs</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              aria-label="Close demo credentials"
              className="rounded-lg p-1 text-gray-300 hover:bg-slate-800 hover:text-white transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="max-h-[60vh] overflow-y-auto p-3 space-y-2.5">
            {DEMO_ACCOUNTS.map(({ role, icon: Icon, badgeClass, email, password }) => (
              <div
                key={role}
                className="rounded-xl border border-gray-200 bg-gray-50 p-3"
              >
                <div className="mb-2 flex items-center justify-between">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${badgeClass}`}
                  >
                    <Icon className="h-3.5 w-3.5" />
                    {role}
                  </span>
                </div>

                {/* Email Row */}
                <div className="flex items-center justify-between gap-2 text-xs text-gray-700 mb-1.5">
                  <span className="truncate font-mono" title={email}>
                    <strong className="font-sans text-gray-500">ID:</strong> {email}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(email, `${role}-email`)}
                    aria-label={`Copy ${role} email`}
                    className="shrink-0 rounded-md p-1 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                  >
                    {copiedKey === `${role}-email` ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>

                {/* Password Row */}
                <div className="flex items-center justify-between gap-2 text-xs text-gray-700">
                  <span className="truncate font-mono" title={password}>
                    <strong className="font-sans text-gray-500">Pass:</strong> {password}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(password, `${role}-pass`)}
                    aria-label={`Copy ${role} password`}
                    className="shrink-0 rounded-md p-1 text-gray-500 hover:bg-gray-200 hover:text-gray-900 transition-colors"
                  >
                    {copiedKey === `${role}-pass` ? (
                      <Check className="h-3.5 w-3.5 text-emerald-600" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 bg-gray-50 px-4 py-2 text-[11px] text-gray-500 text-center">
            Update placeholder IDs in <span className="font-mono">DemoCredentialsWidget.jsx</span>
          </div>
        </div>
      )}

      {/* Floating Circular Toggle Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "Hide demo login IDs" : "Show demo login IDs"}
        title="Demo Login IDs"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-600 text-white shadow-lg hover:bg-blue-700 hover:scale-105 active:scale-95 transition-all duration-200 focus:outline-none focus:ring-4 focus:ring-blue-300"
      >
        {isOpen ? <X className="h-6 w-6" /> : <KeyRound className="h-6 w-6" />}
      </button>
    </div>
  );
};

export default DemoCredentialsWidget;
