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
          <h1 className={styles.heroTitle}>
            Transforme sua TI em um <span className="text-gradient">motor de crescimento</span>, não em um centro de custo
          </h1>
          <p className={styles.heroDescription}>
            Terceirize sua operação de TI com uma equipe especializada, custo previsível, segurança total e resultado comprovado desde o primeiro mês.
          </p>

          <div className={styles.authorityBullets}>
            <div className={styles.bulletItem}>
              <span className={styles.checkIcon}>✔</span>
              <span>Redução média de custos em até 30%</span>
            </div>
            <div className={styles.bulletItem}>
              <span className={styles.checkIcon}>✔</span>
              <span>Monitoramento 24h / 7 dias por semana</span>
            </div>
            <div className={styles.bulletItem}>
              <span className={styles.checkIcon}>✔</span>
              <span>Transição sem riscos e sem interrupções</span>
            </div>
          </div>

          <div className={styles.heroButtons}>
            <button onClick={scrollToContact} className="btn btn-primary btn-large">
              🔥 Quero um diagnóstico gratuito
            </button>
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
