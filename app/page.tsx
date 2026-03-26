import Hero from '../components/Hero'

export default function Page(){
  return (
    <div>
      <Hero />
      <section className="site-container py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold text-gyefam">Extension Support</h3>
            <p className="mt-2 text-sm text-gray-700">Practical training and one-on-one support for oil palm farmers to improve productivity and sustainability.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold text-gyefam">Farm Services</h3>
            <p className="mt-2 text-sm text-gray-700">Maintenance services including pruning, weeding, harvesting and farm record keeping.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow">
            <h3 className="text-xl font-bold text-gyefam">Market Access</h3>
            <p className="mt-2 text-sm text-gray-700">A marketplace for members to trade produce directly with standardized pricing and delivery options.</p>
          </div>
        </div>
      </section>
    </div>
  )
}
