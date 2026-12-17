import { useField } from 'formik'
import { Eye, EyeOff } from 'lucide-react'
import { useId, useState, type InputHTMLAttributes } from 'react'

interface FormInputProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, 'name'> {
  name: string
  label: string
  required?: boolean
  helperText?: string
}

export function FormInput({
  name,
  label,
  type = 'text',
  required = false,
  helperText,
  className = '',
  id,
  ...rest
}: FormInputProps) {
  const [field, meta] = useField(name)
  const [showPassword, setShowPassword] = useState(false)
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`

  const isPassword = type === 'password'
  const resolvedType = isPassword ? (showPassword ? 'text' : 'password') : type
  const hasError = Boolean(meta.touched && meta.error)

  return (
    <div className="w-full">
      <div className="relative">
        <label
          htmlFor={inputId}
          className={`pointer-events-none absolute -top-2 left-3 z-10 bg-white px-1 text-[11px] font-medium leading-none transition-colors ${
            hasError
              ? 'text-red-600'
              : 'text-slate-500 peer-focus:text-brand-600'
          }`}
        >
          {label}
          {required && (
            <span className="ml-0.5 text-slate-400" aria-hidden="true">
              *
            </span>
          )}
        </label>

        <input
          {...field}
          {...rest}
          id={inputId}
          type={resolvedType}
          aria-invalid={hasError}
          aria-describedby={hasError ? errorId : undefined}
          className={`peer h-11 w-full rounded-md border bg-white px-3.5 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-colors ${
            isPassword ? 'pr-10' : ''
          } ${
            hasError
              ? 'border-red-500 focus:border-red-600 focus:ring-2 focus:ring-red-500/15'
              : 'border-slate-300 focus:border-brand-600 focus:ring-2 focus:ring-brand-600/15'
          } disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-400 ${className}`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
            className="absolute inset-y-0 right-0 flex items-center px-3 text-slate-500 hover:text-slate-700 focus:outline-none focus-visible:text-brand-600 cursor-pointer"
          >
            {showPassword ? (
              <EyeOff className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Eye className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        )}
      </div>

      {hasError ? (
        <p id={errorId} role="alert" className="mt-1.5 text-xs text-red-600">
          {meta.error}
        </p>
      ) : helperText ? (
        <p className="mt-1.5 text-xs text-slate-500">{helperText}</p>
      ) : null}
    </div>
  )
}
