import { Navigate } from "react-router-dom";
import SubHeader from "../components/SSO/SubHeader";
import { authSSO } from "../lib/sso/auth";

export default function PrivateRoute({ children }) {
  const isAuth = authSSO.isAuthenticated();
  if (!isAuth) return <Navigate to="/login" replace />;

  const username = authSSO.getUsername() || "afya123";
  const displayName = authSSO.getName() || "Seu Nome aqui";
  const loginType = authSSO.getLoginType() || "Acesso Local";

  return (
    <>
      <SubHeader username={username} displayName={displayName} loginType={loginType} />
      <div className="h-12 sm:h-14 md:h-16" />
      {children}
    </>
  );
}
