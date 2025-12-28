import Head from 'next/head'
import Link from 'next/link'

const categories = [
  { title: "Essential Oils", slug: "essential-oils", desc: "Pure extracts from nature's heart." },
  { title: "Oleoresins", slug: "oleoresins", desc: "Concentrated essence for industrial use." },
  { title: "Flavours", slug: "flavours", desc: "Premium food and beverage additives." },
  { title: "Fragrances", slug: "fragrances", desc: "Enchanting scents for every application." },
  { title: "Carrier Oils", slug: "carrier-oils", desc: "Pure base oils for aromatherapy." },
  { title: "Natural Powders", slug: "natural-powders", desc: "Hygienically processed botanical powders." }
]

export default function Category() {
  return (
    <>
      <Head>
        <title>Product Categories | Zapach International</title>
      </Head>

      <section className="min-h-[40vh] bg-[var(--primary)] flex flex-col justify-center items-center text-center text-white px-5">
        <h1 className="font-['Playfair_Display'] text-5xl mb-4">Our Spectrum</h1>
        <p className="max-w-xl opacity-90">Explore our comprehensive range of high-quality aroma solutions.</p>
      </section>

      <section className="section-padding">
        <div className="expertise-grid">
          {[
            { title: "Essential Oils", slug: "essential-oils", desc: "Pure extracts from nature's heart.", img: "https://images.unsplash.com/photo-1602928321679-560bb453f190?auto=format&fit=crop&q=80&w=400" },
            { title: "Oleoresins", slug: "oleoresins", desc: "Concentrated essence for industrial use.", img: "https://images.unsplash.com/photo-1532187863486-abf9bdad1b4c?auto=format&fit=crop&q=80&w=400" },
            { title: "Flavours", slug: "flavours", desc: "Premium food and beverage additives.", img: "https://images.unsplash.com/photo-1550989460-0adf9ea622e2?auto=format&fit=crop&q=80&w=400" },
            { title: "Fragrances", slug: "fragrances", desc: "Enchanting scents for every application.", img: "https://images.unsplash.com/photo-1541604193435-225878996233?auto=format&fit=crop&q=80&w=400" },
            { title: "Carrier Oils", slug: "carrier-oils", desc: "Pure base oils for aromatherapy.", img: "https://images.unsplash.com/photo-1611080626919-7cf5a9caab53?auto=format&fit=crop&q=80&w=400" },
            { title: "Natural Powders", slug: "natural-powders", desc: "Hygienically processed botanical powders.", img: "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?auto=format&fit=crop&q=80&w=400" }
          ].map((cat, idx) => (
            <Link href={`/categories/${cat.slug}`} className="expertise-card group" key={idx}>
              <div className="expertise-inner">
                <div className="expertise-face front border border-gray-100 flex flex-col items-center justify-center">
                  <h3 className="text-xl text-[var(--primary)] mb-2">{cat.title}</h3>
                  <span className="text-[var(--secondary)] text-sm font-bold">View Products →</span>
                </div>
                <div className="expertise-face back text-center p-0 overflow-hidden" style={{
                  background: `linear-gradient(rgba(6,78,59,.85),rgba(6,78,59,.85)), url("${cat.img}") center/cover`
                }}>
                  <p className="px-4 font-bold text-white text-lg">Premium {cat.title} Solutions</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="section-padding bg-[var(--light)]">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-['Playfair_Display'] text-3xl mb-8">Custom Formulations</h2>
          <p className="mb-10 text-gray-600">
            Beyond our standard categories, we specialize in creating custom blends and unique aroma solutions
            tailored to your specific industrial or pharmaceutical needs.
          </p>
          <img
            src="https://images.unsplash.com/photo-1576086213369-97a306d36557?auto=format&fit=crop&q=80&w=800"
            alt="Advanced Lab Setup"
            className="rounded-2xl shadow-lg w-full h-[400px] object-cover"
          />
        </div>
      </section>
    </>
  )
}
