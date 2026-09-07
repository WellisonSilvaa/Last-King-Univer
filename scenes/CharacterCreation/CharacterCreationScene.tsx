'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/hooks/useGameStore';
import { PixelButton } from '@/components/PixelButton/PixelButton';
import { signUpWithEmail, signInWithEmail, fetchUserProfile } from '@/lib/supabase/api';
import { DEFAULT_AVATARS } from '@/lib/constants';

export const CharacterCreationScene: React.FC = () => {
  const { setUserId, setUserEmail, setClientPhone, setPlayerName, setProfileCreated, setAvatar, loadProfileFromStorage } = useGameStore();

  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async () => {
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Informe um e-mail válido.');
      return;
    }

    if (!password || password.length < 6) {
      setError('A senha deve ter pelo menos 6 caracteres.');
      return;
    }

    setIsLoading(true);

    try {
      if (mode === 'register') {
        if (!name.trim()) {
          setError('Digite o nome do seu aventureiro!');
          setIsLoading(false);
          return;
        }

        const res = await signUpWithEmail({
          email: email.trim(),
          password,
          name: name.trim(),
          phone: phone.trim() ? phone.replace(/\D/g, '') : undefined,
        });

        if (!res.success || !res.data) {
          setError(res.error || 'Não foi possível criar sua conta.');
          setIsLoading(false);
          return;
        }

        // Sucesso ao registrar
        setUserId(res.data.id);
        setUserEmail(email.trim());
        setPlayerName(name.trim());
        setClientPhone(phone.trim() ? phone.replace(/\D/g, '') : null);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('lk_client_id', res.data.id);
        }
        setProfileCreated(true);
      } else {
        // Modo Login
        const res = await signInWithEmail({
          email: email.trim(),
          password,
        });

        if (!res.success || !res.data) {
          setError(res.error || 'Credenciais inválidas. Verifique seu e-mail e senha.');
          setIsLoading(false);
          return;
        }

        const userId = res.data.id;
        setUserId(userId);
        setUserEmail(res.data.email);
        if (typeof window !== 'undefined') {
          window.localStorage.setItem('lk_client_id', userId);
        }

        // Buscar dados do perfil do Supabase
        const profile = await fetchUserProfile(userId);
        if (profile) {
          const avatar = DEFAULT_AVATARS.find((a) => a.id === profile.avatar_id) || DEFAULT_AVATARS[0];
          setPlayerName(profile.name);
          setClientPhone(profile.phone || null);
          setAvatar(avatar);
        }

        setProfileCreated(true);
      }
    } catch (err: any) {
      console.error('Erro na autenticação:', err);
      setError(err?.message || 'Erro de conexão com o servidor.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black flex items-center justify-center p-4">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `linear-gradient(rgba(201,168,76,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.3) 1px, transparent 1px)`,
          backgroundSize: '32px 32px',
        }}
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.5, ease: 'backOut' }}
        className="relative w-full max-w-sm"
      >
        <div className="bg-[#0D0D0D] border-2 border-[#C9A84C] shadow-[0_0_40px_rgba(201,168,76,0.3),8px_8px_0px_#000] p-6 flex flex-col items-center gap-4">
          <div className="w-full text-center border-b-2 border-[#C9A84C]/40 pb-3">
            <motion.div
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="text-3xl mb-1"
            >
              👑
            </motion.div>
            <h1 className="font-pixel text-[11px] text-[#C9A84C] tracking-widest uppercase">
              LAST KINGS BARBEARIA
            </h1>
            <p className="font-pixel text-[8px] text-gray-400 mt-1">
              REINO AGUARDA SUA CHEGADA
            </p>
          </div>

          {/* Abas: Entrar / Criar Conta */}
          <div className="w-full grid grid-cols-2 gap-1 bg-[#151515] p-1 border border-[#C9A84C]/30">
            <button
              onClick={() => {
                setMode('login');
                setError('');
              }}
              className={`py-1.5 font-pixel text-[8px] uppercase tracking-wider transition-colors ${
                mode === 'login'
                  ? 'bg-[#C9A84C] text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              ENTRAR
            </button>
            <button
              onClick={() => {
                setMode('register');
                setError('');
              }}
              className={`py-1.5 font-pixel text-[8px] uppercase tracking-wider transition-colors ${
                mode === 'register'
                  ? 'bg-[#C9A84C] text-black font-bold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              CRIAR CONTA
            </button>
          </div>

          <div className="w-full flex flex-col gap-2.5">
            {mode === 'register' && (
              <div className="flex flex-col gap-1">
                <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">
                  ⚔️ Nome do Aventureiro
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ex: Lorde Samuel"
                  maxLength={50}
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-1.5 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors"
                />
              </div>
            )}

            <div className="flex flex-col gap-1">
              <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">
                📧 E-mail
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="seuemail@exemplo.com"
                className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-1.5 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">
                🔑 Senha
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                placeholder="••••••••"
                className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-1.5 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors"
              />
            </div>

            {mode === 'register' && (
              <div className="flex flex-col gap-1">
                <label className="font-pixel text-[7px] text-[#8899CC] uppercase tracking-wide">
                  📱 Telefone (Opcional)
                </label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="(11) 99999-9999"
                  maxLength={20}
                  className="w-full bg-[#0D0D0D] border border-[#C9A84C]/60 focus:border-[#C9A84C] outline-none px-3 py-1.5 font-pixel text-[9px] text-white placeholder:text-gray-600 transition-colors"
                />
              </div>
            )}

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="font-pixel text-[7px] text-red-400 text-center mt-1"
              >
                ⚠️ {error}
              </motion.p>
            )}
          </div>

          <PixelButton
            variant="primary"
            size="md"
            onClick={handleSubmit}
            disabled={isLoading}
            className="w-full mt-1"
          >
            {isLoading
              ? 'PROCESSANDO...'
              : mode === 'login'
              ? 'ENTRAR NO REINO'
              : 'REGISTRAR PERSONAGEM'}
          </PixelButton>
        </div>
      </motion.div>
    </div>
  );
};

