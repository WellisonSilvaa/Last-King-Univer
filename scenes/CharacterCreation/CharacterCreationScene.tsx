'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { upsertUserProfile, findProfileByPhone } from '@/lib/supabase/api';
import { DEFAULT_AVATARS } from '@/lib/constants';

export const CharacterCreationScene: React.FC = () => {
  const { setUserId, setClientPhone, setPlayerName, setProfileCreated, setAvatar } = useGameStore();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleEnter = async () => {
    if (!name.trim()) { setError('Digite o nome do seu aventureiro!'); return; }
    if (!phone.trim() || phone.replace(/\D/g, '').length < 10) { setError('Informe um numero valido (DDD + numero).'); return; }

    setIsLoading(true);
    setError('');
    const cleanPhone = phone.replace(/\D/g, '');

    try {
      const existingProfile = await findProfileByPhone(cleanPhone);

      if (existingProfile) {
        const avatar = DEFAULT_AVATARS.find((a) => a.id === existingProfile.avatar_id) || DEFAULT_AVATARS[0];
        setUserId(existingProfile.id);
        setPlayerName(existingProfile.name);
        setClientPhone(cleanPhone);
        setAvatar(avatar);
        if (typeof window !== 'undefined') window.localStorage.setItem('lk_client_id', existingProfile.id);
      } else {
        const res = await upsertUserProfile({ name: name.trim(), phone: cleanPhone, xp: 0, avatar_id: DEFAULT_AVATARS[0].id });
        if (!res.success || !res.data?.id) { setError('Nao foi possivel criar seu perfil. Tente novamente.'); setIsLoading(false); return; }
        setUserId(res.data.id);
        setPlayerName(name.trim());
        setClientPhone(cleanPhone);
        if (typeof window !== 'undefined') window.localStorage.setItem('lk_client_id', res.data.id);
      }

      setProfileCreated(true);
    } catch (err) {
      console.error('Erro ao criar personagem:', err);
      setError('Erro de conexao. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4">
      <div className="absolute inset-0 opacity-10" style={{ backgroundImage: `linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)`, backgroundSize: '32px 32px' }} />


      <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 0.5, ease: 'backOut' }} className="relative w-full max-w-sm">
        <div className="bg-[#0D0D0D] border-2 border-[#C9A84C] shadow-[0_0_40px_rgba(201,168,76,0.3),8px_8px_0px_#000] p-6 flex flex-col items-center gap-5">

          <div className="w-full text-center border-b-2 border-[#C9A84C]/40 pb-4">
            <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 2, repeat: Infinity }} className="text-3xl mb-2">👑</motion.div>
            <h1 className="font-pixel text-[11px] text-[#C9A84C] tracking-widest uppercase">LAST KINGS BARBEARIA</h1>
            <p className="font-pixel text-[8px] text-gray-400 mt-1">REINO AGUARDA SUA CHEGADA</p>
          </div>

          <div className="w-full bg-[#151515] border border-[#C9A84C]/30 p-3 text-center">
            <p className="font-pixel text-[9px] text-[#F0D882] leading-relaxed">✨ ANTES DE ENTRAR NO REINO...</p>
            <p className="font-pixel text-[7px] text-gray-400 mt-1 leading-relaxed">Identifique-se, aventureiro. Seu progresso sera salvo para sempre.</p>
          </div>

          <div className="w-full flex flex-col gap-3">
            <div className="flex flex-col gap-1">
              <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">⚔️ Nome do Aventureiro</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleEnter()} placeholder="Ex: Lorde Samuel" maxLength={50} className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-2 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors" />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">📱 Numero de Convocacao</label>
              <input type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} onKeyDown={(e) => e.key === 'Enter' && handleEnter()} placeholder="(11) 99999-9999" maxLength={20} className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-2 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors" />
            </div>

            {error && (<motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-pixel text-[7px] text-red-400 text-center">⚠️ {error}</motion.p>)}
          </div>

          <PixelButton variant="primary" size="md" onClick={handleEnter} disabled={isLoading} className="w-full">
            {isLoading ? 'CONVOCANDO...' : 'ENTRAR NO REINO'}
          </PixelButton>

          <p className="font-pixel text-[6.5px] text-gray-600 text-center leading-relaxed">
            Ja tem um personagem em outro dispositivo?<br />Informe o mesmo numero para recuperar seu progresso.
          </p>
        </div>
      </motion.div>
    </div>
  );
};
