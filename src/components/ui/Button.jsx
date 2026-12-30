export default function Button({ children, variant = 'primary', className = '', type = 'button', loading = false, disabled = false, ...props }) {
  return <button type={type} className={`btn btn-${variant} ${className}`} disabled={disabled || loading} {...props}>{loading ? 'Please wait...' : children}</button>
}
