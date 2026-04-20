export default function SoySeedsDistributionWebsite() {
  const products = [
    {
      name: 'LENKA — grupa 00',
      whatsapp: 'Buna ziua, sunt interesat de soiul LENKA — grupa 00.',
      desc: 'Genetică canadiană PROGRAIN. Randament foarte ridicat, conținut de proteine ~40% (la 12% umiditate), sănătate excelentă a plantelor. Primele păstăi la ~15 cm. Soiul cel mai bine vândut.',
    },
    {
      name: 'TERTIA — grupa 00+',
      whatsapp: 'Buna ziua, sunt interesat de soiul TERTIA — grupa 00+.',
      desc: 'Genetică canadiană PROGRAIN. Randament foarte ridicat, conținut de proteine ~40,8% (la 12% umiditate), înălțime medie cu prima formare a păstăilor la nivel mediu. Rezistent la spargerea păstăilor. Potrivit pentru agricultura ecologică.',
    },
    {
      name: 'HOLA — grupa 00',
      whatsapp: 'Buna ziua, sunt interesat de soiul HOLA — grupa 00.',
      desc: 'Genetică canadiană PROGRAIN. Soi nou cu stabilitate excelentă și randament ridicat. Ramuri secundare foarte productive. Se plantează în toate tipurile de sol. Conținut ridicat de proteină (~41%).',
    },
    {
      name: 'CALGARY — grupa 000',
      whatsapp: 'Buna ziua, sunt interesat de soiul CALGARY — grupa 000.',
      desc: 'Genetică canadiană PROGRAIN. Conținut ridicat de proteine, peste 43%. Potrivit pentru semănat la distanțe medii (25 cm). Toleranță bună la mucegaiul alb și toleranță foarte bună la cădere.',
    },
    {
      name: 'Consultanță tehnică',
      whatsapp: 'Buna ziua, doresc consultanta tehnica pentru alegerea soiului de soia.',
      desc: 'Recomandări privind alegerea soiului, perioada de semănat și optimizarea culturii.',
    },
  ];

  const benefits = [
    'Stocuri pentru livrare rapidă',
    'Semințe certificate și trasabilitate',
    'Suport tehnic pentru fermieri și distribuitori',
    'Oferte personalizate pentru cantități mari',
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-emerald-50 text-slate-900">
      <header className="sticky top-0 z-40 border-b border-emerald-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div>
            <div className="text-xl font-bold tracking-tight">GRUPUL DE PRODUCATORI ECOLOGICI SRL</div>
            <div className="text-xs text-slate-500">Distribuție semințe de soia B2B — colaborăm exclusiv cu fermieri (ecologici și convenționali)</div>
          </div>
          <nav className="hidden gap-6 text-sm md:flex">
            <a href="#despre" className="transition hover:text-emerald-700">Despre</a>
            <a href="#produse" className="transition hover:text-emerald-700">Produse</a>
            <a href="#avantaje" className="transition hover:text-emerald-700">Avantaje</a>
            <a href="#contact" className="transition hover:text-emerald-700">Contact</a>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-20 md:grid-cols-2 md:items-center">
          <div>
            <div className="mb-4 inline-flex rounded-full border border-emerald-200 bg-emerald-100 px-4 py-1 text-sm font-medium text-emerald-800">
              Partener pentru aprovizionare agricolă
            </div>
            <h1 className="text-4xl font-black tracking-tight md:text-6xl">
              Semințe de soia pentru
              <span className="block text-emerald-700">performanță în cultură</span>
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600">
              Furnizăm semințe de soia B2B, colaborăm exclusiv cu fermieri (ecologici și convenționali) care caută calitate, livrare rapidă și suport tehnic de încredere.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="rounded-2xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5"
              >
                Cere ofertă
              </a>
              <a
                href="#produse"
                className="rounded-2xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-800 transition hover:border-emerald-400"
              >
                Vezi produsele
              </a>
            </div>
            <div className="mt-10 grid max-w-lg grid-cols-2 gap-4 text-sm md:grid-cols-4">
              {['Calitate certificată', 'Livrare rapidă', 'Suport agronomic', 'Prețuri competitive'].map((item) => (
                <div key={item} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  {item}
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="rounded-[2rem] border border-emerald-100 bg-white p-6 shadow-2xl">
              <div className="rounded-[1.5rem] bg-gradient-to-br from-emerald-700 to-lime-500 p-8 text-white">
                <div className="text-sm uppercase tracking-[0.2em] text-emerald-100">Ofertă principală</div>
                <div className="mt-4 text-3xl font-bold">Semințe de soia pentru campania agricolă</div>
                <p className="mt-4 text-sm leading-7 text-emerald-50">
                  Soluții pentru suprafețe mici și mari, loturi uniforme, disponibilitate pentru comenzi recurente și colaborări B2B.
                </p>
                <div className="mt-8 grid gap-3">
                  {benefits.map((benefit) => (
                    <div key={benefit} className="rounded-xl bg-white/10 px-4 py-3 text-sm backdrop-blur-sm">
                      ✓ {benefit}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="despre" className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Despre noi</h2>
            <p className="mt-5 text-base leading-8 text-slate-600">
              Suntem specializați în distribuția de semințe de soia B2B, colaborăm exclusiv cu fermieri (ecologici și convenționali) și în dezvoltarea de parteneriate durabile cu fermieri. Punem accent pe seriozitate, continuitate în aprovizionare și consultanță
              practică pentru rezultate mai bune în teren.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-slate-200">
              <div className="text-2xl font-black text-emerald-700">100%</div>
              <div className="mt-2 font-semibold">Orientare către calitate</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">Selecție atentă și standarde ridicate pentru fiecare lot livrat.</p>
            </div>
            <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-slate-200">
              <div className="text-2xl font-black text-emerald-700">B2B</div>
              <div className="mt-2 font-semibold">Parteneriate comerciale</div>
              <p className="mt-2 text-sm leading-6 text-slate-600">Colaborăm exclusiv cu fermieri (B2B).</p>
            </div>
          </div>
        </div>
      </section>

      <section id="produse" className="bg-white py-16">
        <div className="mx-auto max-w-7xl px-6">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">Produse și servicii</h2>
            <p className="mt-4 text-slate-600">
              Oferim semințe de soia din genetică canadiană PROGRAIN și suport comercial pentru aprovizionare eficientă și planificare de sezon.
            </p>
          </div>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {products.map((product) => (
              <div key={product.name} className="rounded-3xl border border-slate-200 bg-slate-50 p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
                <div className="text-lg font-bold">{product.name}</div>
                <p className="mt-3 text-sm leading-7 text-slate-600">{product.desc}</p>
                <div className="mt-6 flex gap-3">
                  <a href="tel:+40746055116" className="rounded-2xl bg-emerald-700 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5">
                    Sună acum
                  </a>
                  <a href={`https://wa.me/40746055116?text=${encodeURIComponent(product.whatsapp)}`} target="_blank" rel="noreferrer" className="rounded-2xl bg-green-500 px-4 py-2 text-sm font-semibold text-white shadow transition hover:-translate-y-0.5">
                    WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="avantaje" className="mx-auto max-w-7xl px-6 py-16">
        <div className="rounded-[2rem] bg-slate-900 px-8 py-12 text-white shadow-2xl">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-bold tracking-tight">De ce să lucrezi cu noi</h2>
            <p className="mt-4 text-slate-300">
              Construim relații comerciale bazate pe predictibilitate, comunicare clară și produse potrivite nevoilor din teren.
            </p>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
            {[
              ['Disponibilitate', 'Gestionăm comenzile astfel încât să poți planifica sezonul fără întârzieri inutile.'],
              ['Flexibilitate', 'Oferte personalizate pentru volume mici, medii sau mari.'],
              ['Seriozitate', 'Termene clare, comunicare rapidă și colaborări pe termen lung.'],
              ['Expertiză', 'Înțelegem nevoile pieței agricole și particularitățile culturii de soia.'],
            ].map(([title, text]) => (
              <div key={title} className="rounded-3xl bg-white/5 p-6 ring-1 ring-white/10">
                <div className="text-lg font-bold">{title}</div>
                <p className="mt-3 text-sm leading-7 text-slate-300">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="contact" className="bg-white py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 md:grid-cols-2">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Contact</h2>
            <p className="mt-4 max-w-xl text-slate-600">
              Trimite-ne cererea ta și revenim cu informații despre stoc, disponibilitate și ofertă personalizată.
            </p>
            <div className="mt-8 space-y-4 text-sm text-slate-700">
              <div><span className="font-semibold">Telefon:</span> +40 746 055 116</div>
              <div><span className="font-semibold">Email:</span> producatori.ecologici@gmail.com</div>
              <div><span className="font-semibold">Adresă:</span> Sacadat, Romania</div>
            </div>
          </div>

          <form className="rounded-[2rem] border border-slate-200 bg-slate-50 p-8 shadow-md">
            <div className="grid gap-5">
              <div>
                <label className="mb-2 block text-sm font-semibold">Nume</label>
                <input className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none ring-0 transition focus:border-emerald-500" placeholder="Numele dvs." />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Telefon</label>
                <input className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none ring-0 transition focus:border-emerald-500" placeholder="Număr de telefon" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Email</label>
                <input className="w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none ring-0 transition focus:border-emerald-500" placeholder="Adresa de email" />
              </div>
              <div>
                <label className="mb-2 block text-sm font-semibold">Mesaj</label>
                <textarea className="min-h-[140px] w-full rounded-2xl border border-slate-300 bg-white px-4 py-3 outline-none transition focus:border-emerald-500" placeholder="Spune-ne ce cantitate te interesează sau ce informații dorești." />
              </div>
              <button type="button" className="rounded-2xl bg-emerald-700 px-6 py-3 text-sm font-semibold text-white shadow-lg transition hover:-translate-y-0.5">
                Trimite solicitarea
              </button>
            </div>
          </form>
        </div>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-7xl flex-col gap-3 px-6 py-8 text-sm text-slate-500 md:flex-row md:items-center md:justify-between">
          <div>© 2026 GRUPUL DE PRODUCATORI ECOLOGICI SRL. Toate drepturile rezervate.</div>
          <div>Distribuție semințe soia • Calitate • Seriozitate • Livrare</div>
        </div>
      </footer>
    </div>
  );
}
