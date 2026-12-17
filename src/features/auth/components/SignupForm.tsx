import axios from 'axios'
import { Form, Formik, type FormikHelpers } from 'formik'
import { Link } from 'react-router-dom'
import { AlertBanner } from '../../../components/ui/AlertBanner'
import { Button } from '../../../components/ui/Button'
import { FormInput } from '../../../components/ui/FormInput'
import { useAuth } from '../../../hooks/useAuth'
import type { CreateUserRequest } from '../../../types/auth'
import { getApiErrorMessage } from '../../../utils/error'
import { useCreateUserMutation } from '../hooks/useAuthMutations'
import { signupValidationSchema } from '../validation/authSchemas'

const INITIAL_VALUES: CreateUserRequest = {
  name: '',
  email: '',
}

export function SignupForm() {
  const { isAuthenticated } = useAuth()
  const createUserMutation = useCreateUserMutation()

  const handleSubmit = async (
    values: CreateUserRequest,
    helpers: FormikHelpers<CreateUserRequest>,
  ) => {
    createUserMutation.reset()

    try {
      await createUserMutation.mutateAsync({
        name: values.name.trim(),
        email: values.email.trim(),
      })
      helpers.resetForm()
    } catch {
      // Error state is handled by createUserMutation.error
    } finally {
      helpers.setSubmitting(false)
    }
  }

  const isForbidden =
    axios.isAxiosError(createUserMutation.error) &&
    createUserMutation.error.response?.status === 403

  return (
    <Formik<CreateUserRequest>
      initialValues={INITIAL_VALUES}
      validationSchema={signupValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ isSubmitting }) => (
        <Form noValidate className="space-y-5">
          <div className="space-y-1">
            <h2 className="text-base font-semibold text-slate-900">
              Create User Account
            </h2>
            <p className="text-xs text-slate-500">
              Register a new user for Crowd Management access.
            </p>
          </div>

          {createUserMutation.isSuccess && (
            <AlertBanner variant="success" title="Account created">
              {createUserMutation.data?.message || 'User created successfully.'}
            </AlertBanner>
          )}

          {createUserMutation.isError && (
            <AlertBanner variant="error">
              <p>
                {getApiErrorMessage(
                  createUserMutation.error,
                  'Unable to create user. Please check your details.',
                )}
              </p>
              {isForbidden && !isAuthenticated && (
                <p className="mt-1 text-[11px] text-red-700/90">
                  Admin privileges are required to create users. Please sign in
                  with an admin account first.
                </p>
              )}
            </AlertBanner>
          )}

          <FormInput
            name="name"
            label="Full Name"
            type="text"
            required
            autoComplete="name"
            placeholder="John Doe"
          />

          <FormInput
            name="email"
            label="Email"
            type="email"
            required
            autoComplete="email"
            placeholder="johndoe@example.com"
          />

          <Button
            type="submit"
            fullWidth
            isLoading={isSubmitting || createUserMutation.isPending}
            loadingText="Creating account..."
            className="mt-1"
          >
            Create Account
          </Button>

          <p className="pt-1 text-center text-xs text-slate-500">
            {isAuthenticated ? (
              <>
                Return to{' '}
                <Link
                  to="/overview"
                  className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
                >
                  Overview Dashboard
                </Link>
              </>
            ) : (
              <>
                Already have an account?{' '}
                <Link
                  to="/login"
                  className="font-medium text-brand-600 hover:text-brand-700 hover:underline"
                >
                  Login
                </Link>
              </>
            )}
          </p>
        </Form>
      )}
    </Formik>
  )
}
