'use client';

import { motion } from 'framer-motion';

export default function DownloadApp() {
  const apps = [
    {
      title: "Celular e Tablet",
      desc: "Android 5.0+",
      icon: "M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3m-3 18.75h3",
      video: "https://www.dropbox.com/scl/fi/mth4bvohzmci2ta2b95pv/VID-20260216-WA0001.mp4?rlkey=gxz4klgrwpfxxdmnhlkzfzncx&st=m2paoyhh&dl=1",
      poster: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=1280&h=720&auto=format&fit=crop",
      btnText: "Baixar APK",
      link: "https://www.dropbox.com/scl/fi/44hxma767i6bw59qfeckk/FastPlayer-V2.2.5.apk?rlkey=wh1txe9lvt09m9xucunr6nnxa&st=ycvds85z&dl=1"
    },
    {
      title: "Renovar Assinatura Pelo App",
      desc: "Smart TVs e boxes",
      icon: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      video: "https://www.dropbox.com/scl/fi/6zuvc2gju8ysihzmgwsd4/VID-20260216-WA0000.mp4?rlkey=u7mii9n9yyd5wjq9ybrmg07av&st=br4s7a7j&dl=1",
      poster: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1280&h=720&auto=format&fit=crop",
      btnText: "Baixar APK",
      link: "https://www.dropbox.com/scl/fi/44hxma767i6bw59qfeckk/FastPlayer-V2.2.5.apk?rlkey=wh1txe9lvt09m9xucunr6nnxa&st=ycvds85z&dl=1"
    },
    {
      title: "Android TV / Fire TV",
      desc: "Amazon Fire devices",
      icon: "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v11.25c0 .621.504 1.125 1.125 1.125z",
      video: "https://www.dropbox.com/scl/fi/mth4bvohzmci2ta2b95pv/VID-20260216-WA0001.mp4?rlkey=gxz4klgrwpfxxdmnhlkzfzncx&st=m2paoyhh&dl=1",
      poster: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1280&h=720&auto=format&fit=crop",
      btnText: "Baixar APK",
      link: "https://www.dropbox.com/scl/fi/44hxma767i6bw59qfeckk/FastPlayer-V2.2.5.apk?rlkey=wh1txe9lvt09m9xucunr6nnxa&st=ycvds85z&dl=1"
    }
  ];

  return (
    <section id="download" className="py-24 bg-transparent relative z-10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-6xl font-bold mb-6 font-outfit text-white"
          >
            Baixe o <span className="text-primary">App FastPlayer</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl md:text-2xl text-gray-400 max-w-4xl mx-auto"
          >
            Instale em segundos e assista tudo no seu celular, TV ou tablet.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {apps.map((app, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.15 }}
              className="group"
            >
              <div className="aspect-video bg-gray-900 rounded-2xl overflow-hidden mb-6 relative border border-white/5 group-hover:border-white/20 transition-all shadow-2xl group-hover:shadow-primary/20">
                <video 
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" 
                  poster={app.poster} 
                  controls 
                  playsInline
                >
                  <source src={app.video} type="video/mp4" />
                </video>
              </div>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2 font-outfit">{app.title}</h3>
                <p className="text-gray-400 mb-6">{app.desc}</p>
                <a 
                  href={app.link} 
                  target="_blank" 
                  rel="noreferrer"
                  className="btn-netflix px-8 py-4 rounded-xl text-lg font-bold w-full flex items-center justify-center gap-2 group-hover:-translate-y-1 transition-transform"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d={app.icon} />
                  </svg>
                  {app.btnText}
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
