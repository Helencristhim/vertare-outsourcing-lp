'use client'

import styles from './Solution.module.css'

export default function Solution() {
  const offerings = [
    {
      icon: '🛡️',
      title: 'Monitoramento e suporte 24×7'
    },
    {
      icon: '☁️',
      title: 'Gestão completa de infraestrutura e nuvem'
    },
    {
      icon: '🔒',
      title: 'Segurança cibernética + LGPD garantida'
    },
    {
      icon: '🎯',
      title: 'Atendimento remoto e presencial conforme necessidade'
    },
    {
      icon: '📊',
      title: 'Relatórios mensais de performance e ROI'
    },
    {
      icon: '👥',
      title: 'Equipe especializada sem custo de contratação interna'
    }
  ]

  const scrollToContact = () => {
    const element = document.getElementById('contato')
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="solucao" className={`section ${styles.solution}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className={styles.title}>
            Outsourcing de TI estratégico: <span className="text-gradient">proatividade, segurança e performance</span> em um único serviço
          </h2>
          <p className={styles.subtitle}>
            Assumimos sua operação de TI de ponta a ponta – você ganha eficiência, previsibilidade e tranquilidade para focar no crescimento da sua empresa.
          </p>
        </div>

        <div className={styles.offeringsGrid}>
          {offerings.map((offering, index) => (
            <div key={index} className={styles.offeringCard}>
              <div className={styles.offeringIcon}>{offering.icon}</div>
              <h3 className={styles.offeringTitle}>{offering.title}</h3>
              <div className={styles.checkmark}>✅</div>
            </div>
          ))}
        </div>

        <div className={styles.ctaBox}>
          <button onClick={scrollToContact} className="btn btn-primary btn-large">
            Agendar diagnóstico (sem custo e sem compromisso)
          </button>
        </div>
      </div>
    </section>
  )
}
