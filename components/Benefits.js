import styles from './Benefits.module.css'

export default function Benefits() {
  const benefits = [
    {
      icon: '💰',
      title: 'Redução de Custos',
      description: 'Economia de até 40% nos custos operacionais, eliminando despesas com contratação, treinamento e infraestrutura.'
    },
    {
      icon: '🎯',
      title: 'Foco no Core Business',
      description: 'Libere sua equipe para focar nas atividades estratégicas enquanto cuidamos da infraestrutura de TI.'
    },
    {
      icon: '🚀',
      title: 'Agilidade e Escalabilidade',
      description: 'Rapidez na alocação de profissionais e flexibilidade para escalar recursos conforme sua demanda.'
    },
    {
      icon: '⭐',
      title: 'Expertise Especializada',
      description: 'Acesso a profissionais altamente qualificados e atualizados com as últimas tecnologias do mercado.'
    },
    {
      icon: '🔧',
      title: 'Gestão Simplificada',
      description: 'Redução da complexidade administrativa e operacional da gestão de equipes de TI.'
    },
    {
      icon: '📊',
      title: 'Resultados Mensuráveis',
      description: 'KPIs e métricas claras para acompanhamento da performance e retorno sobre investimento.'
    }
  ]

  return (
    <section id="beneficios" className={`section ${styles.benefits}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2>Por que escolher Outsourcing?</h2>
          <p className={styles.subtitle}>
            Transforme sua operação de TI com benefícios tangíveis e imediatos
          </p>
        </div>

        <div className="grid grid-3">
          {benefits.map((benefit, index) => (
            <div key={index} className={`card ${styles.benefitCard}`}>
              <div className={styles.benefitIcon}>{benefit.icon}</div>
              <h3 className={styles.benefitTitle}>{benefit.title}</h3>
              <p className={styles.benefitDescription}>{benefit.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
