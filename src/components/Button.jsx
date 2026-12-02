import styles from './Button.module.css'

const cx = (...names) => names.filter(Boolean).join(' ')

/** Link w formie przycisku. Linki zewnętrzne otwierają się w nowej karcie. */
export function ButtonLink({ href, children, variant = 'primary', size, icon: Icon, external, className, ...rest }) {
  const isExternal = external ?? /^https?:\/\//.test(href)
  return (
    <a
      href={href}
      className={cx(styles.button, styles[variant], size && styles[size], className)}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      <span>{children}</span>
      {Icon && <Icon className={styles.icon} size={16} strokeWidth={1.5} aria-hidden="true" />}
      {isExternal && <span className="visually-hidden"> (otwiera się w nowej karcie)</span>}
    </a>
  )
}

export function Button({ children, variant = 'outline', size, icon: Icon, className, type = 'button', ...rest }) {
  return (
    <button type={type} className={cx(styles.button, styles[variant], size && styles[size], className)} {...rest}>
      <span>{children}</span>
      {Icon && <Icon className={styles.icon} size={16} strokeWidth={1.5} aria-hidden="true" />}
    </button>
  )
}
