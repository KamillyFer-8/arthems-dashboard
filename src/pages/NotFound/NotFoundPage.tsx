import { Link } from "react-router-dom";
import styles from "./NotFoundPage.module.css";
export function NotFoundPage() {
  return (
    <main className={styles.page}>
      <span>404</span>
      <h1>Página não encontrada</h1>
      <p>O endereço acessado não existe no painel ARTHEMS.</p>
      <Link to="/dashboard">Voltar para o dashboard</Link>
    </main>
  );
}
