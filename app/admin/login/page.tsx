'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { signInWithEmail, checkIsAdmin, signOutUser } from '@/lib/supabase/api';

export default function AdminLoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const { success, data, error: authError } = await signInWithEmail({ email, password });
    
    if (success && data?.id) {
      // Verificar se é admin
      const isAdmin = await checkIsAdmin(data.id);
      
      if (isAdmin) {
        // Sucesso: define o cookie para o middleware e redireciona
        document.cookie = "lk_admin_auth=true; path=/; max-age=86400";
        router.push('/admin');
      } else {
        // Não é admin: força o logout para não manter a sessão logada no client
        await signOutUser();
        setError('Acesso negado: Você não possui privilégios de administrador.');
      }
    } else {
      setError(authError || 'Email ou senha incorretos.');
    }
    
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] flex items-center justify-center p-4">
      <div className="bg-[#151515] p-8 rounded-lg border border-gray-800 w-full max-w-md">
        <div className="text-center mb-8">
          <span className="text-4xl mb-4 block">👑</span>
          <h1 className="text-2xl font-bold tracking-wider text-[#C9A84C] font-mono">
            ACESSO RESTRITO
          </h1>
          <p className="text-gray-400 font-mono text-sm mt-2">
            Área exclusiva para administradores
          </p>
        </div>

        <form onSubmit={handleLogin} className="flex flex-col gap-4">
          <div>
            <label className="block text-gray-400 text-sm font-mono mb-2">
              E-mail Administrativo
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-[#0D0D0D] border border-gray-700 text-white p-3 rounded font-mono focus:outline-none focus:border-[#C9A84C]"
              placeholder="admin@barbearia.com"
              required
            />
          </div>

          <div>
            <label className="block text-gray-400 text-sm font-mono mb-2">
              Senha de Acesso
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#0D0D0D] border border-gray-700 text-white p-3 rounded font-mono focus:outline-none focus:border-[#C9A84C]"
              placeholder="••••••••"
              required
            />
          </div>

          {error && (
            <p className="text-red-500 text-sm font-mono text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#C9A84C] hover:bg-[#F0D882] text-black font-bold font-mono py-3 rounded transition-colors mt-4 disabled:opacity-50"
          >
            {loading ? 'AUTENTICANDO...' : 'ENTRAR NO PAINEL'}
          </button>
        </form>
      </div>
    </div>
  );
}

