import { useEffect, useState } from "react";
import { authSSO } from "../lib/sso/auth";
import LoggedNavbar from "./navbars/logged";
import UnloggedNavbar from "./navbars/unlogged";

export default function Navbar({ scrolled }) {
  const [isAuth, setIsAuth] = useState(authSSO.isAuthenticated());

  useEffect(() => {
    const update = () => setIsAuth(authSSO.isAuthenticated());
    update();
    window.addEventListener("afya-auth-changed", update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener("afya-auth-changed", update);
      window.removeEventListener("storage", update);
    };
  }, []);

  return isAuth ? <LoggedNavbar scrolled={scrolled} /> : <UnloggedNavbar scrolled={scrolled} />;
}
