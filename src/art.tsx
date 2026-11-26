export default function HeroArt({ alt }: { alt: string }) {
  return (
    <img src="https://images.pexels.com/photos/4977459/pexels-photo-4977459.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1" alt={alt} loading="lazy" className="h-auto w-full object-cover" />
  )
}
