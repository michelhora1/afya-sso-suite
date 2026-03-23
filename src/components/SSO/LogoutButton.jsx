import { useNavigate } from "react-router-dom";
import { authSSO } from "../../lib/sso/auth";

export default function LogoutButton() {
  const navigate = useNavigate();
  function handleClick() {
    authSSO.logout();
    navigate("/logout", { replace: true });
  }
  return (
    <button
      onClick={handleClick}
      className="px-3 py-2 rounded-md bg-red-500/20 border border-red-400/30 text-sm hover:bg-red-500/30 transition-colors text-white"
    >
      Sair
    </button>
  );
}

