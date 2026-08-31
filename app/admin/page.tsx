'use client';

import React, { useState, useEffect } from 'react';
import { fetchAppointmentsByDate, updateAppointmentStatus } from '@/lib/supabase/api';
import { DatabaseAppointment } from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminPage() {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [appointments, setAppointments] = useState<DatabaseAppointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  const loadAppointments = async (date: string) => {
    setLoading(true);
    const data = await fetchAppointmentsByDate(date);
    setAppointments(data);
    setLoading(false);
  };

  useEffect(() => {
    loadAppointments(selectedDate);
  }, [selectedDate]);

  const handleStatusChange = async (id: string | undefined, newStatus: 'confirmed' | 'completed' | 'cancelled') => {
    if (!id) return;
    const ok = await updateAppointmentStatus(id, newStatus);
    if (ok) {
      setAppointments((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#0D0D0D] text-white p-4 md:p-8 font-sans">
      {/* Header Admin */}
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between border-b border-[#C9A84C]/30 pb-6 mb-8 gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">👑</span>
            <h1 className="text-2xl font-bold tracking-wider text-[#C9A84C] font-mono">
              LAST KINGS — PAINEL BARBEARIA
            </h1>
          </div>
          <p className="text-xs text-gray-400 mt-1 font-mono">
            Gerenciamento de Agendamentos RPG & Clientes
          </p>
        </div>

        {/* Indicador de Status da Conexão Banco */}
        <div className="flex items-center gap-2 bg-[#1A1A1A] px-3 py-1.5 border border-gray-800 rounded">
          <span className={`w-2.5 h-2.5 rounded-full ${isSupabaseConfigured ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
          <span className="text-xs font-mono text-gray-300">
            {isSupabaseConfigured ? 'Supabase Conectado' : 'Modo Offline / Sem ENV'}
          </span>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Sidebar Filtros */}
        <div className="bg-[#151515] p-5 border border-gray-800 rounded-lg h-fit flex flex-col gap-4">
          <h2 className="text-sm font-bold text-[#C9A84C] uppercase tracking-wider font-mono">
            🗓️ Selecionar Data
          </h2>
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="bg-[#0D0D0D] border border-gray-700 text-white p-2 rounded font-mono text-sm focus:outline-none focus:border-[#C9A84C]"
          />

          <div className="text-xs text-gray-400 pt-4 border-t border-gray-800 flex flex-col gap-1 font-mono">
            <span>Total no Dia: <strong className="text-white">{appointments.length}</strong></span>
            <span>Confirmados: <strong className="text-green-400">{appointments.filter(a => a.status === 'confirmed').length}</strong></span>
            <span>Concluídos: <strong className="text-blue-400">{appointments.filter(a => a.status === 'completed').length}</strong></span>
          </div>
        </div>

        {/* Listagem de Agendamentos */}
        <div className="md:col-span-3 flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold font-mono text-gray-200">
              Agendamentos para {selectedDate.split('-').reverse().join('/')}
            </h2>
            <button
              onClick={() => loadAppointments(selectedDate)}
              className="text-xs bg-[#1A1A1A] hover:bg-[#252525] border border-gray-700 px-3 py-1.5 rounded font-mono transition-colors"
            >
              🔄 Atualizar
            </button>
          </div>

          {loading ? (
            <div className="bg-[#151515] p-8 border border-gray-800 rounded-lg text-center font-mono text-sm text-gray-400">
              Carregando agendamentos...
            </div>
          ) : appointments.length === 0 ? (
            <div className="bg-[#151515] p-8 border border-gray-800 rounded-lg text-center font-mono text-sm text-gray-500">
              Nenhum agendamento encontrado para esta data.
            </div>
          ) : (
            <div className="flex flex-col gap-3">
              {appointments.map((app) => (
                <div
                  key={app.id || Math.random()}
                  className="bg-[#151515] p-4 border border-gray-800 hover:border-[#C9A84C]/50 rounded-lg flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="bg-[#C9A84C]/10 border border-[#C9A84C]/30 text-[#C9A84C] font-mono font-bold px-3 py-2 rounded text-center min-w-[70px]">
                      {app.appointment_time}
                    </div>
                    <div>
                      <h3 className="font-bold text-white text-sm font-mono">
                        {app.service_name}
                      </h3>
                      <p className="text-xs text-gray-400 font-mono mt-0.5">
                        Barbeiro: <span className="text-gray-200">{app.barber_name}</span> | Cliente: <span className="text-gray-200">{app.client_name}</span>
                      </p>
                      <span className="text-xs text-[#F0D882] font-mono font-bold mt-1 block">
                        R$ {app.price}
                      </span>
                    </div>
                  </div>

                  {/* Ações de Status */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    <button
                      onClick={() => handleStatusChange(app.id, 'completed')}
                      className={`text-xs px-2.5 py-1 rounded font-mono border transition-colors ${
                        app.status === 'completed'
                          ? 'bg-blue-600/20 border-blue-500 text-blue-400'
                          : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'
                      }`}
                    >
                      Concluído
                    </button>

                    <button
                      onClick={() => handleStatusChange(app.id, 'cancelled')}
                      className={`text-xs px-2.5 py-1 rounded font-mono border transition-colors ${
                        app.status === 'cancelled'
                          ? 'bg-red-600/20 border-red-500 text-red-400'
                          : 'bg-gray-800 border-gray-700 text-gray-400 hover:text-white'
                      }`}
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
