'use client'

import styles from './Problems.module.css'

export default function Problems() {
  const problems = [
    'Equipe de TI sempre apagando incêndios',
    'Gastos altos com folha, licenças e manutenção',
    'Falta de proteção contra ataques e exposição à LGPD',
    'Interrupções que travam vendas e operações',
    'Falta de previsibilidade e escalabilidade tecnológica'
  ]

  return (
    <section id="problemas" className={`section ${styles.problems}`}>
      <div className="container">
        <div className={styles.problemsContent}>
          <h2 className={styles.title}>
            Sua TI está <span className={styles.highlight}>protegendo</span> sua empresa ou <span className={styles.highlightDanger}>impedindo</span> ela de crescer?
          </h2>

          <p className={styles.description}>
            Manter TI internamente ou com fornecedores reativos gera custos ocultos, riscos jurídicos e perda de competitividade. Esses são sinais claros de que chegou a hora de mudar:
          </p>

          <div className={styles.problemsList}>
            {problems.map((problem, index) => (
              <div key={index} className={styles.problemItem}>
                <span className={styles.redIcon}>🔴</span>
                <span className={styles.problemText}>{problem}</span>
              </div>
            ))}
          </div>

          <div className={styles.impactBox}>
            <p className={styles.impactText}>
              O que hoje é problema de TI, <strong>amanhã será problema financeiro, jurídico e estratégico.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
