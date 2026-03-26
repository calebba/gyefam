export default function Hero(){
  return (
    <section className="bg-gradient-to-r from-gyefam to-gyefam-light text-white py-20">
      <div className="site-container">
        <h2 className="text-4xl md:text-5xl font-extrabold">Empowering Farmers</h2>
        <p className="mt-4 max-w-2xl text-lg opacity-90">Training, extension support and modern farm services that increase yield, reduce costs, and promote sustainability.</p>
        <div className="mt-6 flex gap-4">
          <a href="/about" className="px-6 py-3 rounded-md bg-white text-gyefam font-semibold">Learn More</a>
          <a href="mailto:gyefam.gh@gmail.com" className="px-6 py-3 rounded-md border-2 border-white/30">Contact Us</a>
        </div>
      </div>
    </section>
  )
}
