import React, { createContext, useContext, useState } from "react";
import { student, teacher } from "../services/mock/mockData";

const AuthContext = createContext(null);

// Sessão exclusivamente demonstrativa. Não autentica nem identifica usuários reais.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    if (sessionStorage.getItem("nsa2-logged-out") === "true") return null;

    const role = sessionStorage.getItem("nsa2-role");
    if (role === "Professor") return teacher;
    if (role === "Aluno") return { ...student, role: "Aluno" };
    return null;
  });

  function logIn(role = "Aluno") {
    const selectedRole = role === "Professor" ? "Professor" : "Aluno";
    sessionStorage.removeItem("nsa2-logged-out");
    sessionStorage.setItem("nsa2-role", selectedRole);
    setUser(selectedRole === "Professor" ? teacher : { ...student, role: "Aluno" });
  }

  function logOut() {
    sessionStorage.setItem("nsa2-logged-out", "true");
    sessionStorage.removeItem("nsa2-role");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, logIn, logOut, isAuthenticated: Boolean(user) }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
