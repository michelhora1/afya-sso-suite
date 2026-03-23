const KEYS = {
  AUTH: "afya-auth",
  ROLE: "afya-role",
  USERNAME: "afya-username",
  DISPLAY_NAME: "afya-display-name",
  LOGIN_TYPE: "afya-login-type",
};

class AuthSSO {
  login({ username, role, displayName, loginType }) {
    localStorage.setItem(KEYS.AUTH, "true");
    if (username) localStorage.setItem(KEYS.USERNAME, username);
    if (role) localStorage.setItem(KEYS.ROLE, role);
    if (displayName) localStorage.setItem(KEYS.DISPLAY_NAME, displayName);
    if (loginType) localStorage.setItem(KEYS.LOGIN_TYPE, loginType);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("afya-auth-changed"));
    }
    return true;
  }

  logout() {
    localStorage.removeItem(KEYS.AUTH);
    localStorage.removeItem(KEYS.ROLE);
    localStorage.removeItem(KEYS.USERNAME);
    localStorage.removeItem(KEYS.DISPLAY_NAME);
    localStorage.removeItem(KEYS.LOGIN_TYPE);
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("afya-auth-changed"));
    }
  }

  isAuthenticated() {
    return localStorage.getItem(KEYS.AUTH) === "true";
  }

  getUsername() {
    return localStorage.getItem(KEYS.USERNAME) || "";
  }

  getRole() {
    return localStorage.getItem(KEYS.ROLE) || "";
  }

  getName() {
    return localStorage.getItem(KEYS.DISPLAY_NAME) || "";
  }

  getLoginType() {
    return localStorage.getItem(KEYS.LOGIN_TYPE) || "";
  }

  setRole(role) {
    localStorage.setItem(KEYS.ROLE, role);
  }

  setName(name) {
    localStorage.setItem(KEYS.DISPLAY_NAME, name);
  }

  setLoginType(type) {
    localStorage.setItem(KEYS.LOGIN_TYPE, type);
  }
}

export const authSSO = new AuthSSO();
