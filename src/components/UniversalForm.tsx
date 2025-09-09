import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle, AlertCircle } from 'lucide-react'
import API_CONFIG from '../config/api'

interface FormProps {
  formType: 'contact' | 'feedback' | 'newsletter' | 'bug'
  title?: string
  placeholder?: {
    name?: string
    email?: string
    message?: string
  }
  fields?: ('name' | 'email' | 'message' | 'subject')[]
  onSuccess?: (response: any) => void
  onError?: (error: any) => void
  className?: string
}

interface FormData {
  name: string
  email: string
  message: string
  subject?: string
}

interface SubmitStatus {
  type: 'success' | 'error' | null
  message: string
}

const UniversalForm: React.FC<FormProps> = ({
  formType,
  title,
  placeholder = {},
  fields = ['name', 'email', 'message'],
  onSuccess,
  onError,
  className = ''
}) => {
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    message: '',
    subject: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitStatus, setSubmitStatus] = useState<SubmitStatus>({ type: null, message: '' })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitStatus({ type: null, message: '' })

    try {
      const response = await fetch(`${API_CONFIG.getEmailBackendURL()}/send`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          form_type: formType,
          name: formData.name,
          email: formData.email,
          message: formData.message,
          subject: formData.subject,
          feedback: formType === 'feedback' ? formData.message : undefined
        })
      })

      const result = await response.json()

      if (response.ok && result.success) {
        const successMessage = getSuccessMessage(formType)
        setSubmitStatus({
          type: 'success',
          message: successMessage
        })
        
        // Reset form
        setFormData({
          name: '',
          email: '',
          message: '',
          subject: ''
        })

        if (onSuccess) onSuccess(result)
      } else {
        throw new Error(result.error || 'Failed to send message')
      }
    } catch (error) {
      console.error('Form submission error:', error)
      const errorMessage = getErrorMessage(error as Error)
      setSubmitStatus({
        type: 'error',
        message: errorMessage
      })

      if (onError) onError(error)
    } finally {
      setIsSubmitting(false)
    }
  }

  const getSuccessMessage = (type: string): string => {
    switch (type) {
      case 'contact':
        return '✅ Thank you for contacting us! We\'ll get back to you within 24 hours.'
      case 'feedback':
        return '✅ Your feedback has been received! We appreciate your input.'
      case 'newsletter':
        return '✅ Successfully subscribed! You\'ll receive updates about NSUT Campus Genie.'
      case 'bug':
        return '✅ Bug report submitted! Our team will investigate this issue.'
      default:
        return '✅ Your message has been sent successfully!'
    }
  }

  const getErrorMessage = (error: Error): string => {
    if (error.name === 'TypeError' && error.message.includes('fetch')) {
      return '❌ Connection failed. Please check if the email server is running at localhost:3001'
    }
    return `❌ Failed to send message: ${error.message}. Please try again later.`
  }

  const getFormTitle = (): string => {
    if (title) return title
    
    switch (formType) {
      case 'contact':
        return 'Contact Us'
      case 'feedback':
        return 'Share Your Feedback'
      case 'newsletter':
        return 'Subscribe to Newsletter'
      case 'bug':
        return 'Report a Bug'
      default:
        return 'Get in Touch'
    }
  }

  const shouldShowField = (field: string): boolean => {
    if (formType === 'newsletter' && field !== 'email') return false
    return fields.includes(field as any)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`relative overflow-hidden rounded-2xl border border-white/10 shadow-lg backdrop-blur-xl bg-white/5 p-8 ${className}`}
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-cyan-500/20 to-purple-600/20 blur-2xl opacity-20"></div>
      
      <div className="relative z-10">
        <h3 className="text-2xl font-bold text-white mb-6 text-center">
          {getFormTitle()}
        </h3>

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Status Message */}
          {submitStatus.type && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className={`p-4 rounded-xl border-l-4 ${
                submitStatus.type === 'success'
                  ? 'bg-green-500/20 border-green-400 text-green-400'
                  : 'bg-red-500/20 border-red-400 text-red-400'
              }`}
            >
              <div className="flex items-center">
                {submitStatus.type === 'success' ? (
                  <CheckCircle className="w-5 h-5 mr-2" />
                ) : (
                  <AlertCircle className="w-5 h-5 mr-2" />
                )}
                <p className="text-sm font-medium">{submitStatus.message}</p>
              </div>
            </motion.div>
          )}

          {/* Name Field */}
          {shouldShowField('name') && (
            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-2">
                Name*
              </label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder={placeholder.name || "Enter your name"}
                required
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 text-white placeholder-gray-400"
              />
            </div>
          )}

          {/* Email Field */}
          {shouldShowField('email') && (
            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                Email*
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                placeholder={placeholder.email || "Enter your email"}
                required
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 text-white placeholder-gray-400"
              />
            </div>
          )}

          {/* Subject Field */}
          {shouldShowField('subject') && (
            <div>
              <label htmlFor="subject" className="block text-sm font-medium text-gray-300 mb-2">
                Subject*
              </label>
              <input
                type="text"
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleInputChange}
                placeholder="Enter subject"
                required
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 text-white placeholder-gray-400"
              />
            </div>
          )}

          {/* Message Field */}
          {shouldShowField('message') && (
            <div>
              <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-2">
                {formType === 'feedback' ? 'Feedback*' : formType === 'bug' ? 'Bug Description*' : 'Message*'}
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleInputChange}
                placeholder={placeholder.message || `Enter your ${formType === 'feedback' ? 'feedback' : formType === 'bug' ? 'bug description' : 'message'}`}
                rows={formType === 'newsletter' ? 3 : 5}
                required
                className="w-full px-4 py-3 bg-white/10 backdrop-blur-xl border border-white/20 rounded-xl focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none transition-all duration-300 resize-none text-white placeholder-gray-400"
              />
            </div>
          )}

          {/* Submit Button */}
          <motion.button
            type="submit"
            disabled={isSubmitting}
            whileHover={{ scale: isSubmitting ? 1 : 1.02 }}
            whileTap={{ scale: isSubmitting ? 1 : 0.98 }}
            className={`w-full flex items-center justify-center font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg ${
              isSubmitting
                ? 'bg-gray-600 cursor-not-allowed'
                : getButtonColor(formType)
            } text-white`}
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Sending...
              </>
            ) : (
              <>
                <Send className="w-5 h-5 mr-2" />
                {getButtonText(formType)}
              </>
            )}
          </motion.button>
        </form>
      </div>
    </motion.div>
  )
}

const getButtonColor = (formType: string): string => {
  switch (formType) {
    case 'contact':
      return 'bg-gradient-to-r from-cyan-500 to-purple-600 hover:from-purple-600 hover:to-cyan-500'
    case 'feedback':
      return 'bg-gradient-to-r from-green-500 to-emerald-600 hover:from-emerald-600 hover:to-green-500'
    case 'newsletter':
      return 'bg-gradient-to-r from-orange-500 to-amber-600 hover:from-amber-600 hover:to-orange-500'
    case 'bug':
      return 'bg-gradient-to-r from-red-500 to-rose-600 hover:from-rose-600 hover:to-red-500'
    default:
      return 'bg-gradient-to-r from-blue-500 to-indigo-600 hover:from-indigo-600 hover:to-blue-500'
  }
}

const getButtonText = (formType: string): string => {
  switch (formType) {
    case 'contact':
      return 'Send Message'
    case 'feedback':
      return 'Submit Feedback'
    case 'newsletter':
      return 'Subscribe'
    case 'bug':
      return 'Report Bug'
    default:
      return 'Submit'
  }
}

export default UniversalForm
