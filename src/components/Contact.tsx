import { useState, type FormEvent, type ReactNode } from 'react'
import { profile } from '../data/portfolio'
import Card from './Card'
import Reveal from './Reveal'
import SectionHeading from './SectionHeading'

// ------------------------------------------------------------------
// HOW THE CONTACT FORM REACHES YOUR GMAIL (no backend needed)
//
// The form sends its data to Web3Forms (a free service). Web3Forms
// then emails the message to mohanarora987@gmail.com.
//
// One-time setup (2 minutes):
//   1. Open https://web3forms.com, type your Gmail, click "Create Access Key"
//   2. The key arrives in your Gmail inbox
//   3. Create a file called  .env  in the project root with this line:
//        VITE_WEB3FORMS_KEY=your-key-here
//   4. Restart `npm run dev`  (when you deploy, add the same variable
//      in your hosting dashboard, e.g. Vercel / Netlify -> Environment variables)
//
// The key is meant to be public — it can only SEND mail to your address.
// ------------------------------------------------------------------
const ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY as string | undefined
const SUBMIT_URL = 'https://api.web3forms.com/submit'

type Fields = { name: string; email: string; subject: string; message: string }
type Errors = Partial<Record<keyof Fields, string>>
type Status = 'idle' | 'sending' | 'success' | 'error'

const emptyForm: Fields = { name: '', email: '', subject: '', message: '' }

// Returns an object with one error message per invalid field
function validate(v: Fields): Errors {
  const errors: Errors = {}
  if (!v.name.trim()) errors.name = 'Name is required'
  if (!/^\S+@\S+\.\S+$/.test(v.email.trim())) errors.email = 'Enter a valid email'
  if (!v.subject.trim()) errors.subject = 'Subject is required'
  if (v.message.trim().length < 10) errors.message = 'Message must be at least 10 characters'
  return errors
}

export default function Contact() {
  const [values, setValues] = useState<Fields>(emptyForm)
  const [errors, setErrors] = useState<Errors>({})
  const [status, setStatus] = useState<Status>('idle')
  const [spamTrap, setSpamTrap] = useState(false) // hidden checkbox that only bots tick

  // Update one field while typing
  const update = (field: keyof Fields, value: string) => setValues({ ...values, [field]: value })

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()

    const found = validate(values)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    if (spamTrap) return // a bot filled the hidden field -> silently ignore

    if (!ACCESS_KEY || ACCESS_KEY.startsWith('paste-')) {
      console.error('Contact form: add VITE_WEB3FORMS_KEY to your .env file (see comments in Contact.tsx).')
      setStatus('error')
      return
    }

    setStatus('sending')
    try {
      const response = await fetch(SUBMIT_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          access_key: ACCESS_KEY,
          subject: `Portfolio message: ${values.subject.trim()}`,
          from_name: values.name.trim(),
          name: values.name.trim(),
          email: values.email.trim(),
          replyto: values.email.trim(), // so you can hit "Reply" in Gmail
          message: values.message.trim(),
        }),
      })
      const result = await response.json()

      if (result.success) {
        setStatus('success')
        setValues(emptyForm)
      } else {
        console.error('Web3Forms error:', result.message)
        setStatus('error')
      }
    } catch (err) {
      console.error('Could not reach Web3Forms:', err)
      setStatus('error')
    }
  }

  // Backup option shown on error: opens the visitor's own email app, pre-filled
  const mailtoLink =
    `mailto:${profile.email}?subject=${encodeURIComponent(values.subject || 'Portfolio message')}` +
    `&body=${encodeURIComponent(values.message)}`

  const linkCards = [
    { title: 'GitHub ↗', text: 'View my repositories and development work.', href: profile.github, download: false },
    { title: 'LinkedIn ↗', text: 'Connect with me professionally.', href: profile.linkedin, download: false },
    { title: 'My Resume ⬇', text: 'Experience, skills, projects and cloud work. Download or view.', href: profile.resumeUrl, download: true },
  ]

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Together"
          text="I'm open to opportunities, collaborations, and interesting projects involving full-stack development, cloud, and DevOps."
        />

        <div className="grid gap-10 md:grid-cols-2">
          {/* Left: links */}
          <div className="space-y-4">
            {linkCards.map((c, i) => (
              <Reveal key={c.title} delay={i * 0.08}>
                <Card href={c.href} download={c.download} className="block p-6">
                  <h3 className="text-xl font-semibold">{c.title}</h3>
                  <p className="mt-1 text-sm text-slate-400">{c.text}</p>
                </Card>
              </Reveal>
            ))}
            <p className="px-2 text-slate-400">
              ✉ <a href={`mailto:${profile.email}`} className="hover:text-white">{profile.email}</a>
            </p>
          </div>

          {/* Right: form */}
          <Reveal>
            <form onSubmit={handleSubmit} noValidate className="sp space-y-4 p-6">
              <Field error={errors.name}>
                <input name="name" placeholder="Name" value={values.name} onChange={(e) => update('name', e.target.value)} />
              </Field>
              <Field error={errors.email}>
                <input name="email" type="email" placeholder="Email" value={values.email} onChange={(e) => update('email', e.target.value)} />
              </Field>
              <Field error={errors.subject}>
                <input name="subject" placeholder="Subject" value={values.subject} onChange={(e) => update('subject', e.target.value)} />
              </Field>
              <Field error={errors.message}>
                <textarea name="message" rows={5} placeholder="Message" value={values.message} onChange={(e) => update('message', e.target.value)} />
              </Field>

              {/* Hidden spam trap: humans never see it, bots tick it */}
              <input type="checkbox" className="hidden" tabIndex={-1} autoComplete="off" checked={spamTrap} onChange={(e) => setSpamTrap(e.target.checked)} />

              <button type="submit" disabled={status === 'sending'} className="btn btn-primary">
                {status === 'sending' ? 'Sending...' : 'Send Message'}
              </button>

              {status === 'success' && (
                <p role="status" className="text-green-400">Thanks! Your message was sent to my inbox.</p>
              )}
              {status === 'error' && (
                <p role="alert" className="text-red-400">
                  Your message could not be sent. Please{' '}
                  <a href={mailtoLink} className="underline">email me directly</a> instead.
                </p>
              )}
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  )
}

// One form field + its red error text underneath
function Field({ error, children }: { error?: string; children: ReactNode }) {
  return (
    <div>
      {children}
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  )
}
