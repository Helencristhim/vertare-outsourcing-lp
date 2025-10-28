'use client'

import { useState } from 'react'
import styles from './Contact.module.css'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: '',
    message: ''
  })

  const [isSubmitted, setIsSubmitted] = useState(false)

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Aqui você pode adicionar a lógica de envio do formulário
    console.log('Form submitted:', formData)
    setIsSubmitted(true)

    // Reset form after 3 seconds
    setTimeout(() => {
      setIsSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        company: '',
        service: '',
        message: ''
      })
    }, 3000)
  }

  return (
    <section id="contato" className={`section ${styles.contact}`}>
      <div className="container">
        <div className={styles.contactWrapper}>
          <div className={styles.contactInfo}>
            <h2>Vamos conversar?</h2>
            <p className={styles.contactDescription}>
              Preencha o formulário e nossa equipe entrará em contato em até 24 horas para entender sua necessidade e criar uma solução personalizada.
            </p>

            <div className={styles.infoCards}>
              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📞</div>
                <div>
                  <h4>Telefone</h4>
                  <p>+55 11 4280-7967</p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📧</div>
                <div>
                  <h4>Email</h4>
                  <p>contato@vertare.com.br</p>
                </div>
              </div>

              <div className={styles.infoCard}>
                <div className={styles.infoIcon}>📍</div>
                <div>
                  <h4>Endereço</h4>
                  <p>Av. Marquês de São Vicente, 2219<br />São Paulo - SP</p>
                </div>
              </div>
            </div>

            <div className={styles.certifications}>
              <p className={styles.certificationText}>Certificações e Parcerias:</p>
              <div className={styles.certBadges}>
                <span className={styles.certBadge}>Microsoft Partner</span>
                <span className={styles.certBadge}>ISO 27001</span>
                <span className={styles.certBadge}>LGPD Compliant</span>
              </div>
            </div>
          </div>

          <div className={styles.contactForm}>
            {isSubmitted ? (
              <div className={styles.successMessage}>
                <div className={styles.successIcon}>✓</div>
                <h3>Mensagem enviada com sucesso!</h3>
                <p>Entraremos em contato em breve.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                  <label htmlFor="name">Nome completo *</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Seu nome"
                  />
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="seu@email.com"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="phone">Telefone *</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      required
                      placeholder="(11) 99999-9999"
                    />
                  </div>
                </div>

                <div className={styles.formRow}>
                  <div className={styles.formGroup}>
                    <label htmlFor="company">Empresa *</label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      required
                      placeholder="Nome da empresa"
                    />
                  </div>

                  <div className={styles.formGroup}>
                    <label htmlFor="service">Serviço de interesse *</label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                    >
                      <option value="">Selecione...</option>
                      <option value="desenvolvedores">Desenvolvedores</option>
                      <option value="cloud">Especialistas Cloud</option>
                      <option value="seguranca">Segurança da Informação</option>
                      <option value="infraestrutura">Infraestrutura</option>
                      <option value="dados">Dados e Analytics</option>
                      <option value="gestao">Gestão de Projetos</option>
                      <option value="outros">Outros</option>
                    </select>
                  </div>
                </div>

                <div className={styles.formGroup}>
                  <label htmlFor="message">Mensagem</label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows="4"
                    placeholder="Conte-nos mais sobre sua necessidade..."
                  ></textarea>
                </div>

                <button type="submit" className="btn btn-primary btn-large" style={{ width: '100%' }}>
                  Enviar Mensagem
                </button>

                <p className={styles.privacyNote}>
                  Ao enviar este formulário, você concorda com nossa política de privacidade e o tratamento dos seus dados conforme a LGPD.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
