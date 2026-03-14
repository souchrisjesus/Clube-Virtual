/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Screen, Member, Event as ClubEvent } from './types';
import { MEMBERS, EVENTS } from './constants';

// --- Components ---

const MaterialIcon = ({ name, className = "" }: { name: string, className?: string }) => (
  <span className={`material-symbols-outlined ${className}`}>{name}</span>
);

const NeoButton = ({ 
  children, 
  onClick, 
  className = "", 
  variant = "white" 
}: { 
  children: React.ReactNode, 
  onClick?: () => void, 
  className?: string, 
  variant?: "primary" | "white" | "pink" | "green" | "blue" | "black"
}) => {
  const variants = {
    primary: "bg-primary text-black",
    white: "bg-white dark:bg-slate-100 text-black",
    pink: "bg-accent-pink text-black",
    green: "bg-accent-green text-black",
    blue: "bg-accent-blue text-black",
    black: "bg-black text-white"
  };

  return (
    <button 
      onClick={onClick}
      className={`neobrutal-border neobrutal-shadow neo-button p-2.5 flex items-center justify-center font-black uppercase tracking-tight ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  );
};

const Header = ({ title, onMenuClick, onProfileClick }: { title: string, onMenuClick: () => void, onProfileClick: () => void }) => (
  <header className="bg-primary border-b-4 border-black px-4 py-4 flex items-center justify-between lg:justify-end">
    <button onClick={onMenuClick} className="neobrutal-border bg-white p-2 neobrutal-shadow neo-button w-10 h-10 flex items-center justify-center shrink-0 lg:hidden">
      <MaterialIcon name="menu" className="text-black font-bold text-2xl" />
    </button>
    
    <h1 className="text-xl md:text-2xl font-black tracking-tighter text-black uppercase text-center flex-1 px-4 leading-none lg:text-left lg:flex-none lg:mr-auto">
      {title}
    </h1>
    
    <button onClick={onProfileClick} className="neobrutal-border bg-accent-pink p-2 neobrutal-shadow neo-button w-10 h-10 flex items-center justify-center shrink-0">
      <MaterialIcon name="person" className="text-black font-bold text-2xl" />
    </button>
  </header>
);

// --- Screens ---

const Sidebar = ({ 
  onNavigate, 
  currentScreen 
}: { 
  onNavigate: (screen: Screen) => void, 
  currentScreen: Screen 
}) => {
  const currentUser = MEMBERS[0];
  const [isSecretariaSubOpen, setIsSecretariaSubOpen] = useState(false);

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: 'home' },
    { id: 'secretaria', label: 'Secretaria', icon: 'assignment' },
    { id: 'pontuacao', label: 'Pontuação', icon: 'emoji_events' },
    { id: 'agenda', label: 'Agenda', icon: 'calendar_month' },
    { id: 'ajustes', label: 'Ajustes', icon: 'settings' },
  ];

  const subLinks = [
    { id: 'relatorios', label: 'Relatórios', icon: 'description' },
    { id: 'documentos', label: 'Documentos', icon: 'folder' },
    { id: 'transferencias', label: 'Transferências', icon: 'swap_horiz' },
  ];

  return (
    <aside className="hidden lg:flex flex-col w-72 bg-background-light dark:bg-background-dark border-r-4 border-black p-6 h-screen sticky top-0 shrink-0">
      <div className="neobrutal-border bg-primary p-3 neobrutal-shadow mb-8">
        <h1 className="text-2xl font-black uppercase tracking-tighter text-black">CLUBE VIRTUAL</h1>
      </div>

      <div className="flex items-center gap-3 mb-8">
        <div className="size-14 neobrutal-border bg-accent-blue neobrutal-shadow overflow-hidden">
          <img 
            src={currentUser.avatar} 
            alt="User avatar" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        <div>
          <p className="text-[10px] font-black uppercase text-black/50 dark:text-white/50 leading-none mb-1">Bem-vindo,</p>
          <p className="text-base font-black uppercase text-black dark:text-white leading-none">{currentUser.name.split(' ')[0]}</p>
        </div>
      </div>

      <nav className="flex flex-col gap-4">
        {menuItems.map((item) => (
          <div key={item.id} className="flex flex-col gap-2">
            <div className="flex gap-2">
              <button 
                onClick={() => onNavigate(item.id as Screen)}
                className={`group relative flex h-14 flex-1 items-center gap-4 neobrutal-border p-3 transition-all ${
                  currentScreen === item.id 
                  ? 'bg-primary active-item' 
                  : 'bg-white dark:bg-slate-100 neobrutal-shadow hover:bg-accent-green hover:translate-x-[-2px] hover:translate-y-[-2px]'
                }`}
              >
                <MaterialIcon name={item.icon} className="text-black font-bold text-2xl" />
                <span className="text-lg font-black uppercase text-black">{item.label}</span>
                {currentScreen === item.id && (
                  <MaterialIcon name="arrow_forward" className="ml-auto text-black font-bold text-xl" />
                )}
              </button>

              {item.id === 'secretaria' && (
                <button 
                  onClick={() => setIsSecretariaSubOpen(!isSecretariaSubOpen)}
                  className={`w-14 h-14 flex items-center justify-center neobrutal-border neobrutal-shadow transition-all ${
                    isSecretariaSubOpen ? 'bg-accent-pink active-item' : 'bg-white dark:bg-slate-100 hover:bg-accent-pink'
                  }`}
                >
                  <MaterialIcon name={isSecretariaSubOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} className="text-black font-bold text-2xl" />
                </button>
              )}
            </div>

            {item.id === 'secretaria' && (
              <AnimatePresence>
                {isSecretariaSubOpen && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden flex flex-col gap-2 ml-6 border-l-4 border-black pl-4"
                  >
                    {subLinks.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => onNavigate(sub.id as Screen)}
                        className={`flex items-center gap-3 p-2 neobrutal-border text-sm font-black uppercase transition-all ${
                          currentScreen === sub.id 
                          ? 'bg-accent-blue active-item' 
                          : 'bg-white dark:bg-slate-100 neobrutal-shadow hover:bg-accent-blue'
                        }`}
                      >
                        <MaterialIcon name={sub.icon} className="text-black text-xl" />
                        {sub.label}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        ))}
      </nav>

      <div className="mt-auto">
        <button className="w-full flex h-12 items-center justify-center gap-3 neobrutal-border bg-black text-white p-2.5 neobrutal-shadow hover:bg-red-600 transition-colors uppercase font-black">
          <MaterialIcon name="logout" className="" />
          Sair do App
        </button>
      </div>
    </aside>
  );
};

const MenuScreen = ({ 
  onNavigate, 
  onClose,
  currentScreen
}: { 
  onNavigate: (screen: Screen) => void, 
  onClose: () => void,
  currentScreen: Screen
}) => {
  const currentUser = MEMBERS[0];
  const [isSecretariaSubOpen, setIsSecretariaSubOpen] = useState(false);

  const menuItems = [
    { id: 'inicio', label: 'Início', icon: 'home', color: 'primary' },
    { id: 'secretaria', label: 'Secretaria', icon: 'assignment', color: 'white' },
    { id: 'pontuacao', label: 'Pontuação', icon: 'emoji_events', color: 'white' },
    { id: 'agenda', label: 'Agenda', icon: 'calendar_month', color: 'white' },
    { id: 'ajustes', label: 'Ajustes', icon: 'settings', color: 'white' },
  ];

  const subLinks = [
    { id: 'relatorios', label: 'Relatórios', icon: 'description' },
    { id: 'documentos', label: 'Documentos', icon: 'folder' },
    { id: 'transferencias', label: 'Transferências', icon: 'swap_horiz' },
  ];

  const handleNavigate = (screen: Screen) => {
    onNavigate(screen);
    onClose();
  };

  return (
    <>
      {/* Backdrop for better UX and to hide underlying screen glitches */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[90] bg-black/40 backdrop-blur-sm lg:hidden"
      />
      
      <motion.div 
        initial={{ x: '-100%' }}
        animate={{ x: 0 }}
        exit={{ x: '-100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed top-0 bottom-0 left-0 w-full z-[100] bg-background-light dark:bg-background-dark p-5 flex flex-col lg:hidden"
      >
        {/* The "Bleed" Extension: A hidden div that extends to the left to cover spring overshoot */}
        <div className="absolute top-0 bottom-0 left-[-100px] w-[100px] bg-background-light dark:bg-background-dark" />
        
        {/* External Right Border: Visible during animation, hidden off-screen when open (x:0, w-full) */}
        <div className="absolute top-0 bottom-0 right-[-4px] w-[4px] bg-black" />

        <header className="flex items-center justify-between mb-6">
          <div className="neobrutal-border bg-primary p-2.5 neobrutal-shadow">
            <h1 className="text-xl font-black uppercase tracking-tighter text-black">CLUBE VIRTUAL</h1>
          </div>
          <button onClick={onClose} className="neobrutal-border bg-white dark:bg-slate-200 p-2 neobrutal-shadow neo-button">
            <MaterialIcon name="close" className="text-black font-bold text-2xl" />
          </button>
        </header>

      <div className="flex flex-col gap-5 flex-1 overflow-y-auto">
        <div className="flex items-center gap-3 mb-2">
          <div className="size-14 neobrutal-border bg-accent-blue neobrutal-shadow overflow-hidden">
            <img 
              src={currentUser.avatar} 
              alt="User avatar" 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div>
            <h2 className="text-xl font-bold uppercase tracking-tight dark:text-white">{currentUser.name}</h2>
            <p className="text-sm font-medium uppercase opacity-70 dark:text-primary">{currentUser.role}</p>
          </div>
        </div>

        <nav className="flex flex-col gap-3">
          {menuItems.map((item) => (
            <div key={item.id} className="flex flex-col gap-2">
              <div className="flex gap-2">
                <button 
                  onClick={() => handleNavigate(item.id as Screen)}
                  className={`group relative flex h-14 flex-1 items-center gap-4 neobrutal-border p-2.5 transition-all ${
                    currentScreen === item.id 
                    ? 'bg-primary active-item' 
                    : 'bg-white dark:bg-slate-100 neobrutal-shadow hover:bg-accent-green hover:translate-x-[-2px] hover:translate-y-[-2px]'
                  }`}
                >
                  <MaterialIcon name={item.icon} className="text-black font-bold text-xl" />
                  <span className="text-lg font-black uppercase text-black">{item.label}</span>
                  {currentScreen === item.id && (
                    <MaterialIcon name="arrow_forward" className="ml-auto text-black font-bold text-xl" />
                  )}
                </button>

                {item.id === 'secretaria' && (
                  <button 
                    onClick={() => setIsSecretariaSubOpen(!isSecretariaSubOpen)}
                    className={`w-14 h-14 flex items-center justify-center neobrutal-border neobrutal-shadow transition-all ${
                      isSecretariaSubOpen ? 'bg-accent-pink active-item' : 'bg-white dark:bg-slate-100'
                    }`}
                  >
                    <MaterialIcon name={isSecretariaSubOpen ? 'keyboard_arrow_up' : 'keyboard_arrow_down'} className="text-black font-bold text-2xl" />
                  </button>
                )}
              </div>

              {item.id === 'secretaria' && (
                <AnimatePresence>
                  {isSecretariaSubOpen && (
                    <motion.div 
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden flex flex-col gap-2 ml-6 border-l-4 border-black pl-4"
                    >
                      {subLinks.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => handleNavigate(sub.id as Screen)}
                          className={`flex items-center gap-3 p-2.5 neobrutal-border text-sm font-black uppercase transition-all ${
                            currentScreen === sub.id 
                            ? 'bg-accent-blue active-item' 
                            : 'bg-white dark:bg-slate-100 neobrutal-shadow'
                          }`}
                        >
                          <MaterialIcon name={sub.icon} className="text-black text-xl" />
                          {sub.label}
                        </button>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              )}
            </div>
          ))}
        </nav>

        <div className="mt-auto pb-4">
          <button className="w-full flex h-12 items-center justify-center gap-3 neobrutal-border bg-black text-white p-2.5 neobrutal-shadow hover:bg-red-600 transition-colors uppercase font-black">
            <MaterialIcon name="logout" className="" />
            Sair do App
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 right-10 -z-10 opacity-20 rotate-12 pointer-events-none">
        <MaterialIcon name="star" className="text-[150px] dark:text-primary select-none" />
      </div>
    </motion.div>
    </>
  );
};

const InicioScreen = ({ 
  onNavigate, 
  onEventClick 
}: { 
  onNavigate: (screen: Screen) => void,
  onEventClick: (eventId: string) => void
}) => {
  const ranking = MEMBERS.slice(2, 5).sort((a, b) => (b.points || 0) - (a.points || 0));

  return (
    <div className="p-5 space-y-8 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <section className="lg:col-span-2">
          <div className="bg-accent-green neobrutal-border p-6 neobrutal-shadow flex relative overflow-hidden h-full">
            <div className="relative z-10 flex flex-col justify-center">
              <p className="text-black font-bold uppercase text-sm mb-2">Total de Membros</p>
              <h2 className="text-black text-6xl font-bold tracking-tighter">148</h2>
              <div className="mt-2 flex items-center gap-2">
                <MaterialIcon name="trending_up" className="text-black text-sm font-bold" />
                <span className="text-black font-bold text-xs uppercase">+12 este mês</span>
              </div>
            </div>
            <MaterialIcon name="groups" className="absolute -right-6 -bottom-6 text-black/10 text-[180px]" />
          </div>
        </section>

        <section className="grid grid-cols-1 gap-4">
          <button onClick={() => onNavigate('secretaria')} className="bg-primary neobrutal-border p-5 neobrutal-shadow neo-button flex items-center gap-4 w-full">
            <MaterialIcon name="person_add" className="text-black text-3xl font-bold" />
            <span className="text-black font-black text-base uppercase text-left leading-none">Adicionar Membro</span>
          </button>
          <button onClick={() => onNavigate('agenda')} className="bg-accent-pink neobrutal-border p-5 neobrutal-shadow neo-button flex items-center gap-4 w-full">
            <MaterialIcon name="event_available" className="text-black text-3xl font-bold" />
            <span className="text-black font-black text-base uppercase text-left leading-none">Adicionar Evento</span>
          </button>
        </section>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="bg-black text-white px-3 py-1.5 font-bold uppercase text-lg italic">Ranking de Excelência</h2>
            <MaterialIcon name="military_tech" className="text-primary text-2xl" />
          </div>
          <div className="space-y-3">
            {ranking.map((member, idx) => (
              <div key={member.id} className="bg-white dark:bg-slate-800 neobrutal-border p-4 flex items-center gap-4 neobrutal-shadow">
                <div className={`neobrutal-border h-12 w-12 flex items-center justify-center text-black font-bold text-xl italic ${idx === 0 ? 'bg-primary' : 'bg-slate-200'}`}>
                  {String(idx + 1).padStart(2, '0')}
                </div>
                <div className="flex-1">
                  <p className="font-bold text-slate-900 dark:text-white uppercase text-sm">{member.name}</p>
                  <p className="text-xs font-medium opacity-70">Unidade {member.unit}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-xl leading-none">{member.points?.toLocaleString()}</p>
                  <p className="text-[10px] uppercase font-bold opacity-50">pontos</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section>
          <div className="flex items-center justify-between mb-4">
            <h2 className="bg-black text-white px-3 py-1.5 font-bold uppercase text-lg italic">Próximos Eventos</h2>
            <MaterialIcon name="calendar_month" className="text-accent-pink text-2xl" />
          </div>
          <div className="space-y-4">
            {EVENTS.map((event) => (
              <div 
                key={event.id} 
                onClick={() => onEventClick(event.id)}
                className="bg-white dark:bg-slate-800 neobrutal-border p-0 neobrutal-shadow relative overflow-hidden cursor-pointer group hover:translate-x-[-2px] hover:translate-y-[-2px] transition-transform"
              >
                <div className={`neobrutal-border border-t-0 border-x-0 border-b-2 p-2 ${event.type === 'especial' ? 'bg-accent-pink' : event.type === 'regular' ? 'bg-primary' : 'bg-accent-green'}`}>
                  <p className="text-black font-bold text-xs uppercase italic">{event.date} • {event.time}</p>
                </div>
                <div className="p-4 flex items-start justify-between">
                  <div>
                    <h3 className="font-bold text-lg leading-tight uppercase group-hover:text-primary transition-colors">{event.title}</h3>
                    <p className="text-sm opacity-70">{event.location}</p>
                  </div>
                  <MaterialIcon name="chevron_right" className="text-black dark:text-white text-2xl group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
};

const FilterModal = ({ 
  isOpen, 
  onClose, 
  filters, 
  setFilters 
}: { 
  isOpen: boolean, 
  onClose: () => void, 
  filters: any, 
  setFilters: (f: any) => void 
}) => {
  const roles = ['SECRETÁRIO', 'DIRETOR', 'DESBRAVADOR', 'INSTRUTOR', 'CONSELHEIRO'];
  const units = ['Águia', 'Panda', 'Falcão', 'Leão', 'Tigre'];
  const months = [
    { value: '01', label: 'Janeiro' },
    { value: '02', label: 'Fevereiro' },
    { value: '03', label: 'Março' },
    { value: '04', label: 'Abril' },
    { value: '05', label: 'Maio' },
    { value: '06', label: 'Junho' },
    { value: '07', label: 'Julho' },
    { value: '08', label: 'Agosto' },
    { value: '09', label: 'Setembro' },
    { value: '10', label: 'Outubro' },
    { value: '11', label: 'Novembro' },
    { value: '12', label: 'Dezembro' },
  ];

  const handleToggleRole = (role: string) => {
    const currentRoles = [...(filters.roles || [])];
    if (currentRoles.includes(role)) {
      setFilters({ ...filters, roles: currentRoles.filter(r => r !== role) });
    } else {
      setFilters({ ...filters, roles: [...currentRoles, role] });
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-md"
          />
          
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-lg bg-background-light dark:bg-background-dark neobrutal-border neobrutal-shadow-lg p-6 overflow-y-auto max-h-[90vh]"
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-black uppercase italic dark:text-white">Filtros Avançados</h2>
              <button onClick={onClose} className="neobrutal-border bg-white dark:bg-slate-200 p-1 neobrutal-shadow neo-button">
                <MaterialIcon name="close" className="text-black font-bold text-xl" />
              </button>
            </div>

            <div className="space-y-6">
              {/* Idade */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Idade</label>
                <div className="flex gap-2">
                  <input 
                    type="number" 
                    placeholder="Mín"
                    value={filters.minAge || ''}
                    onChange={(e) => setFilters({ ...filters, minAge: e.target.value })}
                    className="w-full neobrutal-border p-2 bg-white dark:bg-slate-800 font-bold"
                  />
                  <input 
                    type="number" 
                    placeholder="Máx"
                    value={filters.maxAge || ''}
                    onChange={(e) => setFilters({ ...filters, maxAge: e.target.value })}
                    className="w-full neobrutal-border p-2 bg-white dark:bg-slate-800 font-bold"
                  />
                </div>
              </div>

              {/* Funções */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Funções</label>
                <div className="flex flex-wrap gap-2">
                  {roles.map(role => (
                    <button 
                      key={role}
                      onClick={() => handleToggleRole(role)}
                      className={`px-3 py-1.5 text-xs font-bold neobrutal-border transition-all ${filters.roles?.includes(role) ? 'bg-primary active-item' : 'bg-white dark:bg-slate-800 neobrutal-shadow'}`}
                    >
                      {role}
                    </button>
                  ))}
                </div>
              </div>

              {/* Unidade */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Unidade</label>
                <select 
                  value={filters.unit || ''}
                  onChange={(e) => setFilters({ ...filters, unit: e.target.value })}
                  className="w-full neobrutal-border p-2 bg-white dark:bg-slate-800 font-bold appearance-none"
                >
                  <option value="">Todas as Unidades</option>
                  {units.map(u => <option key={u} value={u}>{u}</option>)}
                </select>
              </div>

              {/* Aniversário */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Mês de Aniversário</label>
                <div className="grid grid-cols-3 gap-2">
                  {months.map(m => (
                    <button 
                      key={m.value}
                      onClick={() => setFilters({ ...filters, birthMonth: filters.birthMonth === m.value ? '' : m.value })}
                      className={`px-2 py-1.5 text-[10px] font-bold neobrutal-border transition-all ${filters.birthMonth === m.value ? 'bg-accent-pink active-item' : 'bg-white dark:bg-slate-800 neobrutal-shadow'}`}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pontuação */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Pontuação</label>
                <div className="flex items-center gap-2">
                  <input 
                    type="number" 
                    placeholder="De"
                    value={filters.minPoints || ''}
                    onChange={(e) => setFilters({ ...filters, minPoints: e.target.value })}
                    className="w-full neobrutal-border p-2 bg-white dark:bg-slate-800 font-bold"
                  />
                  <span className="font-black">→</span>
                  <input 
                    type="number" 
                    placeholder="Até"
                    value={filters.maxPoints || ''}
                    onChange={(e) => setFilters({ ...filters, maxPoints: e.target.value })}
                    className="w-full neobrutal-border p-2 bg-white dark:bg-slate-800 font-bold"
                  />
                </div>
              </div>

              {/* Especialidade */}
              <div>
                <label className="block text-xs font-black uppercase mb-2 opacity-60">Especialidade</label>
                <div className="relative">
                  <input 
                    type="text" 
                    placeholder="Ex: Cães, Astronomia..."
                    value={filters.specialty || ''}
                    onChange={(e) => setFilters({ ...filters, specialty: e.target.value })}
                    className="w-full neobrutal-border p-2 pl-10 bg-white dark:bg-slate-800 font-bold"
                  />
                  <MaterialIcon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 text-black dark:text-white opacity-50" />
                </div>
              </div>
            </div>

            <div className="mt-8 flex gap-3">
              <button 
                onClick={() => setFilters({})}
                className="flex-1 neobrutal-border bg-slate-200 dark:bg-slate-700 p-3 font-black uppercase text-sm neobrutal-shadow neo-button"
              >
                Limpar
              </button>
              <button 
                onClick={onClose}
                className="flex-[2] neobrutal-border bg-primary p-3 font-black uppercase text-sm neobrutal-shadow neo-button"
              >
                Aplicar Filtros
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

const SecretariaScreen = () => {
  const [filter, setFilter] = useState<'todos' | 'desbravadores'>('todos');
  const [searchTerm, setSearchTerm] = useState('');
  const [isFilterModalOpen, setIsFilterModalOpen] = useState(false);
  const [advancedFilters, setAdvancedFilters] = useState<any>({});

  const filteredMembers = MEMBERS.filter(member => {
    // Basic Filter (Todos/Desbravadores)
    if (filter === 'desbravadores' && member.role !== 'DESBRAVADOR') return false;

    // Search Term
    if (searchTerm && !member.name.toLowerCase().includes(searchTerm.toLowerCase())) return false;

    // Advanced Filters
    if (advancedFilters.minAge && (member.age || 0) < parseInt(advancedFilters.minAge)) return false;
    if (advancedFilters.maxAge && (member.age || 0) > parseInt(advancedFilters.maxAge)) return false;
    
    if (advancedFilters.roles?.length > 0 && !advancedFilters.roles.includes(member.role)) return false;
    
    if (advancedFilters.unit && member.unit !== advancedFilters.unit) return false;
    
    if (advancedFilters.birthMonth && member.birthday) {
      const month = member.birthday.split('-')[0];
      if (month !== advancedFilters.birthMonth) return false;
    }

    if (advancedFilters.minPoints && (member.points || 0) < parseInt(advancedFilters.minPoints)) return false;
    if (advancedFilters.maxPoints && (member.points || 0) > parseInt(advancedFilters.maxPoints)) return false;

    if (advancedFilters.specialty) {
      const hasSpecialty = member.specialties?.some(s => 
        s.toLowerCase().includes(advancedFilters.specialty.toLowerCase())
      );
      if (!hasSpecialty) return false;
    }

    return true;
  }).sort((a, b) => {
    // Priority: DIRETOR > SECRETÁRIO > Others (Alphabetical)
    const getPriority = (role: string) => {
      if (role === 'DIRETOR') return 0;
      if (role === 'SECRETÁRIO') return 1;
      return 2;
    };

    const priorityA = getPriority(a.role);
    const priorityB = getPriority(b.role);

    if (priorityA !== priorityB) {
      return priorityA - priorityB;
    }

    return a.name.localeCompare(b.name);
  });

  const activeFiltersCount = Object.values(advancedFilters).filter(v => 
    Array.isArray(v) ? v.length > 0 : !!v
  ).length;

  return (
    <div className="p-5 space-y-6 max-w-6xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        <div className="lg:col-span-2 space-y-4">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <input 
                className="w-full h-12 neobrutal-border bg-white dark:bg-slate-800 px-12 text-base font-bold placeholder:text-slate-500 focus:ring-0 focus:outline-none neobrutal-shadow text-black dark:text-white" 
                placeholder="Pesquisar membro..." 
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <MaterialIcon name="search" className="absolute left-4 top-1/2 -translate-y-1/2 text-black dark:text-white text-2xl" />
            </div>
            <button 
              onClick={() => setIsFilterModalOpen(true)}
              className={`neobrutal-border h-12 w-12 flex items-center justify-center neobrutal-shadow neo-button shrink-0 relative ${activeFiltersCount > 0 ? 'bg-accent-blue' : 'bg-accent-pink'}`}
            >
              <MaterialIcon name="tune" className="text-black text-2xl" />
              {activeFiltersCount > 0 && (
                <div className="absolute -top-2 -right-2 bg-black text-white text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {activeFiltersCount}
                </div>
              )}
            </button>
          </div>

          <NeoButton variant="primary" className="w-full gap-3 py-3">
            <MaterialIcon name="person_add" className="text-black font-bold text-2xl" />
            <span className="text-lg">ADICIONAR NOVO MEMBRO</span>
          </NeoButton>
        </div>

        <div className="bg-accent-blue neobrutal-border p-5 neobrutal-shadow hidden lg:block">
          <h3 className="font-black uppercase text-sm mb-2">Resumo da Secretaria</h3>
          <div className="space-y-2">
            <div className="flex justify-between items-center bg-white/30 p-2 neobrutal-border">
              <span className="text-xs font-bold uppercase">Ativos</span>
              <span className="text-xl font-black">132</span>
            </div>
            <div className="flex justify-between items-center bg-white/30 p-2 neobrutal-border">
              <span className="text-xs font-bold uppercase">Pendentes</span>
              <span className="text-xl font-black">16</span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-black uppercase tracking-widest text-primary">Membros ({filteredMembers.length})</h2>
          <div className="flex gap-2">
            <button 
              onClick={() => setFilter('todos')}
              className={`text-xs font-bold uppercase px-2 py-1 neobrutal-border transition-all ${filter === 'todos' ? 'bg-slate-200 dark:bg-slate-700 translate-x-[2px] translate-y-[2px]' : 'bg-white dark:bg-slate-800 neobrutal-shadow'}`}
            >
              Todos
            </button>
            <button 
              onClick={() => setFilter('desbravadores')}
              className={`text-xs font-bold uppercase px-2 py-1 neobrutal-border transition-all ${filter === 'desbravadores' ? 'bg-slate-200 dark:bg-slate-700 translate-x-[2px] translate-y-[2px]' : 'bg-white dark:bg-slate-800 neobrutal-shadow'}`}
            >
              Desbravadores
            </button>
          </div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredMembers.map((member) => (
            <div key={member.id} className="bg-white dark:bg-slate-800 neobrutal-border p-4 flex items-center gap-4 neobrutal-shadow hover:translate-x-[-2px] hover:translate-y-[-2px] transition-all cursor-pointer">
              <div className="size-14 neobrutal-border bg-accent-blue shrink-0 flex items-center justify-center overflow-hidden">
                <img 
                  src={member.avatar} 
                  alt={member.name} 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-black text-base leading-tight mb-1.5 text-black dark:text-white uppercase break-words">{member.name}</h3>
                <div className="flex flex-wrap gap-1">
                  <span className={`neobrutal-border px-2 py-0.5 text-[10px] font-black text-black ${member.role === 'SECRETÁRIO' ? 'bg-primary' : member.role === 'DIRETOR' ? 'bg-accent-pink' : 'bg-slate-200'}`}>
                    {member.role}
                  </span>
                  {member.unit && (
                    <span className="neobrutal-border px-2 py-0.5 text-[10px] font-black text-black bg-accent-blue">
                      {member.unit}
                    </span>
                  )}
                </div>
              </div>
              <button className="text-black dark:text-white shrink-0">
                <MaterialIcon name="more_vert" className="text-2xl" />
              </button>
            </div>
          ))}
          {filteredMembers.length === 0 && (
            <div className="col-span-full py-20 text-center">
              <MaterialIcon name="search_off" className="text-6xl opacity-20 mb-4" />
              <p className="font-black uppercase opacity-50">Nenhum membro encontrado com estes filtros.</p>
              <button 
                onClick={() => { setAdvancedFilters({}); setSearchTerm(''); setFilter('todos'); }}
                className="mt-4 text-primary font-bold underline uppercase text-xs"
              >
                Limpar todos os filtros
              </button>
            </div>
          )}
        </div>
      </div>

      <FilterModal 
        isOpen={isFilterModalOpen} 
        onClose={() => setIsFilterModalOpen(false)}
        filters={advancedFilters}
        setFilters={setAdvancedFilters}
      />
    </div>
  );
};

const PontuacaoScreen = () => {
  return (
    <div className="p-5 space-y-6 max-w-6xl mx-auto h-full flex flex-col">
      <h1 className="text-2xl font-black uppercase dark:text-white italic">Ações de Pontuação</h1>
      <div className="flex-1 grid grid-cols-1 md:grid-cols-2 gap-6 min-h-0">
        <div className="bg-accent-green neobrutal-border neobrutal-shadow flex flex-col overflow-hidden h-full">
          <div 
            className="flex-1 min-h-[200px] w-full neobrutal-border border-t-0 border-l-0 border-r-0 bg-cover bg-center" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAUp1ZftmlN6KfHOpTLR6p5yRVxTssRbidv_sbRTAE4odT2T-leYrSLxyt_AhAta189hRwNzz5Nn8_YlzrNUfyyr_pe6xp3N2xe7M2QM3wSiBxMjmmLi2V4dvGHHUiw5nRRd02zBAogRQ1tqKt_1tIW8onk3N4fUhPmd4_QqvDT23XN5Pti3-6hjxJ_cOlmrpj2UJ7gKLuA5-1FwZPq0eoHzFfCUnKqA5D2CoyPdwMzKuzbB7NB_xO9EiWqYNrq6_cHv1qrd706z3o')` }}
          />
          <div className="p-5 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-black text-2xl font-black uppercase mb-1 leading-none">Pontuação de Excelência</h3>
              <p className="text-black font-bold text-base leading-tight">Ranking geral e registro de pontos para membros e unidades.</p>
            </div>
            <NeoButton variant="primary" className="w-full py-3 text-lg">
              Ver Ranking Completo
            </NeoButton>
          </div>
        </div>

        <div className="bg-accent-blue neobrutal-border neobrutal-shadow flex flex-col overflow-hidden h-full">
          <div 
            className="flex-1 min-h-[200px] w-full neobrutal-border border-t-0 border-l-0 border-r-0 bg-cover bg-center" 
            style={{ backgroundImage: `url('https://lh3.googleusercontent.com/aida-public/AB6AXuAMIW70OySbqXsw06UnRdGuy9vhnpGSKxmBQ1jnvYYoemAvV5oIlD0IjL7GDWPTunSVQeYbxnzzOscMp3o0oQU3PDf7CqHqmrv5U11L99A0eCSQNPrUN26wrbmTVEXYIGgkxtYBIWxVvNkdGpnXPwTI7qYN7ct_6LdfalGJkmlWFTRdiZcVlk82aDYI-Dg2CBV9bz6H2WzwNvYxvFsnIIrIvNV48DIqAhv2sGJpIZSj9J8Fdi-AH9V12vFDCYSh9lfzyT9xKcxmtCY')` }}
          />
          <div className="p-5 flex flex-col justify-between gap-4">
            <div>
              <h3 className="text-black text-2xl font-black uppercase mb-1 leading-none">Pontuação por Atividade</h3>
              <p className="text-black font-bold text-base leading-tight">Crie atividades personalizadas e registre resultados em tempo real.</p>
            </div>
            <NeoButton variant="primary" className="w-full py-3 text-lg">
              Gerenciar Atividades
            </NeoButton>
          </div>
        </div>
      </div>
    </div>
  );
};

const AgendaScreen = ({ onEventClick }: { onEventClick: (id: string) => void }) => {
  return (
    <div className="flex flex-col h-full max-w-7xl mx-auto">
      <div className="px-5 pt-6 grid grid-cols-1 lg:grid-cols-4 gap-4 items-center">
        <div className="lg:col-span-3">
          <h1 className="text-2xl font-black uppercase dark:text-white italic">Calendário de Atividades</h1>
        </div>
        <NeoButton variant="primary" className="w-full gap-3 py-3 text-lg">
          <MaterialIcon name="calendar_add_on" className="text-black font-black text-2xl" />
          NOVO EVENTO
        </NeoButton>
      </div>

      <nav className="bg-background-dark py-5 overflow-x-auto mt-6">
        <div className="flex px-5 gap-4 min-w-max justify-center">
          {['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho'].map((month, idx) => (
            <button 
              key={month}
              className={`px-6 py-2.5 neobrutal-border neobrutal-shadow font-black uppercase tracking-wider text-sm transition-all ${idx === 2 ? 'bg-primary text-black' : 'bg-background-dark text-primary border-primary hover:bg-primary/10'}`}
            >
              {month}
            </button>
          ))}
        </div>
      </nav>

      <div className="px-5 pb-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6 overflow-y-auto">
        {EVENTS.map((event) => (
          <div 
            key={event.id} 
            onClick={() => onEventClick(event.id)}
            className={`${event.type === 'especial' ? 'bg-accent-blue' : event.type === 'regular' ? 'bg-accent-green' : 'bg-accent-pink'} neobrutal-border p-5 neobrutal-shadow flex flex-col gap-4 hover:translate-x-[-4px] hover:translate-y-[-4px] transition-all cursor-pointer group`}
          >
            <div className="flex justify-between items-start">
              <div>
                <p className="text-black font-black text-xs uppercase tracking-widest bg-white/40 w-fit px-2 mb-1.5">{event.date} • {event.time}</p>
                <h3 className="text-black text-2xl font-black leading-none uppercase group-hover:underline">{event.title}</h3>
              </div>
              <div className="flex items-start gap-2">
                <button 
                  onClick={(e) => { e.stopPropagation(); console.log('More clicked'); }}
                  className="hover:bg-black/10 p-1.5"
                >
                  <MaterialIcon name="more_vert" className="text-black text-2xl" />
                </button>
                <MaterialIcon 
                  name={event.type === 'especial' ? 'star' : event.type === 'regular' ? 'groups' : 'admin_panel_settings'} 
                  className="text-black text-3xl" 
                />
              </div>
            </div>
            {event.image && (
              <div className="w-full h-40 bg-black/20 neobrutal-border relative overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-80" 
                  style={{ backgroundImage: `url('${event.image}')` }}
                />
                <div className="absolute bottom-2 left-2 bg-black text-white text-[10px] font-black px-2 py-1 uppercase tracking-tighter">LOCAL: {event.location}</div>
              </div>
            )}
            <div className="flex items-center justify-between mt-auto">
              <span className="bg-white/40 neobrutal-border border-opacity-20 px-2 py-1 text-[10px] font-black text-black uppercase">{event.type === 'especial' ? 'Atividade Especial' : event.type === 'regular' ? 'Reunião Regular' : 'Reunião de Diretoria'}</span>
              <MaterialIcon name="arrow_forward" className="text-black text-xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const AjustesScreen = () => {
  const settings = [
    { label: 'Perfil', sub: 'Editar informações pessoais', icon: 'account_circle' },
    { label: 'Notificações', sub: 'Gerenciar alertas e avisos', icon: 'notifications' },
    { label: 'Segurança', sub: 'Senha e privacidade', icon: 'security' },
    { label: 'Aparência', sub: 'Tema e cores do app', icon: 'palette' },
    { label: 'Sobre', sub: 'Versão e informações legais', icon: 'info' },
  ];

  return (
    <div className="p-5 space-y-6 max-w-6xl mx-auto pb-8">
      <h1 className="text-2xl font-black uppercase dark:text-white italic mb-4">Configurações</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {settings.map((item) => (
          <div key={item.label} className="group cursor-pointer bg-primary dark:bg-slate-800 p-5 neobrutal-border neobrutal-shadow transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px]">
            <div className="flex items-center gap-4">
              <div className="size-12 bg-white dark:bg-primary neobrutal-border flex items-center justify-center shrink-0">
                <MaterialIcon name={item.icon} className="text-black text-3xl" />
              </div>
              <div className="flex-1">
                <h3 className="text-black dark:text-white font-black text-lg uppercase leading-none mb-1">{item.label}</h3>
                <p className="text-black/70 dark:text-slate-300 text-sm font-medium">{item.sub}</p>
              </div>
              <MaterialIcon name="chevron_right" className="text-black dark:text-white text-2xl" />
            </div>
          </div>
        ))}
        
        <div className="group cursor-pointer bg-red-500 p-5 neobrutal-border neobrutal-shadow transition-transform active:translate-x-1 active:translate-y-1 active:shadow-none hover:translate-x-[-2px] hover:translate-y-[-2px]">
          <div className="flex items-center gap-4">
            <div className="size-12 bg-white neobrutal-border flex items-center justify-center shrink-0">
              <MaterialIcon name="logout" className="text-red-600 text-3xl font-bold" />
            </div>
            <div className="flex-1">
              <h3 className="text-white font-black text-lg uppercase leading-none mb-1">Sair</h3>
              <p className="text-white/80 text-sm font-medium">Encerrar sessão atual</p>
            </div>
          </div>
        </div>
      </div>

      <footer className="pt-12 text-center opacity-50">
        <p className="text-xs uppercase font-black tracking-widest">CLUBE VIRTUAL V.2.4.0</p>
      </footer>
    </div>
  );
};

const DetalhesEventoScreen = ({ eventId, onBack }: { eventId: string, onBack: () => void }) => {
  const event = EVENTS.find(e => e.id === eventId);
  
  if (!event) return <div className="p-10 text-center font-black">Evento não encontrado</div>;

  return (
    <div className="p-5 max-w-4xl mx-auto space-y-8">
      <button 
        onClick={onBack}
        className="flex items-center gap-2 bg-white dark:bg-slate-800 neobrutal-border p-2 neobrutal-shadow neo-button uppercase font-black text-sm"
      >
        <MaterialIcon name="arrow_back" className="text-xl" />
        Voltar
      </button>

      <div className="neobrutal-border bg-white dark:bg-slate-800 neobrutal-shadow overflow-hidden">
        {event.image ? (
          <div className="h-64 md:h-96 w-full neobrutal-border border-t-0 border-x-0 border-b-4">
            <img 
              src={event.image} 
              alt={event.title} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
        ) : (
          <div className={`h-48 flex items-center justify-center neobrutal-border border-t-0 border-x-0 border-b-4 ${event.type === 'especial' ? 'bg-accent-pink' : event.type === 'regular' ? 'bg-primary' : 'bg-accent-green'}`}>
            <MaterialIcon name="calendar_month" className="text-[100px] text-black/20" />
          </div>
        )}

        <div className="p-6 md:p-10 space-y-6">
          <div className="space-y-2">
            <div className={`inline-block px-3 py-1 neobrutal-border font-black text-xs uppercase italic ${event.type === 'especial' ? 'bg-accent-pink' : event.type === 'regular' ? 'bg-primary' : 'bg-accent-green'}`}>
              {event.type}
            </div>
            <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">{event.title}</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-100 dark:bg-slate-700 neobrutal-border p-4 flex items-center gap-4">
              <div className="size-12 bg-primary neobrutal-border flex items-center justify-center shrink-0">
                <MaterialIcon name="event" className="text-black text-2xl font-bold" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase opacity-50">Data</p>
                <p className="text-lg font-black uppercase">{event.date}</p>
              </div>
            </div>

            <div className="bg-slate-100 dark:bg-slate-700 neobrutal-border p-4 flex items-center gap-4">
              <div className="size-12 bg-accent-pink neobrutal-border flex items-center justify-center shrink-0">
                <MaterialIcon name="schedule" className="text-black text-2xl font-bold" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase opacity-50">Horário</p>
                <p className="text-lg font-black uppercase">{event.time}</p>
              </div>
            </div>

            <div className="md:col-span-2 bg-slate-100 dark:bg-slate-700 neobrutal-border p-4 flex items-center gap-4">
              <div className="size-12 bg-accent-blue neobrutal-border flex items-center justify-center shrink-0">
                <MaterialIcon name="location_on" className="text-black text-2xl font-bold" />
              </div>
              <div>
                <p className="text-[10px] font-black uppercase opacity-50">Localização</p>
                <p className="text-lg font-black uppercase">{event.location}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t-2 border-black/10 dark:border-white/10">
            <h3 className="text-xl font-black uppercase mb-4">Informações Adicionais</h3>
            <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed">
              Prepare-se para este evento! Lembre-se de trazer seu uniforme completo e estar no local com 15 minutos de antecedência. 
              Este evento conta pontos para o ranking de excelência da sua unidade.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

const RelatoriosScreen = () => (
  <div className="p-5 max-w-6xl mx-auto space-y-6">
    <h1 className="text-3xl font-black uppercase italic text-black dark:text-white">Relatórios do Clube</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {['Relatório Mensal', 'Relatório de Atividades', 'Relatório Financeiro'].map(title => (
        <div key={title} className="neobrutal-border p-6 bg-white dark:bg-slate-800 neobrutal-shadow flex flex-col gap-4">
          <MaterialIcon name="description" className="text-5xl text-accent-pink" />
          <h3 className="text-xl font-black uppercase text-black dark:text-white">{title}</h3>
          <p className="text-sm font-bold opacity-60 text-black dark:text-white">Gere e visualize os dados consolidados do mês atual.</p>
          <NeoButton variant="primary" className="mt-auto">Gerar PDF</NeoButton>
        </div>
      ))}
    </div>
  </div>
);

const DocumentosScreen = () => (
  <div className="p-5 max-w-6xl mx-auto space-y-6">
    <h1 className="text-3xl font-black uppercase italic text-black dark:text-white">Documentos e Arquivos</h1>
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {['Fichas Médicas', 'Autorizações', 'Seguro Anual'].map(title => (
        <div key={title} className="neobrutal-border p-6 bg-white dark:bg-slate-800 neobrutal-shadow flex flex-col gap-4">
          <MaterialIcon name="folder" className="text-5xl text-accent-blue" />
          <h3 className="text-xl font-black uppercase text-black dark:text-white">{title}</h3>
          <p className="text-sm font-bold opacity-60 text-black dark:text-white">Acesse os documentos digitalizados dos membros.</p>
          <NeoButton variant="blue" className="mt-auto">Abrir Pasta</NeoButton>
        </div>
      ))}
    </div>
  </div>
);

const TransferenciasScreen = () => (
  <div className="p-5 max-w-6xl mx-auto space-y-6">
    <h1 className="text-3xl font-black uppercase italic text-black dark:text-white">Transferências</h1>
    <div className="neobrutal-border p-8 bg-accent-pink/10 dark:bg-accent-pink/5 flex flex-col items-center text-center gap-6">
      <MaterialIcon name="swap_horiz" className="text-8xl text-accent-pink" />
      <h2 className="text-2xl font-black uppercase text-black dark:text-white">Gerenciar Transferências</h2>
      <p className="max-w-md font-bold text-black dark:text-white">Inicie o processo de transferência de membros para outros clubes ou receba novos membros.</p>
      <div className="flex gap-4 w-full max-w-md">
        <NeoButton variant="pink" className="flex-1">Enviar</NeoButton>
        <NeoButton variant="white" className="flex-1">Receber</NeoButton>
      </div>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('inicio');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedEventId, setSelectedEventId] = useState<string | null>(null);

  const screenTitles: Record<Screen, string> = {
    inicio: 'CLUBE VIRTUAL',
    secretaria: 'SECRETARIA',
    pontuacao: 'PONTUAÇÃO',
    agenda: 'AGENDA',
    ajustes: 'AJUSTES',
    'detalhes-evento': 'DETALHES DO EVENTO',
    relatorios: 'RELATÓRIOS',
    documentos: 'DOCUMENTOS',
    transferencias: 'TRANSFERÊNCIAS',
    menu: ''
  };

  const handleEventClick = (id: string) => {
    setSelectedEventId(id);
    setCurrentScreen('detalhes-evento');
  };

  const renderScreen = () => {
    switch (currentScreen) {
      case 'inicio': return <InicioScreen onNavigate={setCurrentScreen} onEventClick={handleEventClick} />;
      case 'secretaria': return <SecretariaScreen />;
      case 'pontuacao': return <PontuacaoScreen />;
      case 'agenda': return <AgendaScreen onEventClick={handleEventClick} />;
      case 'ajustes': return <AjustesScreen />;
      case 'relatorios': return <RelatoriosScreen />;
      case 'documentos': return <DocumentosScreen />;
      case 'transferencias': return <TransferenciasScreen />;
      case 'detalhes-evento': return <DetalhesEventoScreen eventId={selectedEventId || ''} onBack={() => setCurrentScreen('inicio')} />;
      default: return <InicioScreen onNavigate={setCurrentScreen} onEventClick={handleEventClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 flex">
      <Sidebar 
        currentScreen={currentScreen} 
        onNavigate={setCurrentScreen} 
      />
      
      <div className="flex-1 flex flex-col min-w-0">
        <Header 
          title={screenTitles[currentScreen]} 
          onMenuClick={() => setIsMenuOpen(true)} 
          onProfileClick={() => console.log('Profile clicked')}
        />
        
        <main className="flex-1 overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentScreen}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {renderScreen()}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <MenuScreen 
            onNavigate={setCurrentScreen} 
            onClose={() => setIsMenuOpen(false)} 
            currentScreen={currentScreen}
          />
        )}
      </AnimatePresence>

      {/* Decorative background element */}
      <div className="fixed bottom-10 right-10 -z-10 opacity-10 rotate-12 pointer-events-none">
        <MaterialIcon name="star" className="text-[200px] text-primary" />
      </div>
    </div>
  );
}
