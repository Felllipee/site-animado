'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FastLinkAdmin() {
  const [clickCount, setClickCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('fastlink');
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Config state
  // O token de admin fica SOMENTE em memória (nunca no localStorage):
  // ele é enviado no cabeçalho da chamada à API e some ao fechar a página.
  const [adminToken, setAdminToken] = useState('');
  const [repoOwner, setRepoOwner] = useState('');
  const [repoName, setRepoName] = useState('');

  // Form state
  const [slug, setSlug] = useState('');
  const [title, setTitle] = useState('');
  const [image, setImage] = useState('');
  const [destinationUrl, setDestinationUrl] = useState('https://wa.me/5511953390946');
  
  const [isLoading, setIsLoading] = useState(false);
  const [statusMessage, setStatusMessage] = useState({ text: '', type: '' });

  useEffect(() => {
    // Carrega apenas dados não secretos (usuário/repositório).
    // Remove qualquer token salvo por versões antigas do painel.
    localStorage.removeItem('fastlink_gh_token');
    setRepoOwner(localStorage.getItem('fastlink_gh_owner') || '');
    setRepoName(localStorage.getItem('fastlink_gh_repo') || '');
  }, []);

  const saveConfig = () => {
    // O token NÃO é salvo no navegador: fica só na memória desta página.
    localStorage.removeItem('fastlink_gh_token');
    localStorage.setItem('fastlink_gh_owner', repoOwner);
    localStorage.setItem('fastlink_gh_repo', repoName);
    setStatusMessage({ text: 'Configurações salvas! (o token não fica salvo no navegador)', type: 'success' });
    setTimeout(() => setStatusMessage({ text: '', type: '' }), 3000);
  };

  const handleGenerateLink = async () => {
    if (!repoOwner || !repoName) {
      setActiveTab('config');
      setStatusMessage({ text: 'Erro: Preencha as configurações do GitHub (Usuário e Repositório) primeiro!', type: 'error' });
      return;
    }
    if (!slug || !title) {
      setStatusMessage({ text: 'Erro: Preencha pelo menos o Identificador (Slug) e o Título.', type: 'error' });
      return;
    }

    setIsLoading(true);
    setStatusMessage({ text: 'Comitando no GitHub (isso pode levar uns segundos)...', type: 'info' });

    try {
      const res = await fetch('/api/github', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-admin-token': adminToken },
        body: JSON.stringify({
          slug,
          title,
          image,
          destinationUrl
        })
      });

      const data = await res.json();
      
      if (res.ok) {
        setStatusMessage({ text: `Sucesso! O link /p/${slug} estará disponível assim que a Vercel finalizar o deploy.`, type: 'success' });
        setSlug('');
        setTitle('');
      } else {
        setStatusMessage({ text: data.error || 'Erro desconhecido.', type: 'error' });
      }
    } catch (err) {
      setStatusMessage({ text: 'Falha na comunicação com a API local.', type: 'error' });
    } finally {
      setIsLoading(false);
    }
  };

  const handleLockClick = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    const newCount = clickCount + 1;
    setClickCount(newCount);

    if (!isOpen) {
      if (newCount >= 30) {
        setIsOpen(true);
        setClickCount(0);
      }
    } else {
      if (newCount >= 3) {
        setIsOpen(false);
        setClickCount(0);
      }
    }

    timeoutRef.current = setTimeout(() => {
      setClickCount(0);
    }, 1500);
  };

  return (
    <section id="fastlink" className="bg-black relative z-20 pb-2">
      <div className="container mx-auto px-4 py-4 text-center">
        <button 
          onClick={handleLockClick} 
          className="text-red-600 hover:text-white hover:scale-110 transition-all focus:outline-none p-2"
          title="Área Restrita"
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-8 h-8 inline-block">
            <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
          </svg>
          {clickCount > 3 && !isOpen && (
            <span className="text-[10px] text-red-500 ml-1 font-bold">{clickCount}</span>
          )}
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="overflow-hidden bg-[#050505]"
          >
            <div className="container mx-auto px-4 pb-20 pt-8">
              <div className="max-w-5xl mx-auto">
                
                {/* Admin Tabs */}
                <div className="flex justify-center space-x-2 md:space-x-4 mb-10 border-b border-white/10 pb-4 overflow-x-auto">
                  <button 
                    onClick={() => { setActiveTab('fastlink'); setStatusMessage({text:'', type:''}); }}
                    className={`font-bold px-4 py-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'fastlink' ? 'border-primary text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                  >
                    Gerador FastLink
                  </button>
                  <button 
                    onClick={() => { setActiveTab('config'); setStatusMessage({text:'', type:''}); }}
                    className={`font-bold px-4 py-2 border-b-2 transition-colors whitespace-nowrap ${activeTab === 'config' ? 'border-primary text-white' : 'border-transparent text-gray-500 hover:text-gray-300'}`}
                  >
                    Configurações
                  </button>
                </div>

                {/* Status Message */}
                {statusMessage.text && (
                  <div className={`mb-6 p-4 rounded-lg text-center font-bold ${
                    statusMessage.type === 'error' ? 'bg-red-900/50 text-red-200 border border-red-500' : 
                    statusMessage.type === 'success' ? 'bg-green-900/50 text-green-200 border border-green-500' :
                    'bg-blue-900/50 text-blue-200 border border-blue-500'
                  }`}>
                    {statusMessage.text}
                  </div>
                )}

                {/* Tab Content */}
                <div className="glass-card rounded-2xl p-6 md:p-8 border border-primary/30 shadow-[0_0_15px_rgba(229,9,20,0.1)]">
                  
                  {activeTab === 'fastlink' && (
                    <div>
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold mb-2"><span className="text-primary">FastLink</span> WhatsApp Previews</h2>
                        <p className="text-gray-400 text-sm">Gere links com previews ricos (vídeos e imagens) que rodam direto no WhatsApp!</p>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Identificador (Slug) *</label>
                          <input type="text" value={slug} onChange={(e) => setSlug(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="Ex: promo-joao" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Título do Preview *</label>
                          <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="Assista Agora!" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">URL da Imagem (Thumbnail)</label>
                          <input type="url" value={image} onChange={(e) => setImage(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="https://sua-imagem.com/img.jpg" />
                        </div>
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Destino (Ao Clicar)</label>
                          <input type="url" value={destinationUrl} onChange={(e) => setDestinationUrl(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="https://wa.me/5511..." />
                        </div>
                      </div>
                      <button 
                        onClick={handleGenerateLink}
                        disabled={isLoading}
                        className={`w-full px-8 py-4 rounded-xl text-lg font-bold text-white uppercase flex items-center justify-center gap-2 transition-all ${isLoading ? 'bg-gray-700 cursor-not-allowed' : 'btn-netflix hover:scale-105'}`}
                      >
                        {isLoading ? 'Aguarde, processando...' : 'Gerar e Publicar FastLink'}
                      </button>
                    </div>
                  )}

                  {activeTab === 'config' && (
                    <div>
                      <div className="text-center mb-8">
                        <h2 className="text-2xl font-bold mb-2">Configurações <span className="text-primary">GitHub</span></h2>
                        <p className="text-gray-400 text-sm">A sua chave do GitHub já está **segura e criptografada** no servidor (variáveis de ambiente). Aqui você só precisa configurar o nome do seu repositório.</p>
                      </div>
                      <div className="grid grid-cols-1 gap-6 mb-6">
                        <div>
                          <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Token de Admin (o mesmo configurado no servidor)</label>
                          <input type="password" value={adminToken} onChange={(e) => setAdminToken(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-gray-500 focus:border-primary focus:outline-none transition-colors" placeholder="Não fica salvo no navegador. Digite a cada uso." />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Usuário do GitHub (Dono) *</label>
                            <input type="text" value={repoOwner} onChange={(e) => setRepoOwner(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="Ex: seunome" />
                          </div>
                          <div>
                            <label className="block text-xs font-bold text-gray-400 uppercase mb-2">Nome do Repositório *</label>
                            <input type="text" value={repoName} onChange={(e) => setRepoName(e.target.value)} className="w-full px-4 py-3 rounded-lg bg-[#1a1a1a] border border-[#333] text-white focus:border-primary focus:outline-none transition-colors" placeholder="Ex: site-animado" />
                          </div>
                        </div>
                      </div>
                      <button 
                        onClick={saveConfig}
                        className="btn-netflix w-full px-8 py-4 rounded-xl text-lg font-bold text-white uppercase flex items-center justify-center gap-2"
                      >
                        Salvar Configurações no Navegador
                      </button>
                    </div>
                  )}

                </div>

              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
