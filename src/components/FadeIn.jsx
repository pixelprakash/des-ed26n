import useFadeIn from '../hooks/useFadeIn'

export default function FadeIn({ children, className = '' }) {
  const ref = useFadeIn()
  return (
    <div ref={ref} className={`fade-in ${className}`}>
      {children}
    </div>
  )
}
