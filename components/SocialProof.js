'use client'

import styles from './SocialProof.module.css'

export default function SocialProof() {
  const scrollToContact = () => {
    const element = document.getElementById('contato')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="cases" className={`section ${styles.socialProof}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className={styles.title}>
            Resultados reais de empresas que terceirizaram a TI com a Vertare
          </h2>
        </div>

        <div className={styles.testimonialBox}>
          <div className={styles.quoteIcon}>"</div>
          <p className={styles.testimonialText}>
            Reduzimos 28% dos custos de TI no primeiro trimestre, eliminamos completamente as falhas críticas e conseguimos escalar nossa operação com segurança total.
          </p>
          <div className={styles.testimonialAuthor}>
            <p className={styles.authorName}>— João Silva</p>
            <p className={styles.authorTitle}>CEO do Grupo Alfa</p>
          </div>
        </div>

        <div className={styles.statsGrid}>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>+95%</div>
            <div className={styles.statLabel}>dos problemas solucionados no primeiro contato</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>0</div>
            <div className={styles.statLabel}>incidentes de segurança após implementação</div>
          </div>
          <div className={styles.statCard}>
            <div className={styles.statNumber}>100%</div>
            <div className={styles.statLabel}>dos clientes renovam contrato após o 1º ano</div>
          </div>
        </div>

        <div className={styles.ctaBox}>
          <button onClick={scrollToContact} className="btn btn-primary btn-large">
            Quero entender como aplicar isso na minha empresa
          </button>
        </div>
      </div>
    </section>
  )
}
