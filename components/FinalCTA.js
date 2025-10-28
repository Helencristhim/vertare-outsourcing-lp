'use client'

import styles from './FinalCTA.module.css'

export default function FinalCTA() {
  const scrollToContact = () => {
    const element = document.getElementById('contato')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section className={`section ${styles.finalCTA}`}>
      <div className="container">
        <div className={styles.ctaContent}>
          <h2 className={styles.title}>
            Sua empresa está pronta para crescer com segurança e previsibilidade?
          </h2>
          <p className={styles.subtitle}>
            Agende agora um diagnóstico gratuito e descubra como transformar sua TI em um diferencial competitivo – com ROI imediato.
          </p>

          <button onClick={scrollToContact} className={styles.ctaButton}>
            🔥 Agendar meu diagnóstico gratuito
          </button>

          <p className={styles.disclaimer}>
            Sem contrato inicial, sem compromisso. Apenas clareza e estratégia para tomada de decisão.
          </p>
        </div>
      </div>
    </section>
  )
}
