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
            <h4 className={styles.footerTitle}>Navegação</h4>
            <ul className={styles.footerLinks}>
              <li><a href="#problemas">O Problema</a></li>
              <li><a href="#solucao">A Solução</a></li>
              <li><a href="#beneficios">Benefícios</a></li>
              <li><a href="#diferenciais">Diferenciais</a></li>
              <li><a href="#cases">Cases de Sucesso</a></li>
              <li><a href="#como-funciona">Como Funciona</a></li>
            </ul>
          </div>

          <div className={styles.footerSection}>
            <h4 className={styles.footerTitle}>Certificações</h4>
            <div className={styles.certifications}>
              <div className={styles.certBadge}>Microsoft AI Cloud Partner</div>
              <div className={styles.certBadge}>ISO 27001</div>
              <div className={styles.certBadge}>LGPD Compliant</div>
            </div>
            <p className={styles.authority}>
              12 anos acelerando empresas com TI estratégica
            </p>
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
