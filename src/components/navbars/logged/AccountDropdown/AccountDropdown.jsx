import { useRef, useState } from "react";
import LogoutButton from "../../../SSO/LogoutButton";

export default function AccountDropdown() {
  const [open, setOpen] = useState(false);
  const closeTimer = useRef(null);

  function clearCloseTimer() {
    if (closeTimer.current) {
      clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }

  function openNow() {
    clearCloseTimer();
    setOpen(true);
  }

  function scheduleClose() {
    clearCloseTimer();
    closeTimer.current = setTimeout(() => setOpen(false), 250);
  }

  return (
    <div
      className="relative"
      onMouseEnter={openNow}
      onMouseLeave={scheduleClose}
    >
      <button
        data-testid="account-dropdown-trigger"
        className="text-gray-300 hover:text-white text-lg lg:text-base"
        onFocus={openNow}
        onBlur={scheduleClose}
      >
        Minha conta
      </button>
      <div
        data-testid="account-dropdown-menu"
        className={`absolute right-0 mt-2 w-48 bg-slate-900/95 backdrop-blur-lg border border-slate-800 rounded-md shadow-lg ${open ? "block" : "hidden"}`}
        onMouseEnter={openNow}
        onMouseLeave={scheduleClose}
      >
        <a
          href="/account"
          className="block px-4 py-2 text-sm text-gray-200 hover:bg-white/10"
        >
          Minha conta
        </a>
        <div className="px-3 py-2">
          <LogoutButton />
        </div>
      </div>
    </div>
  );
}
