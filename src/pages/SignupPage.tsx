import { AuthLayout } from '../features/auth/components/AuthLayout'
import { SignupForm } from '../features/auth/components/SignupForm'

export function SignupPage() {
  return (
    <AuthLayout>
      <SignupForm />
    </AuthLayout>
  )
}
