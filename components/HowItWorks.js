import styles from './HowItWorks.module.css'

export default function HowItWorks() {
  const steps = [
    {
      number: '01',
      title: 'Diagnóstico gratuito',
      description: 'Avaliamos o cenário atual e identificamos riscos/custos ocultos'
    },
    {
      number: '02',
      title: 'Plano estratégico personalizado',
      description: 'Construímos um modelo sob medida'
    },
    {
      number: '03',
      title: 'Transição protegida',
      description: 'Assumimos a operação sem paradas ou impacto'
    },
    {
      number: '04',
      title: 'Operação contínua e otimizada',
      description: 'Você recebe relatórios e resultados mensais'
    }
  ]

  return (
    <section id="como-funciona" className={`section ${styles.howItWorks}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2 className={styles.title}>
            Processo simples, rápido e protegido
          </h2>
        </div>

        <div className={styles.stepsContainer}>
          {steps.map((step, index) => (
            <div key={index} className={styles.stepCard}>
              <div className={styles.stepNumber}>{step.number}</div>
              <div className={styles.stepContent}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p className={styles.stepDescription}>{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className={styles.stepArrow}>→</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
