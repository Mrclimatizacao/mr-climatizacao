export default function MRClimatizacaoSite() {
  const whatsappLink =
    "https://wa.me/5522988447731?text=Olá%20MR%20Climatização!%20Quero%20um%20orçamento%20para%20limpeza%20e%20higienização%20de%20ar-condicionado.";

  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-950 via-sky-900 to-cyan-950 text-white font-sans">
      {/* HERO */}
      <section className="relative overflow-hidden px-6 py-20 md:px-16 lg:px-28">
        <div className="absolute top-0 left-0 w-72 h-72 bg-cyan-400/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-blue-500/20 rounded-full blur-3xl"></div>

        <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <div className="inline-flex items-center gap-2 bg-cyan-400/10 border border-cyan-300/20 px-4 py-2 rounded-full text-cyan-200 mb-6">
              ❄️ Especialista em Climatização
            </div>

            <h1 className="text-5xl md:text-7xl font-black leading-tight">
              MR <span className="text-cyan-300">Climatização</span>
            </h1>

            <p className="mt-6 text-lg md:text-2xl text-slate-200 leading-relaxed max-w-xl">
              Limpeza e higienização profissional de ar-condicionado residencial e comercial.
              Mais qualidade no ar, menos mau cheiro e mais eficiência para seu equipamento.
            </p>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 hover:bg-green-400 transition-all duration-300 text-black font-bold px-8 py-4 rounded-2xl text-lg shadow-2xl hover:scale-105"
              >
                Chamar no WhatsApp
              </a>

              <a
                href="#servicos"
                className="border border-white/20 hover:border-cyan-300 hover:bg-white/10 transition-all duration-300 px-8 py-4 rounded-2xl text-lg font-semibold"
              >
                Ver Serviços
              </a>
            </div>

            <div className="mt-10 flex flex-wrap gap-6 text-slate-300">
              <div>
                <p className="text-3xl font-black text-cyan-300">+100</p>
                <span>Atendimentos</span>
              </div>

              <div>
                <p className="text-3xl font-black text-cyan-300">100%</p>
                <span>Higienização</span>
              </div>

              <div>
                <p className="text-3xl font-black text-cyan-300">24h</p>
                <span>Resposta rápida</span>
              </div>
            </div>
          </div>

          <div className="relative flex justify-center">
            <div className="bg-white/10 backdrop-blur-lg border border-white/10 rounded-[32px] p-6 shadow-2xl max-w-lg">
              <img
                src="https://images.unsplash.com/photo-1621905252507-b35492cc74b4?q=80&w=1200&auto=format&fit=crop"
                alt="Limpeza de ar-condicionado"
                className="rounded-3xl object-cover h-[500px] w-full"
              />
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section
        id="servicos"
        className="px-6 py-20 md:px-16 lg:px-28 bg-black/20"
      >
        <div className="text-center mb-14">
          <h2 className="text-4xl md:text-5xl font-black mb-4">
            Nossos Serviços
          </h2>

          <p className="text-slate-300 text-lg">
            Atendimento residencial e comercial com qualidade profissional.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {[
            {
              title: "Limpeza Completa",
              desc: "Higienização profunda evaporadora, turbina e filtros.",
              icon: "🧼",
            },
            {
              title: "Higienização",
              desc: "Elimina fungos, bactérias e mau cheiro do equipamento.",
              icon: "❄️",
            },
            {
              title: "PMOC Comercial",
              desc: "Manutenção preventiva e controle da qualidade do ar.",
              icon: "🏢",
            },
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8 hover:scale-105 transition-all duration-300 shadow-2xl"
            >
              <div className="text-5xl mb-5">{item.icon}</div>

              <h3 className="text-2xl font-bold mb-3">
                {item.title}
              </h3>

              <p className="text-slate-300 leading-relaxed">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* BENEFÍCIOS */}
      <section className="px-6 py-20 md:px-16 lg:px-28">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <img
              src="https://images.unsplash.com/photo-1581092580497-e0d23cbdf1dc?q=80&w=1200&auto=format&fit=crop"
              alt="Técnico realizando limpeza"
              className="rounded-[32px] shadow-2xl"
            />
          </div>

          <div>
            <h2 className="text-4xl md:text-5xl font-black leading-tight">
              Por que limpar seu ar-condicionado?
            </h2>

            <div className="mt-8 space-y-5">
              {[
                "Melhora a qualidade do ar",
                "Reduz consumo de energia",
                "Elimina mau cheiro",
                "Evita problemas respiratórios",
                "Aumenta a vida útil do aparelho",
              ].map((benefit, index) => (
                <div
                  key={index}
                  className="flex items-center gap-4 bg-white/5 border border-white/10 rounded-2xl p-4"
                >
                  <div className="w-10 h-10 rounded-full bg-cyan-400 text-black flex items-center justify-center font-black">
                    ✓
                  </div>

                  <p className="text-lg text-slate-100">
                    {benefit}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 py-20 md:px-16 lg:px-28">
        <div className="bg-gradient-to-r from-cyan-500 to-blue-600 rounded-[40px] p-10 md:p-16 text-center shadow-2xl">
          <h2 className="text-4xl md:text-6xl font-black leading-tight text-black">
            Solicite seu orçamento agora
          </h2>

          <p className="mt-5 text-lg md:text-2xl text-black/80 max-w-3xl mx-auto">
            Atendimento rápido e profissional para deixar seu ambiente mais saudável e climatizado.
          </p>

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-8 bg-black hover:bg-slate-900 transition-all duration-300 text-white font-black text-xl px-10 py-5 rounded-2xl shadow-xl hover:scale-105"
          >
            Falar no WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 px-6 py-10 md:px-16 lg:px-28 text-center text-slate-400">
        <h3 className="text-2xl font-black text-white mb-3">
          MR Climatização
        </h3>

        <p>Limpeza • Higienização • PMOC</p>

        <p className="mt-2">
          📞 (22) 98844-7731
        </p>
      </footer>
    </div>
  );
}