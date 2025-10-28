import styles from './Differentials.module.css'

export default function Differentials() {
  const differentials = [
    {
      icon: '🔹',
      title: 'Transição sem risco',
      description: 'Assumimos sua TI sem qualquer interrupção operacional'
    },
    {
      icon: '🔹',
      title: 'Time sênior à disposição imediata',
      description: 'Sem custos de recrutamento ou treinamento'
    },
    {
      icon: '🔹',
      title: 'Modelo 100% customizado',
      description: 'Você só paga pelo que de fato precisa'
    },
    {
      icon: '🔹',
      title: 'Atendimento humano e consultivo',
      description: 'Não apenas técnico'
    },
    {
      icon: '🔹',
      title: 'Visão estratégica',
      description: 'TI integrada ao planejamento de crescimento da empresa'
    }
  ]

  return (
    <section id="diferenciais" className={`section ${styles.differentials}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className={styles.mainTitle}>
            Por que empresas escolhem a Vertare <span className="text-gradient">(e não voltam ao modelo antigo)</span>
          </h2>
        </div>

        <div className={styles.differentialsGrid}>
          {differentials.map((diff, index) => (
            <div key={index} className={styles.differentialCard}>
              <div className={styles.differentialIcon}>{diff.icon}</div>
              <div className={styles.differentialContent}>
                <h3 className={styles.differentialTitle}>{diff.title}</h3>
                <p className={styles.differentialDescription}>{diff.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
