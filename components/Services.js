'use client'

import styles from './Services.module.css'

export default function Services() {
  const services = [
    {
      icon: '👨‍💻',
      title: 'Desenvolvedores',
      description: 'Front-end, Back-end, Full-stack, Mobile',
      skills: ['React', 'Node.js', 'Java', 'Python', '.NET', 'Flutter']
    },
    {
      icon: '☁️',
      title: 'Especialistas Cloud',
      description: 'AWS, Azure, GCP e soluções multicloud',
      skills: ['DevOps', 'Kubernetes', 'Docker', 'Terraform', 'CI/CD']
    },
    {
      icon: '🔒',
      title: 'Segurança da Informação',
      description: 'Proteção e conformidade de dados',
      skills: ['Pentesting', 'LGPD', 'ISO 27001', 'SOC', 'SIEM']
    },
    {
      icon: '🗄️',
      title: 'Infraestrutura',
      description: 'Administração de servidores e redes',
      skills: ['Linux', 'Windows Server', 'Virtualização', 'Storage']
    },
    {
      icon: '📊',
      title: 'Dados e Analytics',
      description: 'BI, Data Science e Big Data',
      skills: ['Power BI', 'Tableau', 'Python', 'SQL', 'Machine Learning']
    },
    {
      icon: '🎯',
      title: 'Gestão de Projetos',
      description: 'PMO, Scrum Masters e Product Owners',
      skills: ['Agile', 'Scrum', 'Kanban', 'PMBOK', 'Jira']
    }
  ]

  return (
    <section id="servicos" className={`section ${styles.services}`}>
      <div className="container">
        <div className="text-center mb-3">
          <h2>Profissionais Especializados</h2>
          <p className={styles.subtitle}>
            Alocação de talentos qualificados para todas as áreas de TI
          </p>
        </div>

        <div className="grid grid-3">
          {services.map((service, index) => (
            <div key={index} className={`card ${styles.serviceCard}`}>
              <div className={styles.serviceHeader}>
                <div className={styles.serviceIcon}>{service.icon}</div>
                <h3 className={styles.serviceTitle}>{service.title}</h3>
              </div>
              <p className={styles.serviceDescription}>{service.description}</p>
              <div className={styles.skillTags}>
                {service.skills.map((skill, idx) => (
                  <span key={idx} className={styles.skillTag}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className={styles.cta}>
          <h3>Não encontrou o perfil que precisa?</h3>
          <p>Entre em contato e montaremos uma solução personalizada para sua necessidade</p>
          <button onClick={() => document.getElementById('contato')?.scrollIntoView({ behavior: 'smooth' })} className="btn btn-primary btn-large">
            Falar com Especialista
          </button>
        </div>
      </div>
    </section>
  )
}
