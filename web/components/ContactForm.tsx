'use client'
import {useState} from 'react'

type Values = {firstName: string; lastName: string; phone: string; email: string; company: string; message: string}
const EMPTY: Values = {firstName: '', lastName: '', phone: '', email: '', company: '', message: ''}

function validate(v: Values) {
  const e: Partial<Record<keyof Values, string>> = {}
  if (!v.firstName.trim()) e.firstName = 'Please enter your first name.'
  // +62 is already shown in front of the field, so the number must not start with 0 (0812… → 812…)
  const phone = v.phone.replace(/[\s-]/g, '')
  if (phone.startsWith('0')) e.phone = 'Leave out the leading 0, we already add +62.'
  else if (!/^[1-9]\d{7,12}$/.test(phone)) e.phone = 'Enter 8–13 digits, without the leading 0.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email)) e.email = 'Please enter a valid email address.'
  if (v.message.trim().length < 10) e.message = 'Tell us a little more (at least 10 characters).'
  return e
}

// Demo form: validates and shows a success state, but sends nothing.
export default function ContactForm({successMessage}: {successMessage?: string}) {
  const [v, setV] = useState(EMPTY)
  const [errors, setErrors] = useState<ReturnType<typeof validate>>({})
  const [sent, setSent] = useState(false)

  const set = (k: keyof Values) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setV({...v, [k]: e.target.value})
    if (errors[k]) setErrors({...errors, [k]: undefined})
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(v)
    setErrors(errs)
    if (Object.keys(errs).length === 0) setSent(true)
  }

  if (sent) {
    return (
      <div className="flex min-h-[600px] flex-col items-center justify-center rounded-[3px] bg-white p-12 max-md:min-h-[400px] max-md:p-6 text-center" role="status">
        <div className="grid size-16 place-items-center rounded-full bg-gold text-3xl text-white">✓</div>
        <p className="mt-6 text-2xl font-bold text-ink">Thanks, {v.firstName}!</p>
        <p className="mt-3 max-w-md text-muted">{successMessage}</p>
        <button
          onClick={() => {
            setV(EMPTY)
            setSent(false)
          }}
          className="btn-outline-gold mt-8 h-12 px-8"
        >
          Send another
        </button>
      </div>
    )
  }

  const label = 'mb-4 block text-xl font-bold text-ink max-md:mb-2 max-md:text-lg'
  const field = (err?: string, tall = false) =>
    `${tall ? 'h-[255px] py-6 text-left max-md:h-[200px]' : 'h-[73px] text-center max-md:h-14'} w-full rounded-[3px] bg-white px-6 text-xl text-ink placeholder:text-muted/80 max-md:px-4 max-md:text-base focus:outline-2 focus:outline-gold ${
      err ? 'outline-2 outline-red-500' : ''
    }`
  const Err = ({k}: {k: keyof Values}) =>
    errors[k] ? (
      <p id={`${k}-error`} className="mt-2 text-sm text-red-600">
        {errors[k]}
      </p>
    ) : null

  return (
    <form onSubmit={submit} noValidate className="space-y-8 max-md:space-y-6">
      <div className="grid grid-cols-2 gap-12 max-xl:gap-6 max-md:grid-cols-1">
        <div>
          <label htmlFor="firstName" className={label}>
            First Name
          </label>
          <input id="firstName" value={v.firstName} onChange={set('firstName')} placeholder="Your First Name" className={field(errors.firstName)} aria-invalid={!!errors.firstName} aria-describedby="firstName-error" />
          <Err k="firstName" />
        </div>
        <div>
          <label htmlFor="lastName" className={label}>
            Last Name
          </label>
          <input id="lastName" value={v.lastName} onChange={set('lastName')} placeholder="Your Last Name" className={field()} />
        </div>
      </div>
      <div>
        <label htmlFor="phone" className={label}>
          Phone
        </label>
        <div className="flex">
          <span className="grid h-[73px] w-[121px] shrink-0 place-items-center rounded-l-[3px] bg-[#f2f2f2] text-xl font-bold text-ink max-md:h-14 max-md:w-20 max-md:text-base">+62</span>
          <input id="phone" inputMode="tel" value={v.phone} onChange={set('phone')} placeholder="Your Phone Number" className={`${field(errors.phone)} rounded-l-none`} aria-invalid={!!errors.phone} aria-describedby="phone-error" />
        </div>
        <Err k="phone" />
      </div>
      <div>
        <label htmlFor="email" className={label}>
          Email
        </label>
        <input id="email" type="email" value={v.email} onChange={set('email')} placeholder="Your Email Address" className={field(errors.email)} aria-invalid={!!errors.email} aria-describedby="email-error" />
        <Err k="email" />
      </div>
      <div>
        <label htmlFor="company" className={label}>
          Company
        </label>
        <input id="company" value={v.company} onChange={set('company')} placeholder="Your Company" className={field()} />
      </div>
      <div>
        <label htmlFor="message" className={label}>
          Project Information
        </label>
        <textarea
          id="message"
          rows={7}
          value={v.message}
          onChange={set('message')}
          placeholder="Describe what you want to create"
          className={field(errors.message, true)}
          aria-invalid={!!errors.message}
          aria-describedby="message-error"
        />
        <Err k="message" />
      </div>
      <button type="submit" className="bg-gold-gradient mt-4 h-[80px] w-full rounded-[3px] text-xl max-md:h-16 max-md:text-lg font-bold text-white hover:brightness-105">
        Submit
      </button>
    </form>
  )
}
