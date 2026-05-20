import { useState } from 'react'

function Contact() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    message: ''
  })

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Message Sent Successfully')

    setForm({
      name: '',
      email: '',
      message: ''
    })
  }

  return (
    <section className='contact-section'>
      <div className='contact-container'>
        <h1>Get In Touch</h1>

        <p>
          Have questions about fitness, workouts, or healthy living?
          Contact us and begin your journey toward a healthier lifestyle.
        </p>

        <form onSubmit={handleSubmit} className='contact-form'>
          <input
            type='text'
            name='name'
            placeholder='Your Name'
            value={form.name}
            onChange={handleChange}
          />

          <input
            type='email'
            name='email'
            placeholder='Your Email'
            value={form.email}
            onChange={handleChange}
          />

          <textarea
            name='message'
            placeholder='Your Message'
            value={form.message}
            onChange={handleChange}
          ></textarea>

          <button type='submit'>Send Message</button>
        </form>
      </div>
    </section>
  )
}

export default Contact