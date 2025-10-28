import styles from './Benefits.module.css'

export default function Benefits() {
  const benefits = [
    {
      icon: '📈',
      category: 'Crescimento e Performance',
      items: [
        'Redução de falhas e interrupções operacionais',
        'Ganho de produtividade em toda a empresa',
        'TI alinhada com o planejamento de expansão'
      ]
    },
    {
      icon: '🛡️',
      category: 'Segurança e Governança',
      items: [
        'Conformidade com LGPD e normas de proteção de dados',
        'Proteção contínua contra ataques e vazamentos',
        'Backups automáticos e recuperação imediata'
      ]
    },
    {
      icon: '💰',
      category: 'Eficiência Financeira',
      items: [
        'Custo fixo e previsível',
        'Eliminação de gastos com contratação, treinamentos e desligamentos',
        'ROI imediato com redução de custos ocultos'
      ]
    },
    {
      icon: '🎯',
      category: 'Gestão Estratégica',
      items: [
        'Relatórios gerenciais com métricas claras',
        'SLA garantido e atendimento humanizado',
        'Transição protegida, sem impacto nas operações'
      ]
    }
  ]

  return (
    <section id="beneficios" className={`section ${styles.benefits}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className={styles.mainTitle}>
            O que muda quando a TI deixa de ser um custo e se torna uma <span className="text-gradient">alavanca estratégica</span>
          </h2>
        </div>

        <div className={styles.benefitsGrid}>
          {benefits.map((benefit, index) => (
            <div key={index} className={styles.benefitCard}>
              <div className={styles.benefitHeader}>
                <div className={styles.benefitIcon}>{benefit.icon}</div>
                <h3 className={styles.benefitCategory}>{benefit.category}</h3>
              </div>
              <ul className={styles.benefitList}>
                {benefit.items.map((item, idx) => (
                  <li key={idx} className={styles.benefitItem}>
                    <span className={styles.checkIcon}>✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
