import React, { useState } from "react";
import { ArrowRight, GraduationCap, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

export default function Login() {
  const navigate = useNavigate();
  const { logIn } = useAuth();
  const [role, setRole] = useState("Aluno");

  function handleSubmit(event) {
    event.preventDefault();
    logIn(role);
    navigate("/");
  }

  return (
    <main className="login-page">
      <div className="login-brand">
        <div className="brand-mark" aria-hidden="true">N</div>
        <strong>NSA 2.0</strong>
      </div>

      <section className="login-card" aria-labelledby="login-title">
        <div className="login-icon" aria-hidden="true"><GraduationCap size={27}/></div>
        <span className="eyebrow">PORTAL ACADÊMICO</span>
        <h1 id="login-title">Acesse a demonstração</h1>
        <p>Explore a interface com um perfil fictício. Nenhuma conta real é necessária.</p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="demo-role">Perfil de demonstração</label>
          <select
            id="demo-role"
            className="login-role-select"
            value={role}
            onChange={(event) => setRole(event.target.value)}
          >
            <option value="Aluno">Aluno</option>
            <option value="Professor">Professor</option>
          </select>

          <button className="primary-button" type="submit">
            Entrar na demonstração <ArrowRight size={17}/>
          </button>
        </form>

        <div className="login-note" role="note">
          <ShieldAlert size={17} aria-hidden="true"/>
          <span>
            Ambiente demonstrativo: não há autenticação real, validação de identidade
            ou conexão com dados acadêmicos. Use somente os perfis e dados fictícios.
          </span>
        </div>
      </section>
    </main>
  );
}
