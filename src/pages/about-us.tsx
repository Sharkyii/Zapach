import Head from 'next/head'
import { motion } from 'framer-motion'

export default function AboutUs() {
  return (
    <>
      <Head>
        <title>About Us | Zapach International</title>
      </Head>

      <section className="min-h-[40vh] bg-[var(--primary)] flex flex-col justify-center items-center text-center text-white px-5">
        <h1 className="font-['Playfair_Display'] text-5xl mb-4">About Zapach</h1>
        <p className="max-w-xl opacity-90">A Mahesana-based pioneer in the aroma industry since 2014.</p>
      </section>

      <section className="section-padding">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <img
            src="https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=800"
            alt="Extraction Facility"
            className="rounded-2xl shadow-lg w-full h-[420px] object-cover"
          />
          <div>
            <h2 className="font-['Playfair_Display'] text-3xl mb-6 text-[var(--primary)]">Our Journey</h2>
            <p className="mb-6">
              Zapach International is a Mahesana (Gujarat, India) based company operating since 2014.
              Under the leadership of Mr. Hardik Kansagara, we specialize in manufacturing,
              exporting, and supplying a diverse range of oils and aroma products.
            </p>
            <p className="mb-6">
              We are engaged in the manufacturing, exporting, and supplying of a wide variety of essential oils,
              oleoresins, carrier oils, flavours, fragrances, and specialized aroma solutions. All products are
              hygienically processed under controlled conditions to ensure maximum purity and safety.
            </p>
            <p>
              Operating for over 10 years, our expertise also extends to natural powders and allied products,
              enabling us to cater to a broad range of industries including pharmaceuticals, cosmetics, and
              aromatherapy.
            </p>
          </div>
        </div>
      </section>

      <section className="section-padding bg-[var(--light)]">
        <div className="section-title">
          <h2>Our Core Values</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: "Quality Assurance", desc: "Rigorous testing to ensure 100% purity and safety." },
            { title: "Hygienic Process", desc: "Manufactured under strictly controlled environmental conditions." },
            { title: "Reliable Logistics", desc: "Efficient supply chain for both domestic and global delivery." },
            { title: "Innovation", desc: "Continuous improvement in extraction and formulation techniques." }
          ].map((v, i) => (
            <div key={i} className="bg-white p-8 rounded-xl shadow-sm border-t-4 border-[var(--secondary)]">
              <h3 className="text-[var(--primary)] mb-3 text-lg font-bold">{v.title}</h3>
              <p className="text-sm text-gray-600">{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section-padding">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="font-['Playfair_Display'] text-4xl mb-6 text-[var(--primary)]">Our Vision & Mission</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 text-left mt-10">
            <div className="bg-emerald-50 p-10 rounded-3xl">
              <h3 className="text-2xl mb-4 text-emerald-800">Our Vision</h3>
              <p className="text-emerald-900/70">To be the global leader in natural aroma solutions, setting benchmarks for purity, sustainability, and quality in the essential oil industry.</p>
            </div>
            <div className="bg-amber-50 p-10 rounded-3xl">
              <h3 className="text-2xl mb-4 text-amber-800">Our Mission</h3>
              <p className="text-amber-900/70">To deliver premium, ethically sourced botanical extracts that empower businesses and enhance lives through the power of nature and science.</p>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
