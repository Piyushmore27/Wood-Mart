import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams, Link } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, ShieldCheck } from 'lucide-react'
import { normalizeRole, useStore } from '../../store/useStore'
import Button from '../../components/ui/Button'
import { demoOtp, demoUsers } from '../../data/serviceData'
import { AUTO_APPROVE } from '../../config/verification'

const DEMO_USERS_KEY = 'woodmart-demo-users'

export default function Auth() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { login, pendingAction, setPendingAction, setSellerVerification, setRole, setUser, toast } = useStore()
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)
  const otpRefs = useRef([])

  const getSavedAccounts = () => {
    let localAccounts = []
    try {
      localAccounts = JSON.parse(localStorage.getItem(DEMO_USERS_KEY) || '[]')
    } catch {
      localAccounts = []
    }
    return [...demoUsers, ...localAccounts]
  }

  const mobileMode = /^\d{10}$/.test(identifier)
  const emailMode = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier)

  useEffect(() => {
    setErrors({})
  }, [identifier])

  const finishLogin = (account = null) => {
    const accountRole = account?.accountType || account?.role
    const role = normalizeRole(accountRole) || 'buyer'
    const name = account?.fullName || account?.name || (role === 'seller' ? 'Seller' : role === 'service_provider' ? 'Service Provider' : role === 'logistics_provider' ? 'Logistics Provider' : 'Buyer')
    login(identifier.replace(/\D/g, '').slice(-10), role, { name, email: emailMode ? identifier : account?.email || '' })
    setRole(role)
    setPendingAction(useStore.getState().pendingAction)

    if (role === 'seller' || role === 'service_provider') {
      const status = account?.verificationStatus
      const normalizedStatus = status === 'verified' || status === 'Approved' ? 'Approved' : 'Pending'
      const effectiveStatus = AUTO_APPROVE ? 'Approved' : normalizedStatus
      setSellerVerification(effectiveStatus)
      if (effectiveStatus !== 'Approved') {
        navigate('/auth?verification=pending', { replace: true })
        return
      }
    }

    const next = pendingAction?.path
    if (next) {
      const quantity = pendingAction?.quantity
      const separator = next.includes('?') ? '&' : '?'
      setPendingAction(null)
      navigate(quantity ? `${next}${separator}place=1&qty=${encodeURIComponent(quantity)}` : next, { replace: true })
      return
    }
    navigate(role === 'seller' ? '/seller'
      : role === 'service_provider' ? '/provider'
      : role === 'logistics_provider' ? '/logistics'
      : role === 'logistics_company' ? '/logistics'
      : role === 'truck_driver' ? '/driver'
      : role === 'manufacturer' ? '/manufacturer'
      : role === 'contractor' ? '/contractor'
      : '/buyer', { replace: true })
  }

  const sendOtp = () => {
    if (!mobileMode) {
      setErrors({ identifier: 'Enter a valid 10-digit mobile number or email address' })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOtpSent(true)
      setOtp(['', '', '', '', '', ''])
      otpRefs.current[0]?.focus()
    }, 500)
  }

  const verifyOtp = () => {
    if (otp.join('') !== demoOtp) {
      setErrors({ otp: `Use the demo OTP ${demoOtp}` })
      return
    }
    const account = getSavedAccounts().find((item) => item.mobile === identifier)
    finishLogin(account)
  }

  const submitEmail = (event) => {
    event.preventDefault()
    const nextErrors = {}
    if (!mobileMode && !emailMode) {
      nextErrors.identifier = 'Enter a valid 10-digit mobile number or email address'
      setErrors(nextErrors)
      return
    }
    if (password.length < 6) {
      nextErrors.password = 'Password must be at least 6 characters'
    }
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      return
    }
    const account = getSavedAccounts().find((item) =>
      mobileMode ? item.mobile === identifier : item.email?.toLowerCase() === identifier.toLowerCase()
    )
    if (account?.password && account.password !== password) {
      setErrors({ password: 'Incorrect password for this account' })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      finishLogin(account || (mobileMode
        ? { mobile: identifier, accountType: 'buyer', fullName: 'Buyer' }
        : { email: identifier, accountType: 'buyer', fullName: 'Buyer' }))
    }, 500)
  }

  const guest = () => {
    setUser(null)
    setRole(null)
    const next = pendingAction?.path
    setPendingAction(null)
    navigate(next || '/', { replace: true })
  }

  if (searchParams.get('verification') === 'pending') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={() => navigate('/landing')}><ArrowLeft size={20} /></button><strong>Verification Pending</strong><span /></header>
        <section className="auth-content status-center">
          <ShieldCheck size={58} className="approved-icon" />
          <h1>Your account is under review</h1>
          <p>Seller and Service Provider accounts remain pending until an administrator verifies them.</p>
          <Button className="full" onClick={() => navigate('/landing')}>Back to marketplace</Button>
        </section>
      </div>
    )
  }

  if (searchParams.get('onboarding') === '1') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={() => navigate('/landing')}><ArrowLeft size={20} /></button><strong>Welcome</strong><span /></header>
        <section className="auth-content onboarding-content">
          <div className="eyebrow">WOOD MART</div>
          <h1>Buy quality wood. Sell with confidence.</h1>
          <p>Source timber, plywood, furniture materials and trusted wood services in one marketplace.</p>
          <div className="onboarding-visual"><LockKeyhole size={42} /><div><strong>Verified suppliers</strong><span>Transparent quotes and secure enquiries</span></div></div>
          <Button className="full" onClick={() => navigate('/landing')}>Get Started</Button>
        </section>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <header className="auth-header"><button className="icon-btn" onClick={() => navigate('/')}><ArrowLeft size={20} /></button><strong>Login</strong><span /></header>
      <section className="auth-content">
        <div className="eyebrow">WELCOME BACK</div>
        <h1>Login to WoodMart</h1>
        <p>Use your mobile number or email to continue.</p>

        <label className="auth-field">
          <span>Mobile number or Email</span>
          <input
            value={identifier}
            inputMode={mobileMode ? 'numeric' : 'email'}
            onChange={(event) => setIdentifier(event.target.value.trim())}
            placeholder="10-digit mobile or name@email.com"
          />
          {(errors.identifier || (!mobileMode && !emailMode && identifier)) && (
            <small className="field-error">{errors.identifier || 'Enter a valid 10-digit mobile number or email address'}</small>
          )}
        </label>

        <form onSubmit={submitEmail}>
          <label className="auth-field">
            <span>Password</span>
            <div className="password-field">
              <input value={password} type={showPassword ? 'text' : 'password'} onChange={(event) => setPassword(event.target.value)} placeholder="Enter your password" />
              <button type="button" aria-label={showPassword ? 'Hide password' : 'Show password'} onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button>
            </div>
            {errors.password && <small className="field-error">{errors.password}</small>}
          </label>
          <button type="button" className="forgot-link" onClick={() => toast('Demo password recovery link sent')}>Forgot password?</button>
          <Button type="submit" className="full" loading={loading}>Login</Button>
        </form>

        <div className="auth-divider"><span>or</span></div>
        <button className="google-button" onClick={() => finishLogin()}><LockKeyhole size={16} /> Continue with Google (mock)</button>
        <button className="text-button" onClick={guest}>Continue as Guest</button>
        <p className="auth-register-link">New user? <Link to="/register">Register here</Link></p>
      </section>
    </div>
  )
}
