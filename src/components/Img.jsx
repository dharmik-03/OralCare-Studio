import { useState } from 'react'

const FALLBACK = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='600'%3E%3Crect width='100%25' height='100%25' fill='%23eef2f6'/%3E%3Ctext x='50%25' y='50%25' fill='%239bb0c8' font-family='Arial' font-size='24' text-anchor='middle'%3EOralCare Studio%3C/text%3E%3C/svg%3E`

export default function Img({ src, alt, className = '', loading = 'lazy', ...rest }) {
  const [current, setCurrent] = useState(src)

  return (
    <img
      src={current}
      alt={alt}
      loading={loading}
      className={className}
      onError={() => setCurrent(FALLBACK)}
      {...rest}
    />
  )
}