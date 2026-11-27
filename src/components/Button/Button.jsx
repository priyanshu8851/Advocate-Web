import './Button.css'
import {Link} from 'react-router-dom'
export default function Button({to, variant = 'primary', children, className = '', ...props}) {
  const classes = `button button--${variant} ${className}`
  return to ? <Link className={classes} to={to} {...props}>{children}</Link>
    : <button className={classes} {...props}>{children}</button>
}
