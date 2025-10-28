import styles from './Differentials.module.css'

export default function Differentials() {
  const differentials = [
    {
      number: '01',
      title: 'Foco em Resultados',
      description: 'Soluções alinhadas aos objetivos estratégicos do seu negócio, com metodologias comprovadas e foco em entregas de valor.'
    },
    {
      number: '02',
      title: 'Redução de Custos',
      description: 'Otimização financeira estratégica com eliminação de desperdícios e maximização do ROI em tecnologia.'
    },
    {
      number: '03',
      title: 'Suporte Humanizado',
      description: 'Equipe treinada e dedicada fornecendo respostas rápidas e precisas, com atendimento personalizado 24/7.'
    },
    {
      number: '04',
      title: 'Certificações',
      description: 'Microsoft AI Cloud Partner Program e profissionais certificados nas principais tecnologias do mercado.'
    },
    {
      number: '05',
      title: 'Processos Padronizados',
      description: 'Alinhamento com as melhores práticas de mercado (ITIL, COBIT, PMI) garantindo qualidade e previsibilidade.'
    },
    {
      number: '06',
      title: 'Segurança da Informação',
      description: 'Robustas medidas de cibersegurança, conformidade com LGPD e proteção total dos seus dados e sistemas.'
    }
  ]

  return (
    <section id="diferenciais" className={`section ${styles.differentials}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2>Diferenciais Vertare</h2>
          <p className={styles.subtitle}>
            O que nos torna a melhor escolha para seu outsourcing de TI
          </p>
        </div>

        <div className={styles.differentialsGrid}>
          {differentials.map((diff, index) => (
            <div key={index} className={styles.differentialCard}>
              <div className={styles.differentialNumber}>{diff.number}</div>
              <h3 className={styles.differentialTitle}>{diff.title}</h3>
              <p className={styles.differentialDescription}>{diff.description}</p>
            </div>
          ))}
        </div>

        <div className={styles.statsSection}>
          <div className={styles.statsCard}>
            <div className={styles.statItem}>
              <div className={styles.statValue}>40%</div>
              <div className={styles.statLabel}>Redução média de custos</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>24/7</div>
              <div className={styles.statLabel}>Suporte disponível</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>SLA</div>
              <div className={styles.statLabel}>Garantia de atendimento</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statValue}>100%</div>
              <div className={styles.statLabel}>Conformidade LGPD</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
