import { useState, useCallback } from 'react'

export function useForm(initialValues = {}) {
  const [values, setValues] = useState(initialValues)
  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const handleChange = useCallback((field) => (e) => {
    const val = e.target?.value !== undefined ? e.target.value : e
    setValues((prev) => ({ ...prev, [field]: val }))
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }, [errors])

  const setValue = useCallback((field, value) => {
    setValues((prev) => ({ ...prev, [field]: value }))
  }, [])

  const setFormValues = useCallback((newValues) => {
    setValues(newValues)
  }, [])

  const setFormErrors = useCallback((errs) => {
    setErrors(errs)
  }, [])

  const reset = useCallback(() => {
    setValues(initialValues)
    setErrors({})
    setSubmitted(false)
  }, [initialValues])

  const handleSubmit = useCallback(
    (onSubmit) => (e) => {
      e?.preventDefault()
      setSubmitted(true)
      return onSubmit?.(values)
    },
    [values]
  )

  const validate = useCallback((rules) => {
    const newErrors = {}
    for (const [field, rule] of Object.entries(rules)) {
      if (typeof rule === 'function') {
        const err = rule(values[field], values)
        if (err) newErrors[field] = err
      }
    }
    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }, [values])

  return {
    values,
    errors,
    submitted,
    handleChange,
    setValue,
    setFormValues,
    setFormErrors,
    reset,
    handleSubmit,
    validate,
  }
}
