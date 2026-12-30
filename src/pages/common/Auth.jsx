import { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowLeft, Eye, EyeOff, LockKeyhole, Mail, ShieldCheck, ShoppingBag, Store } from 'lucide-react'
import { useStore } from '../../store/useStore'
import Button from '../../components/ui/Button'

export default function Auth() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const {
    setRole, setSellerType, login, pendingAction, setPendingAction,
    setSellerVerification, toast,
  } = useStore()
  const [step, setStep] = useState(searchParams.get('verification') ? 'seller-pending' : searchParams.get('onboarding') ? 'onboarding' : 'role')
  const [mode, setMode] = useState('login')
  const [role, chooseRole] = useState(null)
  const [mobile, setMobile] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [name, setName] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [terms, setTerms] = useState(false)
  const [otpSent, setOtpSent] = useState(false)
  const [otp, setOtp] = useState(['', '', '', '', '', ''])
  const [resendSeconds, setResendSeconds] = useState(30)
  const [loading, setLoading] = useState(false)
  const [errors, setErrors] = useState({})
  const otpRefs = useRef([])

  useEffect(() => {
    if (!otpSent || resendSeconds <= 0) return
    const timer = setTimeout(() => setResendSeconds((value) => value - 1), 1000)
    return () => clearTimeout(timer)
  }, [otpSent, resendSeconds])

  const choose = (value) => {
    chooseRole(value)
    setRole(value)
  }

  const validateBasic = () => {
    const next = {}
    const hasMobile = /^\d{10}$/.test(mobile)
    const hasEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    if (!hasMobile && !hasEmail) next.identifier = 'Enter either a mobile number or email'
    if (mobile && !hasMobile) next.mobile = 'Enter a valid 10-digit mobile number'
    if (mode === 'register' && name.trim().length < 2) next.name = 'Enter your name'
    if (email && !hasEmail) next.email = 'Enter a valid email'
    if (hasEmail && password.length < 6) next.password = 'Password must be at least 6 characters'
    if (mode === 'register' && hasMobile && !hasEmail && password.length > 0 && password.length < 6) next.password = 'Password must be at least 6 characters'
    if (mode === 'register' && !terms) next.terms = 'Accept Terms & Privacy to continue'
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const finishLogin = () => {
    login(mobile, role || 'buyer', { name, email })
    toast(role === 'seller' ? 'Seller account submitted' : 'Welcome to WoodMart')
    if (role === 'seller') {
      setSellerVerification('Pending')
      setStep('seller-pending')
      return
    }
    const next = pendingAction?.path || '/buyer'
    const quantity = pendingAction?.quantity
    const separator = next.includes('?') ? '&' : '?'
    const destination = quantity ? `${next}${separator}place=1&qty=${encodeURIComponent(quantity)}` : next
    setPendingAction(null)
    navigate(destination)
  }

  const sendOtp = () => {
    if (!/^\d{10}$/.test(mobile)) {
      setErrors({ mobile: 'Enter a valid 10-digit mobile number' })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setOtpSent(true)
      setResendSeconds(30)
      setOtp(['', '', '', '', '', ''])
      otpRefs.current[0]?.focus()
    }, 650)
  }

  const verifyOtp = () => {
    if (otp.join('') !== '123456') {
      setErrors({ otp: 'Use the demo OTP 123456' })
      return
    }
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (role) finishLogin()
      else {
        toast('Account recovery verified')
        setStep('auth')
      }
    }, 650)
  }

  const submitEmail = (event) => {
    event.preventDefault()
    if (!validateBasic()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      finishLogin()
    }, 650)
  }

  const guest = () => {
    login('', 'buyer', { name: 'Guest Buyer' })
    setPendingAction(null)
    navigate(pendingAction?.path || '/buyer')
  }

  const continueToRole = () => setStep('role')
  const goHome = () => navigate('/landing', { replace: true })

  if (step === 'seller-pending') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>Verification Pending</strong><span /></header>
        <section className="auth-content status-center">
          <ShieldCheck size={58} className="approved-icon" />
          <h1>Your seller account is under review</h1>
          <p>Complete your store profile while verification is pending. You cannot publish new listings until approved.</p>
          <Button className="full" onClick={() => navigate('/seller/profile')}>Complete Store Profile</Button>
          <button className="text-button" onClick={() => navigate('/landing')}>Back to marketplace</button>
        </section>
      </div>
    )
  }

  if (step === 'onboarding') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>Welcome</strong><span /></header>
        <section className="auth-content onboarding-content">
          <div className="eyebrow">WOOD MART</div>
          <h1>Buy quality wood. Sell with confidence.</h1>
          <p>Source timber, plywood, furniture materials and trusted wood services in one marketplace.</p>
          <div className="onboarding-visual"><ShoppingBag size={42} /><div><strong>Verified suppliers</strong><span>Transparent quotes and secure enquiries</span></div></div>
          <Button className="full" onClick={continueToRole}>Get Started</Button>
        </section>
      </div>
    )
  }

  if (step === 'forgot') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>Account Recovery</strong><span /></header>
        <section className="auth-content">
          <div className="eyebrow">FORGOT PASSWORD</div>
          <h1>Recover your account</h1>
          <p>Enter your registered mobile number or email to receive a recovery code.</p>
          <label className="recovery-field"><span><Mail size={14} /> Email or mobile</span><input value={email || mobile} onChange={(event) => { setEmail(event.target.value); setMobile(event.target.value.replace(/\D/g, '').slice(-10)) }} /></label>
          <Button className="full" loading={loading} onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); setStep('otp'); setOtpSent(true) }, 650) }}>Send recovery code</Button>
        </section>
      </div>
    )
  }

  if (step === 'otp') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>Verify OTP</strong><span /></header>
        <section className="auth-content">
          <div className="eyebrow">ACCOUNT RECOVERY</div>
          <h1>Enter the 6-digit code</h1>
          <p>Demo code: 123456</p>
          <div className="otp-boxes">
            {otp.map((digit, index) => (
              <input
                key={index}
                ref={(node) => { otpRefs.current[index] = node }}
                value={digit}
                inputMode="numeric"
                maxLength={1}
                onChange={(event) => {
                  const value = event.target.value.replace(/\D/g, '')
                  const next = [...otp]
                  next[index] = value
                  setOtp(next)
                  if (value && index < 5) otpRefs.current[index + 1]?.focus()
                }}
                onKeyDown={(event) => {
                  if (event.key === 'Backspace' && !otp[index] && index > 0) otpRefs.current[index - 1]?.focus()
                }}
              />
            ))}
          </div>
          {errors.otp && <small className="field-error otp-error">{errors.otp}</small>}
          <Button className="full" loading={loading} onClick={verifyOtp}>Verify & continue</Button>
          <button className="text-button" disabled={resendSeconds > 0} onClick={() => resendSeconds <= 0 && setResendSeconds(30)}>
            {resendSeconds > 0 ? `Resend OTP in 0:${String(resendSeconds).padStart(2, '0')}` : 'Resend OTP'}
          </button>
        </section>
      </div>
    )
  }

  if (step === 'role') {
    return (
      <div className="auth-page">
        <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>WoodMart</strong><span /></header>
        <section className="auth-content">
          <div className="eyebrow">GET STARTED</div>
          <h1>How will you use WoodMart?</h1>
          <p>Select your account type.</p>
          <div className="role-grid">
            <button className={role === 'buyer' ? 'role-card selected' : 'role-card'} onClick={() => choose('buyer')}><ShoppingBag /><strong>I'm a Buyer</strong><span>Discover wood and request quotes</span></button>
            <button className={role === 'seller' ? 'role-card selected' : 'role-card'} onClick={() => choose('seller')}><Store /><strong>I'm a Seller</strong><span>Manage stock and receive leads</span></button>
          </div>
          <Button className="full" disabled={!role} onClick={() => setStep('auth')}>Continue</Button>
        </section>
      </div>
    )
  }

  return (
    <div className="auth-page">
      <header className="auth-header"><button className="icon-btn" onClick={goHome}><ArrowLeft size={20} /></button><strong>{role === 'seller' ? 'Seller Account' : 'Buyer Account'}</strong><span /></header>
      <section className="auth-content">
        <div className="auth-tabs">
          <button className={mode !== 'register' ? 'active' : ''} onClick={() => setMode('login')}>Login</button>
          <button className={mode === 'register' ? 'active' : ''} onClick={() => setMode('register')}>Register</button>
        </div>
        {mode === 'register' && (
          <label className="auth-field"><span>Name *</span><input value={name} onChange={(event) => setName(event.target.value)} placeholder="Full name" />{errors.name && <small className="field-error">{errors.name}</small>}</label>
        )}
        <div className="auth-identifiers">
          <label className="auth-field"><span>Mobile number {mode === 'register' ? '' : '(optional)'}</span><div className="phone-input"><span>+91</span><input value={mobile} inputMode="numeric" maxLength={10} onChange={(event) => setMobile(event.target.value.replace(/\D/g, ''))} /></div>{errors.mobile && <small className="field-error">{errors.mobile}</small>}</label>
          <div className="auth-divider compact"><span>OR</span></div>
          <label className="auth-field"><span>Email {mode === 'register' ? '' : '(optional)'}</span><input value={email} type="email" onChange={(event) => setEmail(event.target.value)} placeholder="name@example.com" />{errors.email && <small className="field-error">{errors.email}</small>}</label>
          {errors.identifier && <small className="field-error identifier-error">{errors.identifier}</small>}
        </div>
        <div className="auth-methods">
          <Button className="full" loading={loading} onClick={sendOtp}>Continue with Mobile OTP</Button>
          {otpSent && (
            <button className="auth-otp-row" onClick={() => setStep('otp')}>
              <span>Enter 6-digit OTP</span><strong>{otp.join('').length ? `${otp.join('').length}/6 entered` : 'Demo 123456'}</strong>
            </button>
          )}
        </div>
        <div className="auth-divider"><span>or</span></div>
        <form onSubmit={submitEmail}>
          <label className="auth-field"><span>Password {email ? '*' : '(for email login)'}</span><div className="password-field"><input value={password} type={showPassword ? 'text' : 'password'} onChange={(event) => setPassword(event.target.value)} /><button type="button" onClick={() => setShowPassword((value) => !value)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></div>{errors.password && <small className="field-error">{errors.password}</small>}</label>
          {mode !== 'register' && <button type="button" className="forgot-link" onClick={() => setStep('forgot')}>Forgot password?</button>}
          {mode === 'register' && (
            <label className="terms-row"><input type="checkbox" checked={terms} onChange={(event) => setTerms(event.target.checked)} /><span>I agree to the Terms & Privacy Policy</span></label>
          )}
          {errors.terms && <small className="field-error">{errors.terms}</small>}
          <Button type="submit" className="full" loading={loading}>{mode === 'register' ? 'Create Account' : 'Login'}</Button>
        </form>
        <button className="google-button" onClick={() => { setLoading(true); setTimeout(() => { setLoading(false); finishLogin() }, 650) }}><LockKeyhole size={16} /> Continue with Google (mock)</button>
        {role === 'buyer' && <button className="text-button" onClick={guest}>Continue as Guest</button>}
      </section>
    </div>
  )
}
