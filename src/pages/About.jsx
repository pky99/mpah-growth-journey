import fotoMpah from '../assets/profil.jpg';
import React from 'react';

export default function About() {
  const socialLinks = [
    { name: 'WhatsApp', icon: '💬', link: 'https://wa.me/62895615749560', color: 'hover:bg-green-500' },
    { name: 'Instagram', icon: '📸', link: 'https://instagram.com/mfaakhrizikria', color: 'hover:bg-pink-500' },
    { name: 'Github', icon: '💻', link: 'https://github.com/pky99', color: 'hover:bg-gray-700' },
  ];

  return (
    <div className="fade-in pt-10 pb-20 text-center">
      {/* Profil Foto Section */}
      <div className="relative inline-block mb-8">
        <div className="w-32 h-32 md:w-40 md:h-40 rounded-[3rem] overflow-hidden border-4 border-purple-500/20 p-1 bg-gradient-to-tr from-purple-500 to-fuchsia-500">
          <img 
            src={fotoMpah }// GANTI DENGAN FOTO KAMU DI SINI
            alt="Mpah" 
            className="w-full h-full object-cover rounded-[2.8rem]"
          />
        </div>
        <div className="absolute -bottom-2 -right-2 bg-purple-600 text-[10px] font-black px-3 py-1 rounded-full border-2 border-[#020617] uppercase tracking-tighter">
          Master
        </div>
      </div>

      <h2 className="text-3xl font-black mb-2 tracking-tighter">Mpah Journey</h2>
      <p className="text-gray-500 text-sm mb-8 italic">"Hidup harus tetap bernafas"</p>

      {/* Deskripsi Singkat */}
      <div className="bg-white/5 border border-white/10 rounded-[2.5rem] p-8 mb-10 text-left">
        <h4 className="text-xs font-black text-purple-400 uppercase tracking-widest mb-4 italic underline decoration-purple-500/30">About Me</h4>
        <p className="text-sm text-gray-300 leading-relaxed">
          Halo! Saya Mpah. Seorang penjelajah teknologi yang lagi hobi banget ngulik React. 
          Web ini adalah saksi perjalanan saya belajar koding dari nol sampai jadi sesuatu yang bisa kamu lihat sekarang.
        </p>
      </div>

      {/* Social Media Buttons */}
      <div className="grid grid-cols-1 gap-3">
        {socialLinks.map((soc) => (
          <a 
            key={soc.name}
            href={soc.link}
            target="_blank"
            rel="noopener noreferrer"
            className={`flex items-center justify-between p-5 bg-white/5 border border-white/10 rounded-2xl transition-all duration-300 group ${soc.color}`}
          >
            <div className="flex items-center gap-4">
              <span className="text-xl">{soc.icon}</span>
              <span className="text-sm font-bold uppercase tracking-widest text-gray-300 group-hover:text-white">
                {soc.name}
              </span>
            </div>
            <span className="text-xs opacity-0 group-hover:opacity-100 transition-all text-white font-black">
              CONNECT ↗
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}