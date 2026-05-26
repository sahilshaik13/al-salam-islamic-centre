import React from "react";
import Logo from "./Logo";
import LanguageSwitcher from "./LanguageSwitcher";

/* Minimal header used on auth screens (Login, OTP, Access code, Invite, Onboarding) */
export default function AuthHeader({ showLang = true, rightSlot = null }) {
  return (
    <header
      data-testid="auth-header"
      className="w-full px-6 md:px-10 py-5 flex items-center justify-between bg-transparent z-20 relative"
    >
      <Logo size="md" />
      <div className="flex items-center gap-4">
        {showLang && <LanguageSwitcher />}
        {rightSlot}
      </div>
    </header>
  );
}
