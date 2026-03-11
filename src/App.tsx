import { ArrowUpRight, Calculator, Check, FileCheck, Package, Crosshair, Layers, Sparkles, Search } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-red-500/30">

      {/* --- HERO SECTION --- */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
        className="relative min-h-screen overflow-hidden flex flex-col items-center pt-24 pb-20"
      >
        {/* Vídeo de Fundo */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40 pointer-events-none"
        >
          <source src="/hero-bg.mp4" type="video/mp4" />
        </video>

        {/* Gradiente de Overlay Escuro e Brilho para Suavizar Leitura */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black/60 via-black/20 to-black z-0 pointer-events-none"></div>

        {/* Efeito de Horizonte Brilhante (Glow) Atualizado */}
        <div className="absolute top-[55%] left-1/2 -translate-x-1/2 w-[250%] h-[1000px] rounded-[100%] border-t-[2px] border-yellow-500/30 bg-black/60 shadow-[0_-60px_150px_rgba(220,38,38,0.25)] z-0 pointer-events-none backdrop-blur-sm"></div>

        {/* Conteúdo Principal */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative z-10 flex flex-col items-center text-center px-4 max-w-5xl w-full"
        >

          {/* Badge Superior */}
          <div className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 backdrop-blur-md mb-8">
            <Check size={14} className="text-yellow-400" />
            <span className="text-xs font-semibold tracking-widest text-gray-300 uppercase">
              Feito para Importadores Brasileiros
            </span>
          </div>

          {/* Título Principal com Novo Gradiente */}
          <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6 text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-white">
            Yuanware Apps
          </h1>

          {/* Subtítulo */}
          <p className="text-lg md:text-xl text-gray-400 max-w-3xl mb-10 leading-relaxed">
            A suíte definitiva para importar da China. Otimize suas declarações para pagar o <strong className="text-white font-medium">mínimo de taxas</strong> e use nossa calculadora inteligente para garantir <strong className="text-white font-medium">preços estratégicos e ROI alto</strong>.
          </p>

          {/* Ícones Representando os 2 Apps */}
          <div className="flex gap-6 mb-12">
            <div className="group relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-red-600/20 to-red-900/20 border border-red-500/30 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(220,38,38,0.2)] transition-transform group-hover:scale-110">
                <FileCheck className="text-red-400" size={28} />
              </div>
              <span className="absolute -bottom-8 text-xs font-medium text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">App Declaração</span>
            </div>

            <div className="group relative flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-yellow-500/20 to-yellow-800/20 border border-yellow-500/30 flex items-center justify-center backdrop-blur-md shadow-[0_0_30px_rgba(234,179,8,0.2)] transition-transform group-hover:scale-110">
                <Calculator className="text-yellow-400" size={28} />
              </div>
              <span className="absolute -bottom-8 text-xs font-medium text-gray-400 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">App Calculadora</span>
            </div>
          </div>

          {/* Botões de Ação */}
          <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
            <a href="https://pay.cakto.com.br/stsrhnd_800077" target="_blank" rel="noopener noreferrer" className="px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 to-yellow-600 text-white font-semibold hover:opacity-90 transition-all shadow-[0_0_20px_rgba(220,38,38,0.4)] flex items-center justify-center gap-2">
              Acessar os Apps <ArrowUpRight size={18} />
            </a>
            <a href="#processo-simples" className="px-8 py-3.5 rounded-full border border-white/20 bg-white/5 hover:bg-white/10 text-white font-medium transition-colors flex items-center justify-center">
              Ver Funcionalidades
            </a>
          </div>
        </motion.div>

        {/* VSL Video */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 mt-16 w-[92%] sm:w-[96%] md:w-full max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 shadow-[0_0_50px_rgba(220,38,38,0.15)] bg-black/50 backdrop-blur-sm aspect-video flex flex-col items-center justify-center"
        >
          <iframe
            className="w-full h-full absolute inset-0"
            src="https://www.youtube.com/embed/2gMTTE2JLBQ?autoplay=0&rel=0"
            title="Yuanware Apps"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          ></iframe>
        </motion.div>
      </motion.section>

      {/* --- TRANSFORMATION SECTION (NEW) --- */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8 }}
        className="relative w-full py-32 flex flex-col items-center text-center px-4 overflow-hidden"
      >
        {/* Vídeo de Fundo Parallax 3D */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover z-0 opacity-40 pointer-events-none"
        >
          <source src="/section2-bg.mp4" type="video/mp4" />
        </video>

        {/* Overlay do Video para mesclar com o resto da página negra */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-black via-black/50 to-[#050505] z-0 pointer-events-none"></div>

        {/* Background subtle glow */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-3xl h-[600px] bg-gradient-to-b from-red-900/5 via-yellow-900/5 to-transparent blur-3xl pointer-events-none z-0"></div>

        {/* Top Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="relative z-10 max-w-4xl mb-20"
        >
          <h2 className="text-3xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight tracking-tight">
            Importar com a <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-yellow-400 to-white">Yuanware</span> não é sorte.<br className="hidden md:block" /> É Transformação.
          </h2>
          <p className="text-gray-400 text-base md:text-lg max-w-2xl mx-auto leading-relaxed">
            Chega de surpresas na alfândega e margens de lucro espremidas. Assuma o controle total da sua operação de importação da China para o Brasil com dados precisos.
          </p>
        </motion.div>

        {/* Central Visual: Stacked 3D Panels */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-10 w-full max-w-4xl h-[300px] md:h-[400px] flex flex-col items-center justify-center perspective-[1200px] mb-24"
        >
          {/* Core Glow behind panels */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-1/2 bg-red-600/20 blur-[80px] rounded-full"></div>

          {[...Array(5)].map((_, i) => (
            <div
              key={i}
              className="w-full h-16 md:h-24 rounded-xl border border-white/10 bg-gradient-to-b from-gray-800 to-black shadow-[0_20px_40px_rgba(0,0,0,0.9)] relative overflow-hidden flex-shrink-0"
              style={{
                transform: `rotateX(30deg) translateZ(${i * 15}px) translateY(${i * -10}px)`,
                zIndex: 5 - i,
                width: `${100 - (i * 3)}%`, // Taper effect
                marginTop: i === 0 ? '0' : '-2rem', // Overlap
              }}
            >
              {/* Top highlight edge */}
              <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-yellow-500/40 to-transparent"></div>
              {/* Side highlight edges */}
              <div className="absolute top-0 left-0 w-[1px] h-full bg-gradient-to-b from-white/20 to-transparent"></div>
              <div className="absolute top-0 right-0 w-[1px] h-full bg-gradient-to-b from-white/20 to-transparent"></div>

              {/* Texture lines */}
              <div
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.05) 2px, rgba(255,255,255,0.05) 4px)'
                }}
              ></div>

              {/* Subtle color tint based on position */}
              <div className={`absolute inset-0 opacity-20 bg-gradient-to-r ${i % 2 === 0 ? 'from-red-500/20 to-transparent' : 'from-transparent to-yellow-500/20'}`}></div>
            </div>
          ))}
        </motion.div>

        {/* Bottom Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="relative z-10 max-w-3xl"
        >
          <h3 className="text-2xl md:text-4xl font-bold text-white mb-4 tracking-tight">
            Menos Impostos. Mais Lucro.
          </h3>
          <p className="text-gray-400 text-sm md:text-base max-w-xl mx-auto">
            Construímos ferramentas com inteligência tributária, validamos com as regras aduaneiras atuais, e provamos com o aumento do seu ROI.
          </p>
        </motion.div>
      </motion.section>

      {/* --- PROCESS SECTION (GLASSMORPHISM) --- */}
      <motion.section
        id="processo-simples"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.1 }}
        transition={{ duration: 0.8 }}
        className="relative w-full bg-[#050505] py-32 px-4 md:px-8 lg:px-16 overflow-hidden"
      >
        {/* Cinematic Background Glows */}
        <div className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-red-900/20 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute bottom-1/4 right-0 w-[600px] h-[600px] bg-yellow-700/10 blur-[150px] rounded-full pointer-events-none"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-orange-600/5 blur-[120px] rounded-full pointer-events-none"></div>

        <div className="max-w-7xl mx-auto relative z-10">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="flex flex-col md:flex-row justify-between items-start md:items-center mb-20 gap-8 border-b border-white/10 pb-8"
          >
            <div className="flex items-center gap-3 text-gray-300">
              <Layers size={24} className="text-yellow-500" />
              <span className="text-xl font-medium tracking-wide">Processo Simples</span>
            </div>
            <p className="text-gray-400 max-w-md text-left md:text-right text-sm md:text-base leading-relaxed">
              Ferramentas complexas nos bastidores, mas incrivelmente fáceis de usar.
              <strong className="text-white font-medium"> Três passos</strong> para otimizar toda a sua operação.
            </p>
          </motion.div>

          {/* --- APP DECLARAÇÃO --- */}
          <div className="mb-32">
            <h3 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
              <FileCheck className="text-red-500" size={32} /> App Declaração
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Passo 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 01 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex flex-col justify-center gap-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="h-10 w-full bg-white/5 rounded-xl border border-white/10 flex items-center px-4 shadow-inner">
                    <div className="w-1/2 h-2 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="h-10 w-5/6 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 shadow-inner">
                    <div className="w-2/3 h-2 bg-white/20 rounded-full"></div>
                  </div>
                  <div className="h-10 w-4/5 bg-white/5 rounded-xl border border-white/10 flex items-center px-4 shadow-inner">
                    <div className="w-1/3 h-2 bg-white/20 rounded-full"></div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Adicionar Produtos</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Você coloca todos os produtos do seu pacote.</p>
                </div>
              </motion.div>

              {/* Passo 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 02 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex items-center justify-center opacity-70 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="relative flex items-center justify-center">
                    <div className="absolute inset-0 bg-red-500/20 blur-xl rounded-full"></div>
                    <div className="w-20 h-20 rounded-full border border-red-500/30 bg-gradient-to-br from-red-500/10 to-transparent flex items-center justify-center backdrop-blur-sm">
                      <div className="w-8 h-8 rounded-full bg-red-500 shadow-[0_0_20px_rgba(239,68,68,0.8)]"></div>
                    </div>
                    {/* Connecting lines */}
                    <div className="absolute w-40 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Gerar Declaração</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Você clica em gerar declaração.</p>
                </div>
              </motion.div>

              {/* Passo 3 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 03 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex flex-col justify-center gap-3 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="relative w-full h-24 border border-white/10 rounded-xl overflow-hidden bg-white/5 flex flex-col justify-center px-4 gap-2">
                    <div className="w-3/4 h-1.5 bg-white/20 rounded-full"></div>
                    <div className="w-1/2 h-1.5 bg-white/10 rounded-full"></div>
                    <div className="w-5/6 h-1.5 bg-white/10 rounded-full"></div>
                    {/* Scanning line effect */}
                    <div className="absolute top-0 left-0 w-full h-[2px] bg-yellow-400 shadow-[0_0_15px_rgba(250,204,21,1)] animate-[pulse_2s_ease-in-out_infinite]"></div>
                  </div>
                  <div className="flex items-center justify-center gap-2 mt-2">
                    <Search size={16} className="text-yellow-500" />
                    <span className="text-xs text-yellow-500/70 font-mono">Buscando referências globais...</span>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Filtro Inteligente</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">O app faz um filtro em toda a internet, consultando todas as pesquisas para que gere uma melhor declaração encima da cada produto do seu pacote.</p>
                </div>
              </motion.div>

            </div>
          </div>

          {/* --- APP CALCULADORA --- */}
          <div>
            <h3 className="text-3xl font-bold text-white mb-12 flex items-center gap-4">
              <Calculator className="text-yellow-500" size={32} /> App Calculadora
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

              {/* Passo 1 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 01 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex flex-col justify-center gap-4 opacity-50 group-hover:opacity-100 transition-opacity duration-500">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between border-b border-white/5 pb-2">
                      <div className="w-1/2 h-2 bg-white/20 rounded-full"></div>
                      <div className="flex items-center gap-1">
                        <span className="text-yellow-500/70 text-xs font-mono">¥</span>
                        <div className="w-8 h-2 bg-white/10 rounded-full"></div>
                      </div>
                    </div>
                  ))}
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Inserir Custos</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Você adiciona os nomes dos produtos + o valor pago em Yuan.</p>
                </div>
              </motion.div>

              {/* Passo 2 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 02 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex flex-col justify-center gap-6 opacity-60 group-hover:opacity-100 transition-opacity duration-500">
                  <div className="flex flex-col gap-2">
                    <div className="flex justify-between text-xs text-gray-500"><span className="w-8 h-1.5 bg-white/20 rounded-full"></span><span className="w-6 h-1.5 bg-white/20 rounded-full"></span></div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full relative">
                      <div className="absolute left-0 top-0 h-full w-2/3 bg-gradient-to-r from-red-500 to-yellow-500 rounded-full"></div>
                      <div className="absolute left-2/3 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-[0_0_10px_rgba(255,255,255,0.8)]"></div>
                    </div>
                  </div>

                  <div className="flex gap-2 p-1 bg-white/5 rounded-lg border border-white/10">
                    <div className="flex-1 h-6 bg-white/10 rounded-md flex items-center justify-center"><div className="w-1/2 h-1 bg-white/30 rounded-full"></div></div>
                    <div className="flex-1 h-6 bg-transparent rounded-md flex items-center justify-center"><div className="w-1/2 h-1 bg-white/10 rounded-full"></div></div>
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Frete, Taxas e Rateio</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Coloque os valores de frete e taxa, e adicione como quer que seja a distribuição de valores, se será proporcional ou igual para cada produto.</p>
                </div>
              </motion.div>

              {/* Passo 3 */}
              <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="relative h-[420px] rounded-3xl border border-white/10 bg-white/[0.02] backdrop-blur-3xl p-8 flex flex-col justify-between overflow-hidden group hover:bg-white/[0.04] transition-colors shadow-2xl"
              >
                <div className="flex items-center gap-2 text-gray-500 text-xs font-mono uppercase tracking-widest">
                  <Crosshair size={14} /> 03 Passo
                </div>

                {/* Abstract UI */}
                <div className="w-full flex-1 flex items-end justify-center gap-3 opacity-70 group-hover:opacity-100 transition-opacity duration-500 pb-4">
                  <div className="w-8 h-12 bg-white/5 rounded-t-md border-t border-x border-white/10"></div>
                  <div className="w-8 h-20 bg-white/5 rounded-t-md border-t border-x border-white/10"></div>
                  <div className="w-8 h-16 bg-white/5 rounded-t-md border-t border-x border-white/10"></div>
                  <div className="w-8 h-28 bg-gradient-to-t from-yellow-600/20 to-yellow-400/80 rounded-t-md border-t border-x border-yellow-400/50 relative shadow-[0_-10px_20px_rgba(250,204,21,0.2)]">
                    <Sparkles size={12} className="absolute -top-4 left-1/2 -translate-x-1/2 text-yellow-400" />
                  </div>
                </div>

                <div>
                  <h4 className="text-xl font-semibold text-white mb-3">Cálculo de Lucro</h4>
                  <p className="text-gray-400 text-sm leading-relaxed">Clique para calcular, e a inteligência fará o melhor cálculo de custos e lucro que você pode obter em cada produto, garantindo um valor saudável para quem vende e compra.</p>
                </div>
              </motion.div>

            </div>
          </div>

        </div>
      </motion.section>

      {/* --- CTA SECTION --- */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="relative w-full py-32 px-4 md:px-8 lg:px-16 overflow-hidden bg-gradient-to-b from-[#050505] via-red-700 to-yellow-500"
      >
        <div className="max-w-5xl mx-auto relative z-10 flex flex-col items-center text-center">
          <h2 className="text-4xl md:text-6xl font-bold text-white mb-6 tracking-tight drop-shadow-md">
            Pronto para escalar sua operação?
          </h2>
          <p className="text-lg md:text-xl text-white/90 max-w-2xl mb-10 leading-relaxed drop-shadow">
            Pare de perder dinheiro com taxas desnecessárias e margens espremidas. Assuma o controle do seu lucro hoje mesmo com a inteligência da Yuanware.
          </p>
          <a href="https://pay.cakto.com.br/stsrhnd_800077" target="_blank" rel="noopener noreferrer" className="px-10 py-4 rounded-full bg-white text-red-600 font-bold text-lg hover:bg-gray-100 hover:scale-105 transition-all shadow-[0_0_40px_rgba(255,255,255,0.4)] flex items-center justify-center gap-2">
            Começar Agora <ArrowUpRight size={20} />
          </a>
        </div>

        {/* Decorative background elements for CTA */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-yellow-300/20 blur-3xl rounded-full"></div>
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-red-900/40 blur-3xl rounded-full"></div>
        </div>
      </motion.section>

    </div>
  );
}
