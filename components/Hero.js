'use client'

import styles from './Hero.module.css'

export default function Hero() {
  const scrollToContact = () => {
    const element = document.getElementById('contato')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className={styles.hero}>
      <div className={`container ${styles.heroContainer}`}>
        <div className={styles.heroContent}>
          <div className={styles.badge}>
            Soluções Profissionais de TI
          </div>
          <h1 className={styles.heroTitle}>
            Potencialize seu Time com
            <span className="text-gradient"> Outsourcing de TI</span>
          </h1>
          <p className={styles.heroDescription}>
            Profissionais altamente qualificados alocados em sua operação.
            Reduza custos, otimize recursos e foque no crescimento do seu negócio.
          </p>
          <div className={styles.heroButtons}>
            <button onClick={scrollToContact} className="btn btn-primary btn-large">
              Solicitar Proposta
            </button>
            <button onClick={() => document.getElementById('servicos')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-secondary btn-large">
              Conheça os Serviços
            </button>
          </div>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <span className={styles.statNumber}>15+</span>
              <span className={styles.statLabel}>Anos de Experiência</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>500+</span>
              <span className={styles.statLabel}>Projetos Entregues</span>
            </div>
            <div className={styles.stat}>
              <span className={styles.statNumber}>98%</span>
              <span className={styles.statLabel}>Satisfação dos Clientes</span>
            </div>
          </div>
        </div>
        <div className={styles.heroImage}>
          <div className={styles.imageWrapper}>
            <div className={styles.floatingCard + ' ' + styles.card1}>
              <div className={styles.cardIcon}>⚡</div>
              <div className={styles.cardText}>Performance</div>
            </div>
            <div className={styles.floatingCard + ' ' + styles.card2}>
              <div className={styles.cardIcon}>🔒</div>
              <div className={styles.cardText}>Segurança</div>
            </div>
            <div className={styles.floatingCard + ' ' + styles.card3}>
              <div className={styles.cardIcon}>☁️</div>
              <div className={styles.cardText}>Cloud</div>
            </div>
            <div className={styles.mainVisual}>
              <div className={styles.visualCircle}></div>
              <div className={styles.visualGrid}></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
