import './EnquiryForm.css'
import {useId, useRef} from 'react'
import {Link} from 'react-router-dom'
import {useForm} from 'react-hook-form'
import toast from 'react-hot-toast'
import {form} from '../../data/siteData'
import {submitEnquiry} from '../../services/enquiryService'
import {validPhone} from '../../utils/validators'
import Button from '../Button/Button'
export default function EnquiryForm() {
  const prefix = useId()
  const submitting = useRef(false)
  const {register, handleSubmit, reset, formState:{errors,isSubmitting}} = useForm()
  async function submit(values) {
    if (submitting.current) return
    submitting.current = true
    try {
      await submitEnquiry(values)
      toast.success('Your enquiry has been sent to the firm.')
      reset()
    } catch (error) {
      toast.error(error.message || 'Could not send your enquiry. Please try again.')
    } finally {submitting.current = false}
  }
  return <form className="enquiry-form" noValidate onSubmit={handleSubmit(submit)}>
    <h2>General Enquiry</h2><p className="enquiry-form__notice">{form.privacy_notice}</p>
    <div className="enquiry-form__honeypot" aria-hidden="true"><label htmlFor={`${prefix}-website`}>Leave this field empty</label><input id={`${prefix}-website`} tabIndex={-1} autoComplete="off" {...register('website')}/></div>
    <div className="enquiry-form__fields">
      {form.fields.map(field => {
        const id = `${prefix}-${field.name}`
        const error = errors[field.name]?.message
        const input = {
          id, 'aria-invalid':!!error, 'aria-describedby':error ? `${id}-error` : undefined,
          ...register(field.name,{
            required: field.type === 'checkbox' ? 'Please acknowledge the privacy notice.' : `${field.label} is required.`,
            setValueAs: value => typeof value === 'string' ? value.trim() : value,
            ...(field.type === 'email' && {pattern:{value:/^[^\s@]+@[^\s@]+\.[^\s@]+$/,message:'Enter a valid email address.'}}),
            ...(field.type === 'tel' && {validate:value => validPhone(value) || 'Enter a valid Indian mobile number.'}),
            ...(field.maxLength && {maxLength:{value:field.maxLength,message:`Use at most ${field.maxLength} characters.`}})
          })
        }
        const wide = ['subject','message','consent'].includes(field.name)
        return <div key={field.name} className={wide ? 'enquiry-form__wide' : undefined}>
          {field.type === 'checkbox' ? <div className="enquiry-form__consent"><input type="checkbox" {...input}/><label htmlFor={id}>I have read the <Link to="/privacy-policy" target="_blank" rel="noopener noreferrer">privacy policy</Link> and understand that submitting this form does not establish an advocate-client relationship.</label></div> : <>
            <label htmlFor={id}>{field.label}</label>
            {field.type === 'select' ? <select {...input}><option value="">Select an area</option>{field.options.map(option => <option key={option}>{option}</option>)}</select>
              : field.type === 'textarea' ? <textarea rows="5" maxLength={field.maxLength} {...input}/>
              : <input type={field.type} autoComplete={{fullName:'name',email:'email',phone:'tel'}[field.name]} {...input}/>}
          </>}
          {error && <p className="enquiry-form__error" id={`${id}-error`} role="alert">{error}</p>}
        </div>
      })}
    </div><Button type="submit" variant="dark" disabled={isSubmitting}>{isSubmitting ? 'Submitting…' : form.submit_button}</Button>
  </form>
}
