'use client'

import { useEffect } from 'react'

const ADSENSE_CLIENT = 'ca-pub-6942703237637346'

export default function AdScripts() {
  useEffect(() => {
    const id = 'adsbygoogle-loader'
    if (document.getElementById(id)) return
    const script = document.createElement('script')
    script.id = id
    script.async = true
    script.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${ADSENSE_CLIENT}`
    script.crossOrigin = 'anonymous'
    document.head.appendChild(script)
  }, [])

  return null
}
