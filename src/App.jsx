import React, { useState, useEffect, useRef } from 'react';
import { Sparkles, Link as LinkIcon, Download, CheckCircle, Zap, Globe, ShieldCheck, Rocket, MousePointer2, Cpu, Trophy } from 'lucide-react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { PDFDownloadLink } from '@react-pdf/renderer';
import { ResumeTemplate } from './templates/ResumeTemplate';
import { generateResumeData } from './services/api';

const fadeIn = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1, 
    y: 0,
    transition: { delay: i * 0.15, duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }
  })
};

export default function App() {
  const [url, setUrl] = useState('');
  const [status, setStatus] = useState('idle');
  const [linkedinData, setLinkedinData] = useState(null);
  
  // Efeito Paralaxe
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 200]);
  const y2 = useTransform(scrollY, [0, 500], [0, -150]);

  const handleGenerate = async () => {
    if (!url) return;
    setStatus('loading');
    try {
      const data = await generateResumeData(url);
      // Limpeza de citações residuais para manter o design limpo
      const cleanData = JSON.parse(JSON.stringify(data).replace(/\//g, ''));
      setLinkedinData(cleanData);
      setStatus('ready');
    } catch (error) {
      setStatus('idle');
      alert("Erro na conexão com o motor de IA.");
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-50 font-sans selection:bg-blue-500/30 overflow-x-hidden relative">
      
      {/* BACKGROUND COM PARALAXE */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div style={{ y: y1 }} className="absolute top-[-10%] left-[-5%] w-[70%] h-[70%] bg-blue-600/10 blur-[140px] rounded-full" />
        <motion.div style={{ y: y2 }} className="absolute top-[20%] right-[-5%] w-[50%] h-[50%] bg-indigo-600/10 blur-[140px] rounded-full" />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.12] mix-blend-overlay"></div>
      </div>

      {/* Navbar */}
      <nav className="max-w-7xl mx-auto px-10 py-10 flex justify-between items-center relative z-20">
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-3 group cursor-pointer">
          <div className="bg-white text-black p-2 rounded-lg shadow-[0_0_20px_rgba(255,255,255,0.2)] group-hover:rotate-12 transition-transform">
            <Zap className="w-5 h-5 fill-black" />
          </div>
          <span className="text-2xl font-black tracking-tighter italic uppercase">Resume<span className="text-blue-500">.AI</span></span>
        </motion.div>
        <div className="hidden md:flex gap-10 text-[11px] font-black tracking-[0.2em] uppercase text-slate-500">
          <a href="#tecnologia" className="hover:text-blue-400 transition-colors">Tecnologia</a>
          <a href="#processo" className="hover:text-blue-400 transition-colors">Processo</a>
          <a href="#premium" className="hover:text-blue-400 transition-colors">Premium</a>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="max-w-6xl mx-auto px-6 pt-20 pb-32 relative z-10">
        <div className="text-center max-w-4xl mx-auto mb-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-500/5 border border-blue-500/10 text-[10px] font-black tracking-[0.3em] uppercase text-blue-400 mb-10"
          >
            <Rocket className="w-3 h-3" /> Inteligência de Carreira Avançada
          </motion.div>
          
          <motion.h1 
            custom={0} initial="hidden" animate="visible" variants={fadeIn}
            className="text-7xl md:text-9xl font-black tracking-tighter leading-[0.9] mb-12"
          >
            Desenvolvido para <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-b from-blue-300 to-blue-700">Alta Performance.</span>
          </motion.h1>

          <motion.p 
            custom={1} initial="hidden" animate="visible" variants={fadeIn}
            className="text-slate-400 text-xl max-w-2xl mx-auto leading-relaxed font-light"
          >
            Nossa IA reconstrói sua trajetória profissional utilizando os padrões estratégicos de consultorias globais.
          </motion.p>
        </div>

        {/* Input Card */}
        <motion.div 
          custom={2} initial="hidden" animate="visible" variants={fadeIn}
          className="relative max-w-4xl mx-auto mb-40"
        >
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-indigo-500 rounded-[32px] blur opacity-10"></div>
          <div className="relative bg-white/[0.02] backdrop-blur-3xl border border-white/10 p-4 rounded-[30px] flex flex-col md:flex-row gap-4 shadow-3xl">
            <div className="flex-1 flex items-center px-6 gap-5">
              <LinkIcon className="text-blue-500 w-6 h-6" />
              <input
                type="text"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                placeholder="Cole seu link do LinkedIn aqui..."
                className="w-full bg-transparent outline-none text-white placeholder:text-slate-700 text-xl font-light"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02, backgroundColor: "#3b82f6" }}
              whileTap={{ scale: 0.98 }}
              onClick={handleGenerate}
              className="bg-blue-600 text-white font-black px-12 py-5 rounded-2xl transition-all text-sm tracking-widest uppercase"
            >
              Gerar Currículo
            </motion.button>
          </div>
        </motion.div>

        {/* Resultado */}
        <AnimatePresence>
          {status !== 'idle' && (
            <motion.div 
              initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }}
              className="mt-10 min-h-[300px]"
            >
              {status === 'loading' ? (
                <div className="flex flex-col items-center gap-8">
                  <div className="w-32 h-[1px] bg-white/5 relative overflow-hidden">
                    <motion.div 
                      initial={{ x: "-100%" }} animate={{ x: "100%" }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 bg-blue-500 shadow-[0_0_20px_#3b82f6]"
                    />
                  </div>
                  <span className="text-[10px] font-black tracking-[0.4em] uppercase text-blue-500">Mapeando Experiências</span>
                </div>
              ) : (
                <div className="max-w-2xl mx-auto bg-white/[0.03] border border-white/10 p-16 rounded-[40px] text-center backdrop-blur-xl">
                  <ShieldCheck className="w-16 h-16 text-blue-500 mx-auto mb-8 stroke-[1px]" />
                  <h3 className="text-3xl font-black mb-4">Engenharia Concluída.</h3>
                  <p className="text-slate-400 mb-10 font-light italic">Seu perfil foi otimizado para sistemas de triagem e autoridade executiva.</p>
                  <PDFDownloadLink
                    document={<ResumeTemplate data={linkedinData} />}
                    fileName="Curriculo_Elite_Hoffby.pdf"
                    className="inline-flex items-center gap-4 px-12 py-6 bg-white text-black font-black rounded-2xl hover:scale-105 transition-transform uppercase text-xs tracking-widest"
                  >
                    {({ loading, error }) => {
                      if (loading) return "preparando arquivo...";
                      if (error) return "Erro ao gerar PDF";
                      return (
                        <span className="relative z-10 flex items-center gap-3">
                          <Download className="w-5 h-5" /> Baixar PDF Premium
                        </span>
                      );
                    }}
                  </PDFDownloadLink>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* --- NOVA SEÇÃO: TECNOLOGIA --- */}
        <section id="tecnologia" className="mt-60 grid md:grid-cols-2 gap-20 items-center">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} transition={{ duration: 1 }}>
            <h2 className="text-5xl font-black mb-8 leading-tight">Ciência de Dados <br/><span className="text-blue-500">Aplicada à Carreira.</span></h2>
            <p className="text-slate-400 text-lg font-light leading-relaxed mb-8">
              Utilizamos LLMs de última geração para identificar palavras-chave latentes no seu histórico, garantindo que seu currículo seja notado por recrutadores e algoritmos.
            </p>
            <div className="flex gap-4">
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Cpu className="text-blue-400 mb-2" />
                <span className="text-[10px] font-black uppercase tracking-tighter">Neural Engine</span>
              </div>
              <div className="p-4 bg-white/5 rounded-2xl border border-white/10">
                <Globe className="text-blue-400 mb-2" />
                <span className="text-[10px] font-black uppercase tracking-tighter">Global Standard</span>
              </div>
            </div>
          </motion.div>
          <div className="relative">
            <div className="absolute inset-0 bg-blue-500/20 blur-[100px] rounded-full"></div>
            <div className="relative bg-white/5 border border-white/10 p-8 rounded-[40px] backdrop-blur-xl">
              <div className="space-y-6">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="h-4 bg-white/5 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }} whileInView={{ width: `${40 + (i*20)}%` }}
                      className="h-full bg-blue-500" 
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* --- NOVA SEÇÃO: DIFERENCIAIS --- */}
        <section id="premium" className="mt-60">
          <div className="text-center mb-20">
            <h2 className="text-4xl font-black uppercase tracking-tighter">O Padrão <span className="text-blue-500">Elite</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: "Escrita STAR", desc: "Transformamos cargos em conquistas reais.", icon: <Trophy /> },
              { title: "Design ATS", desc: "Estrutura pronta para algoritmos de recrutamento.", icon: <ShieldCheck /> },
              { title: "Curadoria de Skills", desc: "Extração inteligente de competências técnicas.", icon: <MousePointer2 /> }
            ].map((item, i) => (
              <motion.div 
                key={i} whileHover={{ y: -10 }}
                className="p-10 rounded-[35px] bg-white/[0.02] border border-white/5 text-center group"
              >
                <div className="text-blue-500 flex justify-center mb-6 group-hover:scale-125 transition-transform">{item.icon}</div>
                <h4 className="font-black text-sm uppercase tracking-widest mb-4">{item.title}</h4>
                <p className="text-slate-500 text-sm font-light leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="max-w-7xl mx-auto px-10 py-20 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-10">
        <p className="text-[10px] font-black tracking-[0.3em] uppercase text-slate-600">© {new Date().getFullYear()} Hoffby tecnologia ltda. Todos os direitos reservados.</p>
        <div className="flex gap-8 text-[10px] font-black tracking-widest uppercase text-slate-400">
          <a href="#" className="hover:text-white">Privacidade</a>
          <a href="#" className="hover:text-white">Termos</a>
          <a href="#" className="hover:text-white">Contato</a>
        </div>
      </footer>
    </div>
  );
}