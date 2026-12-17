import { Form, Formik, type FormikHelpers } from 'formik'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { AlertBanner } from '../../../components/ui/AlertBanner'
import { Button } from '../../../components/ui/Button'
import { FormInput } from '../../../components/ui/FormInput'
import { useAuth } from '../../../hooks/useAuth'
import type { LoginRequest } from '../../../types/auth'
import { getApiErrorMessage } from '../../../utils/error'
import { useLoginMutation } from '../hooks/useAuthMutations'
import { loginValidationSchema } from '../validation/authSchemas'

interface LocationState {
  from?: {
    pathname: string
  }
}

const INITIAL_VALUES: LoginRequest = {
  email: '',
  password: '',
}

export function LoginForm() {
  const { login } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const loginMutation = useLoginMutation()

  const state = location.state as LocationState | null
  const redirectPath = state?.from?.pathname || '/overview'

  const handleSubmit = async (
    values: LoginRequest,
    helpers: FormikHelpers<LoginRequest>,
  ) => {
    loginMutation.reset()

    try {
      const response = await loginMutation.mutateAsync({
        email: values.email.trim(),
        password: values.password,
      })

      if (!response?.token) {
        throw new Error('Authentication succeeded but no token was returned.')
      }

      login(response.token)
      navigate(redirectPath, { replace: true })
    } catch {
      // Error state is handled by loginMutation.error
    } finally {
      helpers.setSubmitting(false)
    }
  }

  return (
    <Formik<LoginRequest>
      initialValues={INITIAL_VALUES}
      validationSchema={loginValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form noValidate className="space-y-5">
          {loginMutation.isError && (
            <AlertBanner variant="error">
              {getApiErrorMessage(
                loginMutation.error,
                'Invalid email or password. Please try again.',
              )}
            </AlertBanner>
          )}

          <FormInput
            name="email"
            label="Log In"
            type="email"
            required
            autoComplete="email"
            placeholder="Enter your email"
          />

          <FormInput
            name="password"
            label="Password"
            type="password"
            required
            autoComplete="current-password"
            placeholder="Enter your password"
          />

          <Button
            type="submit"
            fullWidth
            isLoading={isSubmitting || loginMutation.isPending}
            loadingText="Signing in..."
            className="mt-1"
          >
            Login
          </Button>

          <p className="pt-1 text-center text-xs text-slate-500">
            Need to onboard a new user?{' '}
            <Link
              to="/signup"
              className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
            >
              Sign up
            </Link>
          </p>
        </Form>
      )}
    </Formik>
  )
}
