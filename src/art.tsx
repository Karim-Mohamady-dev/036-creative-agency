export default function HeroArt({ alt }: { alt: string }) {
  return (
    <svg viewBox="0 0 640 420" role="img" aria-label={alt} className="h-auto w-full" preserveAspectRatio="xMidYMid slice">
      <rect width="640" height="420" fill="#181818" />
      <rect x="60" y="60" width="200" height="200" rx="24" fill="#7C6CFF" />
      <circle cx="430" cy="140" r="90" fill="#E8C86A" />
      <rect x="330" y="230" width="250" height="130" rx="24" fill="#FFFFFF" />
      <rect x="60" y="290" width="240" height="70" rx="16" fill="#2E6B4F" />
      <g fill="#FFFFFF"><rect x="90" y="100" width="140" height="12" rx="6" /><rect x="90" y="130" width="100" height="12" rx="6" /><rect x="90" y="160" width="120" height="12" rx="6" /></g>
      <path d="M430 80 L470 140 L430 200 L390 140 Z" fill="#181818" />
      <circle cx="430" cy="140" r="18" fill="#E8C86A" />
      <g fill="#181818"><rect x="360" y="260" width="190" height="10" rx="5" /><rect x="360" y="284" width="140" height="10" rx="5" /><rect x="360" y="308" width="160" height="10" rx="5" /></g>
      <g fill="#FFFFFF"><rect x="90" y="312" width="180" height="10" rx="5" /><rect x="90" y="334" width="120" height="10" rx="5" /></g>
      <circle cx="560" cy="60" r="16" fill="#E8C86A" />
    </svg>
  )
}
