import { Bell, KeyRound, Moon, Sun, User, SlidersHorizontal } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button, Card, Input } from "../../components/ui";
import { useAppStore } from "../../store/useAppStore";
import styles from "./SettingsPage.module.css";
export function SettingsPage() {
  const { user, preferences, updatePreferences, notify, theme, toggleTheme } = useAppStore();
  const navigate = useNavigate();
  return (
    <section className={styles.page}>
      <header>
        <p>CONFIGURAÇÕES</p>
        <h1>Preferências da conta</h1>
        <span>Gerencie perfil, tema, notificações e comportamento do dashboard.</span>
      </header>
      <div className={styles.grid}>
        <Card>
          <h2>
            <User /> Perfil
          </h2>
          <label>
            Nome
            <Input defaultValue={user?.name} />
          </label>
          <label>
            E-mail
            <Input defaultValue={user?.email} />
          </label>
          <Button onClick={() => notify("Perfil atualizado com sucesso.")}>Salvar perfil</Button>
        </Card>
        <Card>
          <h2>{theme === "dark" ? <Moon /> : <Sun />} Aparência</h2>
          <p>Escolha o contraste mais confortável para o dashboard.</p>
          <div className={styles.themeChoices} role="group" aria-label="Tema do dashboard">
            <button
              className={theme === "dark" ? styles.selected : ""}
              onClick={() => theme !== "dark" && toggleTheme()}
              aria-pressed={theme === "dark"}
            >
              <Moon size={18} /> Escuro
            </button>
            <button
              className={theme === "light" ? styles.selected : ""}
              onClick={() => theme !== "light" && toggleTheme()}
              aria-pressed={theme === "light"}
            >
              <Sun size={18} /> Claro
            </button>
          </div>
        </Card>
        <Card>
          <h2>
            <KeyRound /> Segurança
          </h2>
          <p>Atualize sua senha regularmente para proteger o acesso administrativo.</p>
          <Button onClick={() => navigate("/trocar-senha")}>Trocar senha</Button>
        </Card>
        <Card>
          <h2>
            <Bell /> Notificações
          </h2>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={preferences.emailReports}
              onChange={(event) => updatePreferences({ emailReports: event.target.checked })}
            />
            Receber relatórios por e-mail
          </label>
          <label className={styles.toggle}>
            <input
              type="checkbox"
              checked={preferences.compactMode}
              onChange={(event) => updatePreferences({ compactMode: event.target.checked })}
            />
            Usar modo compacto
          </label>
        </Card>
        <Card>
          <h2>
            <SlidersHorizontal /> Dashboard
          </h2>
          <label>
            Período padrão
            <select
              value={preferences.defaultPeriod}
              onChange={(event) =>
                updatePreferences({ defaultPeriod: event.target.value as "7" | "30" | "90" })
              }
            >
              <option value="7">7 dias</option>
              <option value="30">30 dias</option>
              <option value="90">90 dias</option>
            </select>
          </label>
        </Card>
      </div>
    </section>
  );
}
