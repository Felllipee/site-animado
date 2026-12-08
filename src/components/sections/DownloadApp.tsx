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
      link: "https://github.com/Felllipee/site-animado/releases/download/v1.0.0/FastPlayer_Oficial.apk"
    },
    {
      title: "Renovar Assinatura Pelo App",
      desc: "Smart TVs e boxes",
      icon: "M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
      video: "https://www.dropbox.com/scl/fi/6zuvc2gju8ysihzmgwsd4/VID-20260216-WA0000.mp4?rlkey=u7mii9n9yyd5wjq9ybrmg07av&st=br4s7a7j&dl=1",
      poster: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1280&h=720&auto=format&fit=crop",
      btnText: "Baixar APK",
      link: "https://github.com/Felllipee/site-animado/releases/download/v1.0.0/FastPlayer_Oficial.apk"
    },
    {
      title: "Android TV / Fire TV",
      desc: "Amazon Fire devices",
      icon: "M6 20.25h12m-7.5-3v3m3-3v3m-10.125-3h17.25c.621 0 1.125-.504 1.125-1.125V4.875c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125V11.25c0 .621.504-1.125 1.125-1.125z",
      video: "https://www.dropbox.com/scl/fi/mth4bvohzmci2ta2b95pv/VID-20260216-WA0001.mp4?rlkey=gxz4klgrwpfxxdmnhlkzfzncx&st=m2paoyhh&dl=1",
      poster: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?q=80&w=1280&h=720&auto=format&fit=crop",
      btnText: "Baixar APK",
      link: "https://github.com/Felllipee/site-animado/releases/download/v1.0.0/FastPlayer_Oficial.apk"
    }
  ];
