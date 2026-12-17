import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import {
  BookOpen, CalendarDays, ChevronLeft, FileText, Gauge,
  GraduationCap, LayoutDashboard, Menu, UserRound, ClipboardList, X
} from "lucide-react";

const links = [
  ["/", "Início", LayoutDashboard],
  ["/disciplinas", "Disciplinas", BookOpen],
  ["/notas", "Notas", GraduationCap],
  ["/frequencia", "Frequência", Gauge],
  ["/horario", "Horário", CalendarDays],
  ["/documentos", "Documentos", FileText],
  ["/solicitacoes", "Solicitações", ClipboardList],
];

const teacherLinks = [
  ["/", "Início", LayoutDashboard],
  ["/horario", "Agenda", CalendarDays],
];

export default function AppLayout({ children, title = "Início" }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { user } = useAuth();
  const visibleLinks = user?.role === "Professor" ? teacherLinks : links;
  const portalLabel = user?.role === "Professor" ? "PORTAL DO PROFESSOR" : "PORTAL DO ALUNO";

  function closeMobileNavigation() {
    setMobileOpen(false);
  }

  return (
    <div className={`app-shell ${collapsed ? "sidebar-collapsed" : ""}`}>
      <a className="skip-link" href="#main-content">Pular para o conteúdo</a>
      <aside
        id="primary-navigation"
        className={`sidebar ${mobileOpen ? "mobile-open" : ""}`}
        aria-label="Navegação principal"
      >
        <div className="brand">
          <div className="brand-mark" aria-hidden="true">N</div>
          {!collapsed && <div><strong>NSA 2.0</strong><span>Portal acadêmico</span></div>}
          <button
            type="button"
            className="icon-button mobile-close"
            onClick={closeMobileNavigation}
            aria-label="Fechar menu"
          ><X size={19}/></button>
        </div>

        <nav className="nav" aria-label="Seções do portal">
          <span className="nav-label">{!collapsed && "MENU"}</span>
          {visibleLinks.map(([to, label, Icon]) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/"}
              className="nav-link"
              onClick={closeMobileNavigation}
            >
              <Icon size={19} aria-hidden="true"/>
              {!collapsed && <span>{label}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <NavLink to="/perfil" className="nav-link" onClick={closeMobileNavigation}>
            <UserRound size={19} aria-hidden="true"/>
            {!collapsed && <span>Meu perfil</span>}
          </NavLink>
          <button
            type="button"
            className="collapse-button"
            onClick={() => setCollapsed((value) => !value)}
            aria-expanded={!collapsed}
            aria-label={collapsed ? "Expandir menu lateral" : "Recolher menu lateral"}
          >
            <ChevronLeft size={18} className={collapsed ? "rotate-180" : ""} aria-hidden="true"/>
            {!collapsed && <span>Recolher menu</span>}
          </button>
        </div>
      </aside>

      <div className="main-area">
        <header className="topbar">
          <button
            type="button"
            className="mobile-menu icon-button"
            onClick={() => setMobileOpen(true)}
            aria-controls="primary-navigation"
            aria-expanded={mobileOpen}
            aria-label="Abrir menu"
          ><Menu size={22}/></button>
          <div>
            <span className="eyebrow">{portalLabel}</span>
            <h1>{title}</h1>
          </div>
          <div className="topbar-actions">
            <NavLink to="/perfil" className="avatar" aria-label="Abrir meu perfil">
              {user?.name?.charAt(0) || "U"}
            </NavLink>
          </div>
        </header>
        <main id="main-content" className="content" tabIndex="-1">{children}</main>
      </div>
    </div>
  );
}
