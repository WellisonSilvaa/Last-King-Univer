'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { 
  fetchAppointmentsByDate, updateAppointmentStatus, deleteAppointment, saveAppointment, fetchBarbersFromSupabase,
  fetchAllServicesAdmin, createService, updateService, deleteService,
  fetchBusinessHours, updateBusinessHours, 
  fetchSpecialDays, upsertSpecialDay, deleteSpecialDay
} from '@/lib/supabase/api';
import { DatabaseAppointment, DatabaseService, DatabaseBusinessHours, DatabaseSpecialDay, DatabaseBarber } from '@/types/database';
import { isSupabaseConfigured } from '@/lib/supabase/client';

export default function AdminPage() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'appointments' | 'services' | 'schedules'>('appointments');

  const handleLogout = () => {
    document.cookie = "lk_admin_auth=; path=/; max-age=0";
    router.push('/admin/login');
  };

  return (
    <div className="flex h-screen bg-[#0D0D0D] text-white font-sans overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 bg-[#151515] border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-2xl">👑</span>
            <h1 className="text-xl font-bold tracking-wider text-[#C9A84C] font-mono leading-tight">
              LAST KINGS<br/>ADMIN
            </h1>
          </div>
          <div className="flex items-center gap-2 mt-4">
            <span className={`w-2 h-2 rounded-full ${isSupabaseConfigured ? 'bg-green-500 animate-pulse' : 'bg-yellow-500'}`} />
            <span className="text-[10px] font-mono text-gray-400">
              {isSupabaseConfigured ? 'Conectado' : 'Offline'}
            </span>
          </div>
        </div>
        
        <div className="flex-1 p-4 flex flex-col gap-2">
          <button 
            onClick={() => setActiveTab('appointments')}
            className={`text-left px-4 py-3 rounded font-mono text-sm transition-colors ${activeTab === 'appointments' ? 'bg-[#C9A84C] text-black font-bold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            📅 Agendamentos
          </button>
          <button 
            onClick={() => setActiveTab('services')}
            className={`text-left px-4 py-3 rounded font-mono text-sm transition-colors ${activeTab === 'services' ? 'bg-[#C9A84C] text-black font-bold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            ✂️ Serviços
          </button>
          <button 
            onClick={() => setActiveTab('schedules')}
            className={`text-left px-4 py-3 rounded font-mono text-sm transition-colors ${activeTab === 'schedules' ? 'bg-[#C9A84C] text-black font-bold' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
          >
            ⏱️ Horários
          </button>
        </div>

        <div className="p-4 border-t border-gray-800">
          <button 
            onClick={handleLogout}
            className="w-full text-left px-4 py-3 rounded font-mono text-sm text-red-400 hover:bg-red-900/20 transition-colors"
          >
            🚪 Sair
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        <div className="flex-1 overflow-y-auto p-8">
          {activeTab === 'appointments' && <AppointmentsTab />}
          {activeTab === 'services' && <ServicesTab />}
          {activeTab === 'schedules' && <SchedulesTab />}
        </div>
      </div>
    </div>
  );
}

// === COMPONENTES DE ABAS ===

function AppointmentsTab() {
  const [selectedDate, setSelectedDate] = useState<string>(
    new Date().toISOString().split('T')[0]
  );
  const [appointments, setAppointments] = useState<DatabaseAppointment[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Form states
  const [isCreating, setIsCreating] = useState(false);
  const [services, setServices] = useState<DatabaseService[]>([]);
  const [barbers, setBarbers] = useState<DatabaseBarber[]>([]);
  const [newAppt, setNewAppt] = useState<Partial<DatabaseAppointment>>({
    client_name: '', client_phone: '', appointment_time: '09:00'
  });

  const loadAppointments = async (date: string) => {
    setLoading(true);
    const data = await fetchAppointmentsByDate(date);
    setAppointments(data);
    setLoading(false);
  };

  useEffect(() => {
    loadAppointments(selectedDate);
  }, [selectedDate]);

  const handleOpenCreate = async () => {
    setIsCreating(true);
    if (services.length === 0) {
      const s = await fetchAllServicesAdmin();
      setServices(s);
    }
    if (barbers.length === 0) {
      const b = await fetchBarbersFromSupabase();
      setBarbers(b);
    }
  };

  const handleCreate = async () => {
    if (!newAppt.client_name || !newAppt.service_id || !newAppt.barber_id || !newAppt.appointment_time) {
      return alert('Preencha os campos obrigatórios (Nome, Serviço, Barbeiro, Hora).');
    }
    const srv = services.find(s => s.id === newAppt.service_id);
    const brb = barbers.find(b => b.id === newAppt.barber_id);
    
    if (!srv || !brb) return;

    const payload: DatabaseAppointment = {
      client_name: newAppt.client_name,
      client_phone: newAppt.client_phone || '',
      service_id: srv.id,
      barber_id: brb.id,
      service_name: srv.name,
      barber_name: brb.name,
      appointment_date: selectedDate,
      appointment_time: newAppt.appointment_time!,
      price: srv.price,
      status: 'confirmed'
    };

    const res = await saveAppointment(payload);
    if (res.success) {
      setIsCreating(false);
      setNewAppt({ client_name: '', client_phone: '', appointment_time: '09:00' });
      loadAppointments(selectedDate);
    } else {
      alert('Erro ao criar: ' + res.error);
    }
  };

  const handleStatusChange = async (id: string | undefined, newStatus: 'confirmed' | 'completed' | 'cancelled') => {
    if (!id) return;
    const ok = await updateAppointmentStatus(id, newStatus);
    if (ok) {
      setAppointments((prev) =>
        prev.map((app) => (app.id === id ? { ...app, status: newStatus } : app))
      );
    }
  };

  const handleDelete = async (id: string | undefined) => {
    if (!id) return;
    if (confirm('Tem certeza que deseja excluir este agendamento?')) {
      const ok = await deleteAppointment(id);
      if (ok) {
        setAppointments((prev) => prev.filter((app) => app.id !== id));
      }
    }
  };

  const getStatusStyles = (status?: string) => {
    switch (status) {
      case 'completed': return 'border-blue-500/50 bg-blue-900/10';
      case 'cancelled': return 'border-red-500/50 bg-red-900/10 opacity-70';
      default: return 'border-gray-800 bg-[#151515] hover:border-[#C9A84C]/50';
    }
  };

  return (
    <div className="max-w-5xl mx-auto flex flex-col md:flex-row gap-6">
      <div className="w-full md:w-64 bg-[#151515] p-5 border border-gray-800 rounded-lg h-fit flex flex-col gap-4">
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

      <div className="flex-1 flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <h2 className="text-lg font-bold font-mono text-gray-200">
            Agendamentos para {selectedDate.split('-').reverse().join('/')}
          </h2>
          <div className="flex gap-2">
            <button
              onClick={handleOpenCreate}
              className="text-xs bg-[#C9A84C] text-black font-bold hover:bg-[#F0D882] px-3 py-1.5 rounded font-mono transition-colors"
            >
              + Novo Agendamento
            </button>
            <button
              onClick={() => loadAppointments(selectedDate)}
              className="text-xs bg-[#1A1A1A] hover:bg-[#252525] border border-gray-700 px-3 py-1.5 rounded font-mono transition-colors"
            >
              🔄 Atualizar
            </button>
          </div>
        </div>

        {isCreating && (
          <div className="bg-[#151515] p-5 border border-[#C9A84C] rounded-lg flex flex-col gap-4 mb-2">
            <h3 className="font-mono text-[#C9A84C] font-bold">Criar Agendamento (Admin)</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
              <label className="flex flex-col gap-1">
                <span className="text-gray-400 text-xs">Nome do Cliente</span>
                <input placeholder="Ex: João Silva" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={newAppt.client_name || ''} onChange={e => setNewAppt({...newAppt, client_name: e.target.value})} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400 text-xs">Telefone (Opcional)</span>
                <input placeholder="Ex: 11999999999" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={newAppt.client_phone || ''} onChange={e => setNewAppt({...newAppt, client_phone: e.target.value})} />
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400 text-xs">Serviço</span>
                <select className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={newAppt.service_id || ''} onChange={e => setNewAppt({...newAppt, service_id: e.target.value})}>
                  <option value="">Selecione um serviço...</option>
                  {services.map(s => <option key={s.id} value={s.id}>{s.name} (R$ {s.price})</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400 text-xs">Barbeiro</span>
                <select className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={newAppt.barber_id || ''} onChange={e => setNewAppt({...newAppt, barber_id: e.target.value})}>
                  <option value="">Selecione um barbeiro...</option>
                  {barbers.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="text-gray-400 text-xs">Horário</span>
                <input type="time" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={newAppt.appointment_time || ''} onChange={e => setNewAppt({...newAppt, appointment_time: e.target.value})} />
              </label>
            </div>
            <div className="flex gap-2 justify-end mt-2">
              <button onClick={() => setIsCreating(false)} className="px-4 py-2 bg-gray-800 text-white rounded font-mono text-sm hover:bg-gray-700">Cancelar</button>
              <button onClick={handleCreate} className="px-4 py-2 bg-[#C9A84C] text-black font-bold rounded font-mono text-sm hover:bg-[#F0D882]">Salvar Agendamento</button>
            </div>
          </div>
        )}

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
            {appointments.map((app) => {
              const isCancelled = app.status === 'cancelled';
              const isCompleted = app.status === 'completed';
              
              return (
                <div
                  key={app.id || Math.random()}
                  className={`p-4 border rounded-lg flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 transition-all ${getStatusStyles(app.status)}`}
                >
                  <div className="flex items-center gap-4">
                    <div className={`border font-mono font-bold px-3 py-2 rounded text-center min-w-[70px] ${isCancelled ? 'bg-gray-900 text-gray-500 border-gray-700' : 'bg-[#C9A84C]/10 text-[#C9A84C] border-[#C9A84C]/30'}`}>
                      {app.appointment_time}
                    </div>
                    <div>
                      <h3 className={`font-bold text-sm font-mono flex items-center flex-wrap gap-2 ${isCancelled ? 'line-through text-gray-500' : 'text-white'}`}>
                        {app.service_name}
                        {isCompleted && <span className="text-[10px] bg-blue-600 text-white px-1.5 py-0.5 rounded font-sans tracking-wide">✓ CONCLUÍDO</span>}
                        {isCancelled && <span className="text-[10px] bg-red-600 text-white px-1.5 py-0.5 rounded font-sans tracking-wide">✕ CANCELADO</span>}
                      </h3>
                      <p className={`text-xs font-mono mt-0.5 ${isCancelled ? 'text-gray-600' : 'text-gray-400'}`}>
                        Barbeiro: <span className={isCancelled ? 'text-gray-500' : 'text-gray-200'}>{app.barber_name}</span> | Cliente: <span className={isCancelled ? 'text-gray-500' : 'text-gray-200'}>{app.client_name}</span>
                      </p>
                      <span className={`text-xs font-mono font-bold mt-1 block ${isCancelled ? 'text-gray-600' : 'text-[#F0D882]'}`}>
                        R$ {app.price}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 self-end lg:self-center">
                    {!isCompleted && !isCancelled && (
                      <button
                        onClick={() => handleStatusChange(app.id, 'completed')}
                        className="text-xs px-2.5 py-1 rounded font-mono border bg-gray-800 border-gray-700 text-gray-400 hover:text-white hover:bg-blue-600/20 hover:border-blue-500 hover:text-blue-400 transition-colors"
                      >
                        Concluir
                      </button>
                    )}
                    
                    {!isCancelled && (
                      <button
                        onClick={() => handleStatusChange(app.id, 'cancelled')}
                        className="text-xs px-2.5 py-1 rounded font-mono border bg-gray-800 border-gray-700 text-gray-400 hover:text-white hover:bg-red-600/20 hover:border-red-500 hover:text-red-400 transition-colors"
                      >
                        Cancelar
                      </button>
                    )}
                    
                    <button
                      onClick={() => handleDelete(app.id)}
                      className="text-xs px-2.5 py-1 rounded font-mono border bg-red-900/50 text-red-300 border-red-800 hover:bg-red-800/80 transition-colors"
                    >
                      Excluir
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function ServicesTab() {
  const [services, setServices] = useState<DatabaseService[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editForm, setEditForm] = useState<Partial<DatabaseService>>({});
  const [isCreating, setIsCreating] = useState(false);

  const loadServices = async () => {
    setLoading(true);
    const data = await fetchAllServicesAdmin();
    setServices(data);
    setLoading(false);
  };

  useEffect(() => {
    loadServices();
  }, []);

  const handleSave = async (id: string) => {
    const ok = await updateService(id, editForm);
    if (ok) {
      setServices(prev => prev.map(s => s.id === id ? { ...s, ...editForm } as DatabaseService : s));
      setEditingId(null);
    } else {
      alert('Erro ao atualizar serviço');
    }
  };

  const handleDelete = async (id: string) => {
    if (confirm('Tem certeza que deseja excluir este serviço?')) {
      const ok = await deleteService(id);
      if (ok) {
        setServices(prev => prev.filter(s => s.id !== id));
      } else {
        alert('Erro ao excluir serviço');
      }
    }
  };

  const handleCreate = async () => {
    if (!editForm.name || !editForm.price || !editForm.duration_minutes) {
      alert('Preencha nome, preço e duração.');
      return;
    }
    const newService: Omit<DatabaseService, 'id'> = {
      name: editForm.name || '',
      price: Number(editForm.price),
      duration_minutes: Number(editForm.duration_minutes),
      description: editForm.description || '',
      active: editForm.active !== undefined ? editForm.active : true,
    };
    const ok = await createService(newService);
    if (ok) {
      loadServices();
      setIsCreating(false);
      setEditForm({});
    } else {
      alert('Erro ao criar serviço');
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-6">
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-bold font-mono text-[#C9A84C]">Gestão de Serviços</h2>
        <button
          onClick={() => {
            setIsCreating(true);
            setEditingId(null);
            setEditForm({ active: true, duration_minutes: 30, price: 0 });
          }}
          className="bg-[#C9A84C] hover:bg-[#F0D882] text-black font-bold font-mono px-4 py-2 rounded text-sm transition-colors"
        >
          + Novo Serviço
        </button>
      </div>

      {isCreating && (
        <div className="bg-[#151515] p-5 border border-[#C9A84C] rounded-lg flex flex-col gap-4">
          <h3 className="font-mono text-[#C9A84C] font-bold">Criar Novo Serviço</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
            <label className="flex flex-col gap-1">
              <span className="text-gray-400 text-xs">Nome do Serviço</span>
              <input placeholder="Nome do Serviço" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-gray-400 text-xs">Preço (R$)</span>
              <input placeholder="Preço" type="number" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.price || ''} onChange={e => setEditForm({...editForm, price: Number(e.target.value)})} />
            </label>
            <label className="flex flex-col gap-1">
              <span className="text-gray-400 text-xs">Duração (min)</span>
              <input placeholder="Duração (min)" type="number" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.duration_minutes || ''} onChange={e => setEditForm({...editForm, duration_minutes: Number(e.target.value)})} />
            </label>
            <div className="flex flex-col gap-1 justify-end pb-2">
              <label className="flex items-center gap-2 text-gray-300 cursor-pointer w-fit">
                <input type="checkbox" checked={editForm.active} onChange={e => setEditForm({...editForm, active: e.target.checked})} className="w-4 h-4 cursor-pointer" />
                <span>Serviço Ativo no Catálogo</span>
              </label>
            </div>
            <label className="flex flex-col gap-1 md:col-span-2">
              <span className="text-gray-400 text-xs">Descrição do Serviço</span>
              <textarea placeholder="Descrição" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} />
            </label>
          </div>
          <div className="flex gap-2 justify-end mt-2">
            <button onClick={() => setIsCreating(false)} className="px-4 py-2 bg-gray-800 text-white rounded font-mono text-sm hover:bg-gray-700">Cancelar</button>
            <button onClick={handleCreate} className="px-4 py-2 bg-[#C9A84C] text-black font-bold rounded font-mono text-sm hover:bg-[#F0D882]">Salvar</button>
          </div>
        </div>
      )}

      {loading ? (
        <p className="text-gray-400 font-mono">Carregando serviços...</p>
      ) : (
        <div className="grid gap-4">
          {services.map(service => {
            const isEditing = editingId === service.id;
            return (
              <div key={service.id} className="bg-[#151515] p-5 border border-gray-800 rounded-lg flex flex-col gap-3">
                {isEditing ? (
                  <div className="flex flex-col gap-4 font-mono text-sm">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-sm">
                      <label className="flex flex-col gap-1">
                        <span className="text-gray-400 text-xs">Nome do Serviço</span>
                        <input className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.name || ''} onChange={e => setEditForm({...editForm, name: e.target.value})} />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-gray-400 text-xs">Preço (R$)</span>
                        <input type="number" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.price || ''} onChange={e => setEditForm({...editForm, price: Number(e.target.value)})} />
                      </label>
                      <label className="flex flex-col gap-1">
                        <span className="text-gray-400 text-xs">Duração (min)</span>
                        <input type="number" className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.duration_minutes || ''} onChange={e => setEditForm({...editForm, duration_minutes: Number(e.target.value)})} />
                      </label>
                      <div className="flex flex-col gap-1 justify-end pb-2">
                        <label className="flex items-center gap-2 text-gray-300 cursor-pointer w-fit">
                          <input type="checkbox" checked={editForm.active} onChange={e => setEditForm({...editForm, active: e.target.checked})} className="w-4 h-4 cursor-pointer" />
                          <span>Serviço Ativo no Catálogo</span>
                        </label>
                      </div>
                      <label className="flex flex-col gap-1 md:col-span-2">
                        <span className="text-gray-400 text-xs">Descrição do Serviço</span>
                        <textarea className="bg-[#0D0D0D] border border-gray-700 p-2 text-white rounded" value={editForm.description || ''} onChange={e => setEditForm({...editForm, description: e.target.value})} />
                      </label>
                    </div>
                    <div className="flex gap-2 justify-end">
                      <button onClick={() => setEditingId(null)} className="px-3 py-1.5 bg-gray-800 text-white rounded text-xs hover:bg-gray-700">Cancelar</button>
                      <button onClick={() => handleSave(service.id)} className="px-3 py-1.5 bg-[#C9A84C] text-black font-bold rounded text-xs hover:bg-[#F0D882]">Salvar</button>
                    </div>
                  </div>
                ) : (
                  <div className="flex justify-between items-start">
                    <div>
                      <div className="flex items-center gap-3">
                        <h3 className="font-bold text-white font-mono">{service.name}</h3>
                        {!service.active && <span className="bg-red-900/50 text-red-300 text-[10px] px-2 py-0.5 rounded font-mono">Inativo</span>}
                      </div>
                      <p className="text-gray-400 text-xs mt-1 font-mono">{service.description || 'Sem descrição'}</p>
                      <div className="flex gap-4 mt-2 font-mono text-xs text-[#F0D882]">
                        <span>R$ {service.price}</span>
                        <span>⏱️ {service.duration_minutes} min</span>
                      </div>
                    </div>
                    <div className="flex gap-2">
                      <button 
                        onClick={() => {
                          setEditingId(service.id);
                          setEditForm(service);
                          setIsCreating(false);
                        }}
                        className="text-xs bg-gray-800 px-3 py-1.5 rounded font-mono hover:bg-gray-700"
                      >
                        Editar
                      </button>
                      <button 
                        onClick={() => handleDelete(service.id)}
                        className="text-xs bg-red-900/50 text-red-300 border border-red-800 px-3 py-1.5 rounded font-mono hover:bg-red-800/80"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const DAYS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'];

function SchedulesTab() {
  const [hours, setHours] = useState<DatabaseBusinessHours[]>([]);
  const [specialDays, setSpecialDays] = useState<DatabaseSpecialDay[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [newSpecial, setNewSpecial] = useState<Partial<DatabaseSpecialDay>>({
    date: '', is_closed: true, reason: '', open_time: '', close_time: ''
  });

  const loadData = async () => {
    setLoading(true);
    const [h, s] = await Promise.all([fetchBusinessHours(), fetchSpecialDays()]);
    // Preencher caso não tenha (fallback)
    const fullHours = Array.from({ length: 7 }, (_, i) => {
      const existing = h.find(x => x.day_of_week === i);
      return existing || { day_of_week: i, is_open: i !== 0, open_time: '09:00', close_time: '18:00', slot_interval_minutes: 30 };
    });
    setHours(fullHours);
    setSpecialDays(s);
    setLoading(false);
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleUpdateHour = (day: number, field: keyof DatabaseBusinessHours, value: any) => {
    setHours(prev => prev.map(h => h.day_of_week === day ? { ...h, [field]: value } : h));
  };

  const handleSaveHour = async (dayHour: DatabaseBusinessHours) => {
    const ok = await updateBusinessHours(dayHour.day_of_week, dayHour);
    if (ok) alert('Salvo com sucesso!');
    else alert('Erro ao salvar');
  };

  const handleAddSpecialDay = async () => {
    if (!newSpecial.date) return alert('Data é obrigatória');
    const ok = await upsertSpecialDay(newSpecial as DatabaseSpecialDay);
    if (ok) {
      setNewSpecial({ date: '', is_closed: true, reason: '', open_time: '', close_time: '' });
      loadData();
    } else {
      alert('Erro ao salvar dia especial');
    }
  };

  const handleDeleteSpecialDay = async (id: string) => {
    const ok = await deleteSpecialDay(id);
    if (ok) loadData();
    else alert('Erro ao excluir');
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col gap-10">
      <div>
        <h2 className="text-xl font-bold font-mono text-[#C9A84C] mb-6">Horários Padrão</h2>
        {loading ? <p className="text-gray-400 font-mono">Carregando...</p> : (
          <div className="grid gap-3">
            {hours.map(h => (
              <div key={h.day_of_week} className="bg-[#151515] p-4 border border-gray-800 rounded-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-sm">
                <div className="flex items-center gap-4 w-32">
                  <span className="font-bold text-gray-200">{DAYS[h.day_of_week]}</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <input type="checkbox" checked={h.is_open} onChange={e => handleUpdateHour(h.day_of_week, 'is_open', e.target.checked)} className="w-4 h-4" />
                  <span className={h.is_open ? 'text-green-400' : 'text-red-400'}>{h.is_open ? 'Aberto' : 'Fechado'}</span>
                </div>

                {h.is_open && (
                  <div className="flex items-center gap-2">
                    <input type="time" value={h.open_time} onChange={e => handleUpdateHour(h.day_of_week, 'open_time', e.target.value)} className="bg-[#0D0D0D] border border-gray-700 p-1.5 rounded text-white" />
                    <span className="text-gray-500">até</span>
                    <input type="time" value={h.close_time} onChange={e => handleUpdateHour(h.day_of_week, 'close_time', e.target.value)} className="bg-[#0D0D0D] border border-gray-700 p-1.5 rounded text-white" />
                  </div>
                )}
                
                <button onClick={() => handleSaveHour(h)} className="px-3 py-1.5 bg-gray-800 hover:bg-[#C9A84C] hover:text-black rounded transition-colors text-xs">Salvar</button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div>
        <h2 className="text-xl font-bold font-mono text-[#C9A84C] mb-6">Dias Especiais (Feriados / Exceções)</h2>
        
        <div className="bg-[#151515] p-5 border border-gray-800 rounded-lg mb-6 flex flex-col gap-4 font-mono text-sm">
          <h3 className="font-bold text-white">Adicionar Exceção</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="date" value={newSpecial.date} onChange={e => setNewSpecial({...newSpecial, date: e.target.value})} className="bg-[#0D0D0D] border border-gray-700 p-2 rounded text-white w-full" />
            <input placeholder="Motivo (ex: Feriado)" value={newSpecial.reason} onChange={e => setNewSpecial({...newSpecial, reason: e.target.value})} className="bg-[#0D0D0D] border border-gray-700 p-2 rounded text-white w-full" />
            
            <div className="flex items-center gap-2 sm:col-span-2">
              <input type="checkbox" checked={newSpecial.is_closed} onChange={e => setNewSpecial({...newSpecial, is_closed: e.target.checked})} className="w-4 h-4" />
              <span>Fechado o dia todo</span>
            </div>

            {!newSpecial.is_closed && (
              <>
                <input type="time" placeholder="Abertura" value={newSpecial.open_time || ''} onChange={e => setNewSpecial({...newSpecial, open_time: e.target.value})} className="bg-[#0D0D0D] border border-gray-700 p-2 rounded text-white" />
                <input type="time" placeholder="Fechamento" value={newSpecial.close_time || ''} onChange={e => setNewSpecial({...newSpecial, close_time: e.target.value})} className="bg-[#0D0D0D] border border-gray-700 p-2 rounded text-white" />
              </>
            )}
          </div>
          <div className="flex justify-end">
            <button onClick={handleAddSpecialDay} className="px-4 py-2 bg-[#C9A84C] hover:bg-[#F0D882] text-black font-bold rounded">Adicionar</button>
          </div>
        </div>

        {specialDays.length > 0 && (
          <div className="grid gap-3">
            {specialDays.map(sd => (
              <div key={sd.id} className="bg-[#151515] p-4 border border-gray-800 rounded flex justify-between items-center font-mono text-sm">
                <div>
                  <div className="font-bold text-[#F0D882]">{sd.date.split('-').reverse().join('/')} - {sd.reason || 'Sem motivo'}</div>
                  <div className="text-gray-400 mt-1">
                    {sd.is_closed ? 'Fechado' : `Aberto: ${sd.open_time} às ${sd.close_time}`}
                  </div>
                </div>
                <button onClick={() => sd.id && handleDeleteSpecialDay(sd.id)} className="bg-red-900/50 text-red-300 px-3 py-1.5 rounded hover:bg-red-800/80">Excluir</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
