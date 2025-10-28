import styles from './Footer.module.css'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.footerContent}>
          <div className={styles.footerSection}>
            <div className={styles.logo}>
              <span className={styles.logoText}>VERTARE</span>
              <span className={styles.logoSubtext}>Outsourcing de TI</span>
            </div>
            <p className={styles.footerDescription}>
              Integradora de soluções de infraestrutura de TI focada em multicloud, inteligência artificial e cibersegurança.
            </p>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Serviços</h4>
            <ul className={styles.footerLinks}>
              <li><a href="#servicos">Desenvolvedores</a></li>
              <li><a href="#servicos">Especialistas Cloud</a></li>
              <li><a href="#servicos">Segurança da Informação</a></li>
              <li><a href="#servicos">Infraestrutura</a></li>
              <li><a href="#servicos">Dados e Analytics</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Empresa</h4>
            <ul className={styles.footerLinks}>
              <li><a href="#beneficios">Benefícios</a></li>
              <li><a href="#diferenciais">Diferenciais</a></li>
              <li><a href="#contato">Contato</a></li>
              <li><a href="https://www.vertare.com.br" target="_blank" rel="noopener noreferrer">Site Institucional</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Contato</h4>
            <ul className={styles.footerContacts}>
              <li>
                <span className={styles.contactIcon}>📞</span>
                <span>+55 11 4280-7967</span>
              </li>
              <li>
                <span className={styles.contactIcon}>📧</span>
                <span>contato@vertare.com.br</span>
              </li>
              <li>
                <span className={styles.contactIcon}>📍</span>
                <span>Av. Marquês de São Vicente, 2219<br />São Paulo - SP</span>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.footerBottom}>
          <div className={styles.footerCopy}>
            <p>&copy; {currentYear} Vertare. Todos os direitos reservados.</p>
            <p className={styles.cnpj}>CNPJ: 19.231.280/0001-77</p>
          </div>
          <div className={styles.footerLegal}>
            <a href="#privacy">Política de Privacidade</a>
            <span className={styles.separator}>|</span>
            <a href="#terms">Termos de Uso</a>
            <span className={styles.separator}>|</span>
            <a href="#lgpd">LGPD</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
