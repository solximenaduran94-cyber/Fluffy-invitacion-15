/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import {
  Heart,
  Music,
  Volume2,
  VolumeX,
  MapPin,
  Calendar,
  Clock,
  Gift,
  Mail,
  MessageCircle,
  Camera,
  CheckCircle,
  Sparkles,
  Send,
  QrCode,
  Instagram,
  Facebook,
  Utensils,
  User,
  Star,
  Cloud,
  ExternalLink,
  Music2,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';
import mariaBecerraAudio from './assets/maria_becerra.webm';
import photo1 from './assets/photo1.jpg';
import photo2 from './assets/photo2.jpg';
import photo3 from './assets/photo3.jpg';
import photo4 from './assets/photo4.jpg';
import photo5 from './assets/photo5.jpg';

interface Wish {
  id: string;
  name: string;
  message: string;
  date: string;
}

interface SongSuggestion {
  id: string;
  song: string;
  artist: string;
  suggestedBy: string;
  votes: number;
}

interface ClickSparkle {
  id: number;
  x: number;
  y: number;
  color: string;
  size: string;
}

export default function App() {
  const [isPlayingMusic, setIsPlayingMusic] = useState(false);
  const [copiedAlias, setCopiedAlias] = useState(false);
  const [clickSparkles, setClickSparkles] = useState<ClickSparkle[]>([]);
  
  // RSVP Form state
  const [guestName, setGuestName] = useState('');
  const [attendance, setAttendance] = useState<'yes' | 'no'>('yes');
  const [guestsCount, setGuestsCount] = useState('1');
  const [menuChoice, setMenuChoice] = useState('Menú Principal (Lomo al Malbec)');
  const [dietaryNotes, setDietaryNotes] = useState('');
  const [guestMessage, setGuestMessage] = useState('');

  // Wishes state
  const [wishes, setWishes] = useState<Wish[]>([
    { id: '1', name: 'Tía Sofía & Familia', message: '¡Mía hermosa! Que este nuevo año de vida esté lleno de sueños cumplidos. ¡Te amamos!', date: 'Hace 2 horas' },
    { id: '2', name: 'Valentina & Cami', message: '¡No vemos la hora de festejar tus 15 juntos! SOS la mejor amiga del mundo.', date: 'Ayer' },
    { id: '3', name: 'Abuela Marta', message: 'Mi dulce princesa, que la vida te sonría siempre. Disfrutá tu gran noche.', date: 'Hace 3 días' }
  ]);
  const [newWishName, setNewWishName] = useState('');
  const [newWishMessage, setNewWishMessage] = useState('');

  // Song suggestions state
  const [songs, setSongs] = useState<SongSuggestion[]>([
    { id: '1', song: 'Corazón Vacio', artist: 'María Becerra', suggestedBy: 'Martina', votes: 18 },
    { id: '2', song: 'As It Was', artist: 'Harry Styles', suggestedBy: 'Lucas', votes: 11 },
    { id: '3', song: 'Ojalá', artist: 'María Becerra', suggestedBy: 'Bauti', votes: 15 }
  ]);
  const [newSongTitle, setNewSongTitle] = useState('');
  const [newSongArtist, setNewSongArtist] = useState('');
  const [newSongUser, setNewSongUser] = useState('');

  // Countdown timer
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });

  // Lightbox
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  // Carousel index state
  const [currentSlide, setCurrentSlide] = useState(0);

  const galleryImages = [
    { url: photo1, caption: 'Sesión Fotográfica 1' },
    { url: photo2, caption: 'Sesión Fotográfica 2' },
    { url: photo3, caption: 'Sesión Fotográfica 3' },
    { url: photo4, caption: 'Sesión Fotográfica 4' },
    { url: photo5, caption: 'Sesión Fotográfica 5' }
  ];

  // Auto carousel effect
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % galleryImages.length);
    }, 3500);
    return () => clearInterval(timer);
  }, [galleryImages.length]);

  // Audio element reference for María Becerra track
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    audioRef.current = new Audio(mariaBecerraAudio);
    audioRef.current.loop = true;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  useEffect(() => {
    const targetDate = new Date('2026-10-18T21:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Handle click sparkle effect anywhere on screen (delicate silver & pale pink)
  const handleScreenClick = (e: React.MouseEvent) => {
    for (let i = 0; i < 3; i++) {
      const offsetX = (Math.random() - 0.5) * 40;
      const offsetY = (Math.random() - 0.5) * 40;
      const newSparkle: ClickSparkle = {
        id: Date.now() + Math.random() + i,
        x: e.clientX + offsetX,
        y: e.clientY + offsetY,
        color: i % 2 === 0 ? '#dcdcdc' : '#ffc0cb',
        size: `${4 + Math.random() * 5}px`
      };
      setClickSparkles((prev) => [...prev, newSparkle]);

      setTimeout(() => {
        setClickSparkles((prev) => prev.filter((s) => s.id !== newSparkle.id));
      }, 600);
    }
  };

  const toggleMusic = () => {
    if (!audioRef.current) return;
    if (!isPlayingMusic) {
      audioRef.current.play().then(() => {
        setIsPlayingMusic(true);
      }).catch((err) => {
        console.error("Audio playback prevented:", err);
      });
    } else {
      audioRef.current.pause();
      setIsPlayingMusic(false);
    }
  };

  const handleCopyAlias = () => {
    navigator.clipboard.writeText('MIA.ISABELLA.15');
    setCopiedAlias(true);
    setTimeout(() => setCopiedAlias(false), 3000);
  };

  const handleRSVPSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      alert('Por favor ingresá tu nombre y apellido.');
      return;
    }

    const attendanceText = attendance === 'yes' ? '¡Sí voy! 🎉' : 'No podré asistir 😢';
    const whatsappMessage = encodeURIComponent(
      `¡Hola Liorah! 👋 Te escribo para confirmar mi asistencia a los 15 de Mía Isabella.\n\n` +
      `👤 *Nombre:* ${guestName}\n` +
      `✅ *Asistencia:* ${attendanceText}\n` +
      `👥 *Cantidad de personas:* ${guestsCount}\n` +
      `🍽️ *Menú:* ${menuChoice}\n` +
      (dietaryNotes ? `🥗 *Detalle/Alergia:* ${dietaryNotes}\n` : '') +
      (guestMessage ? `💬 *Mensaje para Mía:* ${guestMessage}\n` : '')
    );

    window.open(`https://wa.me/5491178974625?text=${whatsappMessage}`, '_blank');
  };

  const handleAddWish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWishName.trim() || !newWishMessage.trim()) return;

    const newWish: Wish = {
      id: Date.now().toString(),
      name: newWishName,
      message: newWishMessage,
      date: 'Hace un momento'
    };

    setWishes([newWish, ...wishes]);
    setNewWishName('');
    setNewWishMessage('');
  };

  const handleAddSong = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSongTitle.trim() || !newSongArtist.trim() || !newSongUser.trim()) return;

    const newSong: SongSuggestion = {
      id: Date.now().toString(),
      song: newSongTitle,
      artist: newSongArtist,
      suggestedBy: newSongUser,
      votes: 1
    };

    setSongs([...songs, newSong]);
    setNewSongTitle('');
    setNewSongArtist('');
    setNewSongUser('');
  };

  const handleVoteSong = (id: string) => {
    setSongs(songs.map(s => s.id === id ? { ...s, votes: s.votes + 1 } : s));
  };

  // Pre-generate delicate falling sparkles (silver & pale pink tiny dots)
  const fallingSparkles = Array.from({ length: 35 }).map((_, i) => ({
    id: i,
    left: `${(i * 2.8) % 100}%`,
    duration: `${4 + (i % 5)}s`,
    delay: `${(i * 0.3) % 4}s`,
    size: `${3 + (i % 4)}px`,
    color: i % 2 === 0 ? '#e0e0e0' : '#ffb6c1'
  }));

  return (
    <div 
      onClick={handleScreenClick}
      className="min-h-screen bg-fluffy-gradient text-[#4a3b4c] relative selection:bg-pink-200 overflow-x-hidden"
    >
      {/* FALLING DELICATE SPARKLES RAIN */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        {fallingSparkles.map((sparkle) => (
          <div
            key={sparkle.id}
            className="sparkle-falling select-none"
            style={{
              left: sparkle.left,
              animationDuration: sparkle.duration,
              animationDelay: sparkle.delay,
              width: sparkle.size,
              height: sparkle.size,
              backgroundColor: sparkle.color
            }}
          />
        ))}
      </div>

      {/* CLICK / TOUCH INTERACTIVE DELICATE SPARKLES */}
      {clickSparkles.map((s) => (
        <div
          key={s.id}
          className="sparkle-click-effect select-none"
          style={{
            left: s.x - 4,
            top: s.y - 4,
            width: s.size,
            height: s.size,
            backgroundColor: s.color
          }}
        />
      ))}

      {/* FLOATING MUSIC TOGGLE BUTTON */}
      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={(e) => { e.stopPropagation(); toggleMusic(); }}
          className="bg-white/70 hover:bg-white/90 backdrop-blur-md text-pink-700 px-4 py-2.5 rounded-full shadow-lg border border-pink-200 flex items-center gap-2 transition-all transform hover:scale-105 cursor-pointer"
        >
          {isPlayingMusic ? <Volume2 className="w-5 h-5 animate-pulse text-pink-600" /> : <VolumeX className="w-5 h-5 text-gray-500" />}
          <span className="text-xs font-bold tracking-wide">
            {isPlayingMusic ? "María Becerra ♫" : "Reproducir Música"}
          </span>
        </button>
      </div>

      {/* MAIN CONTAINER: FULL INVITATION STACKED VERTICALLY */}
      <div className="max-w-3xl mx-auto px-4 py-12 sm:py-16 relative z-10 space-y-16">

        {/* 1. HERO SECTION */}
        <section className="glass-card p-8 sm:p-14 rounded-3xl text-center relative overflow-hidden shadow-2xl">
          <div className="w-32 h-32 sm:w-40 sm:h-40 mx-auto rounded-full bg-white/60 border-4 border-white/80 shadow-xl overflow-hidden relative mb-6 group animate-float">
            <img 
              src={photo1} 
              alt="Mía Isabella" 
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </div>

          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="text-xs uppercase tracking-widest text-pink-700 font-bold">Mis 15 Años</span>
          </div>

          <h1 className="font-romantic text-6xl sm:text-8xl font-bold text-pink-800 mb-3 drop-shadow-sm">
            Mía Isabella
          </h1>

          <p className="font-serif-delicate italic text-xl sm:text-2xl text-gray-800 mb-8 max-w-xl mx-auto">
            "Un momento mágico donde mis sueños más dulces se hacen realidad."
          </p>

          {/* COUNTDOWN TIMER */}
          <div className="grid grid-cols-4 gap-3 sm:gap-4 max-w-lg mx-auto">
            <div className="bg-white/30 rounded-2xl p-3 sm:p-4 shadow-sm border border-white/60">
              <span className="block text-2xl sm:text-4xl font-bold text-pink-800 font-serif-delicate">{timeLeft.days}</span>
              <span className="text-[10px] sm:text-xs text-pink-700 uppercase tracking-wider font-bold">Días</span>
            </div>
            <div className="bg-white/30 rounded-2xl p-3 sm:p-4 shadow-sm border border-white/60">
              <span className="block text-2xl sm:text-4xl font-bold text-pink-800 font-serif-delicate">{timeLeft.hours}</span>
              <span className="text-[10px] sm:text-xs text-pink-700 uppercase tracking-wider font-bold">Horas</span>
            </div>
            <div className="bg-white/30 rounded-2xl p-3 sm:p-4 shadow-sm border border-white/60">
              <span className="block text-2xl sm:text-4xl font-bold text-pink-800 font-serif-delicate">{timeLeft.minutes}</span>
              <span className="text-[10px] sm:text-xs text-pink-700 uppercase tracking-wider font-bold">Minutos</span>
            </div>
            <div className="bg-white/30 rounded-2xl p-3 sm:p-4 shadow-sm border border-white/60">
              <span className="block text-2xl sm:text-4xl font-bold text-pink-800 font-serif-delicate">{timeLeft.seconds}</span>
              <span className="text-[10px] sm:text-xs text-pink-700 uppercase tracking-wider font-bold">Segundos</span>
            </div>
          </div>
        </section>

        {/* 2. SPECIAL QUOTE */}
        <section className="glass-card p-8 sm:p-12 rounded-3xl text-center relative shadow-xl">
          <p className="font-serif-delicate italic text-xl sm:text-2xl text-gray-900 leading-relaxed mb-4 max-w-2xl mx-auto">
            "Hay momentos en la vida que son inolvidables, y compartirlos con quienes más amo los hace eternos. ¡Gracias por ser parte de este cuento de hadas!"
          </p>
          <p className="font-romantic text-2xl text-pink-800">— Mía Isabella</p>
        </section>

        {/* 3. EVENT DETAILS & MINI MAP */}
        <section className="grid md:grid-cols-2 gap-6">
          <div className="glass-card p-8 rounded-3xl shadow-xl flex flex-col items-center text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-white/40 text-pink-700 flex items-center justify-center mb-6 shadow-sm border border-white/60">
              <Calendar className="w-8 h-8" />
            </div>
            <h3 className="font-serif-delicate text-2xl font-bold text-pink-900 mb-2">La Fiesta</h3>
            <p className="text-gray-800 font-medium mb-1">Sábado 18 de Octubre, 2026</p>
            <p className="text-gray-700 text-sm mb-6">Recepción: 21:00 hs puntual</p>
            
            <div className="w-full bg-white/30 p-4 rounded-2xl border border-white/60 mb-6">
              <div className="flex items-center justify-center gap-2 text-pink-900 font-semibold mb-1">
                <MapPin className="w-5 h-5 text-pink-700" />
                <span>Salón Grand Dream</span>
              </div>
              <p className="text-gray-800 text-sm">Av. del Libertador 4500, CABA</p>
            </div>

            {/* MINI MAP EMBED PREVIEW */}
            <div className="w-full h-36 rounded-2xl overflow-hidden mb-4 border border-white/60 shadow-inner">
              <iframe
                title="Ubicación Salón Grand Dream"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.2198902263435!2d-58.4111!3d-34.5805!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM0JzQ5LjgiUyA1OMKwMjQnMzkuNiJX!5e0!3m2!1ses!2sar!4v1620000000000!5m2!1ses!2sar"
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen={false}
                loading="lazy"
              ></iframe>
            </div>

            <a
              href="https://maps.google.com/?q=Av.+del+Libertador+4500,+Capital+Federal"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-pink-700 hover:bg-pink-800 text-white font-medium py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <MapPin className="w-4 h-4" /> Ver en Google Maps <ExternalLink className="w-4 h-4 ml-1" />
            </a>
          </div>

          <div className="glass-card p-8 rounded-3xl shadow-xl flex flex-col items-center text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-white/40 text-pink-700 flex items-center justify-center mb-6 shadow-sm border border-white/60">
              <Sparkles className="w-8 h-8" />
            </div>
            <h3 className="font-serif-delicate text-2xl font-bold text-pink-900 mb-2">Dress Code</h3>
            <p className="text-gray-900 font-medium mb-3">Elegante / Pastel Chic</p>
            <p className="text-gray-800 text-sm mb-6 leading-relaxed">
              Para acompañar nuestra gran noche, te invitamos a sumar un detalle en tonos rosa bebé, blanco o crema. ✨
            </p>

            <div className="w-full bg-white/30 p-4 rounded-2xl border border-white/60 mt-auto">
              <div className="flex items-center justify-center gap-2 text-pink-900 font-semibold mb-1">
                <Star className="w-5 h-5 text-pink-600" />
                <span>Tip Especial</span>
              </div>
              <p className="text-gray-800 text-xs">¡Preparate para una noche llena de sorpresas, dulces y mucha música!</p>
            </div>
          </div>
        </section>

        {/* 4. RSVP (ASISTENCIA) */}
        <section className="glass-card p-8 sm:p-12 rounded-3xl shadow-2xl relative overflow-hidden">
          <div className="text-center mb-8">
            <h2 className="font-serif-delicate text-3xl font-bold text-pink-900 mt-2">Confirmación de Asistencia</h2>
            <p className="text-gray-800 text-sm mt-1">
              Completá tus datos. Al enviar, tu confirmación llegará directo al WhatsApp de <span className="font-semibold text-pink-800">Liorah (+54 9 11 7897-4625)</span>.
            </p>
          </div>

          <form onSubmit={handleRSVPSubmit} className="space-y-6">
            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                Nombre y Apellido *
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-3.5 w-5 h-5 text-pink-600" />
                <input
                  type="text"
                  required
                  placeholder="Ej. Martina Gómez"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
                />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                  ¿Asistís al evento? *
                </label>
                <select
                  value={attendance}
                  onChange={(e) => setAttendance(e.target.value as 'yes' | 'no')}
                  className="w-full px-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
                >
                  <option value="yes">🎉 ¡Sí, ahí estaré!</option>
                  <option value="no">😢 No podré asistir</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                  Cantidad de Personas
                </label>
                <select
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(e.target.value)}
                  className="w-full px-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
                >
                  <option value="1">1 Persona</option>
                  <option value="2">2 Personas (Con acompañante)</option>
                  <option value="3">3 Personas</option>
                  <option value="4">4 Personas</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                Selección de Menú *
              </label>
              <div className="relative">
                <Utensils className="absolute left-3.5 top-3.5 w-5 h-5 text-pink-600" />
                <select
                  value={menuChoice}
                  onChange={(e) => setMenuChoice(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
                >
                  <option value="Menú Principal (Lomo al Malbec)">Menú Principal (Lomo al Malbec con papas rústicas)</option>
                  <option value="Menú Vegetariano">Menú Vegetariano (Risotto de hongos y trufa)</option>
                  <option value="Menú Sin TACC / Celíacos">Menú Sin TACC / Celíacos (Apto certificado)</option>
                  <option value="Menú Infantil">Menú Infantil (Milanesa con papas fritas)</option>
                </select>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                Alergias o Restricciones Alimentarias (Opcional)
              </label>
              <input
                type="text"
                placeholder="Ej. Celíaco, vegano, alergia al mani..."
                value={dietaryNotes}
                onChange={(e) => setDietaryNotes(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-gray-800 mb-2">
                Mensaje especial para Mía (Opcional)
              </label>
              <textarea
                rows={3}
                placeholder="Escribile unas palabras..."
                value={guestMessage}
                onChange={(e) => setGuestMessage(e.target.value)}
                className="w-full p-4 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-600 hover:to-teal-700 text-white font-semibold py-4 rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 transform hover:-translate-y-0.5 cursor-pointer"
            >
              <Send className="w-5 h-5" /> Enviar Confirmación por WhatsApp (+54 9 11 7897-4625)
            </button>
          </form>
        </section>

        {/* 5. REGALOS Y LLUVIA DE SOBRES */}
        <section className="space-y-6">
          <div className="glass-card p-8 sm:p-10 rounded-3xl shadow-xl text-center relative overflow-hidden">
            <div className="w-16 h-16 rounded-2xl bg-white/40 text-pink-700 flex items-center justify-center mx-auto mb-4 shadow-sm border border-white/60">
              <Mail className="w-8 h-8" />
            </div>
            <h3 className="font-serif-delicate text-2xl font-bold text-pink-900 mb-3">Lluvia de Sobres</h3>
            <p className="text-gray-800 text-sm mb-6 leading-relaxed">
              "Tu presencia es el mejor regalo para mis 15. Si deseás hacerme un obsequio adicional para ayudarme con mi viaje de sueños o proyectos, podés hacerlo mediante transferencia."
            </p>

            <div className="bg-white/30 p-6 rounded-2xl border border-white/60 shadow-sm max-w-md mx-auto space-y-3 text-left">
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-700 font-medium">Banco:</span>
                <span className="font-semibold text-gray-900">Banco Galicia</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-700 font-medium">Titular:</span>
                <span className="font-semibold text-gray-900">Mía Isabella Benítez</span>
              </div>
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-700 font-medium">CBU:</span>
                <span className="font-mono font-semibold text-pink-900 bg-white/40 px-2 py-1 rounded">0000003100012345678901</span>
              </div>
              <div className="flex justify-between items-center text-sm pt-2 border-t border-white/50">
                <span className="text-gray-700 font-medium">Alias:</span>
                <div className="flex items-center gap-2">
                  <span className="font-mono font-bold text-pink-900 bg-white/40 px-2.5 py-1 rounded">MIA.ISABELLA.15</span>
                  <button
                    onClick={handleCopyAlias}
                    className="bg-pink-700 hover:bg-pink-800 text-white p-2 rounded-lg transition-all shadow-sm flex items-center gap-1 text-xs"
                    title="Copiar Alias"
                  >
                    {copiedAlias ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  </button>
                </div>
              </div>
            </div>
            {copiedAlias && (
              <p className="text-emerald-800 text-xs font-semibold mt-3 animate-bounce">
                ¡Alias copiado al portapapeles con éxito! ✨
              </p>
            )}
          </div>

          <div className="glass-card p-8 rounded-3xl shadow-xl text-center relative">
            <div className="w-16 h-16 rounded-2xl bg-white/40 text-pink-700 flex items-center justify-center mx-auto mb-4 shadow-sm border border-white/60">
              <Gift className="w-8 h-8" />
            </div>
            <h3 className="font-serif-delicate text-2xl font-bold text-pink-900 mb-3">Lista de Regalos</h3>
            <p className="text-gray-800 text-sm mb-6">
              También podés consultar nuestras sugerencias en tiendas adheridas (Falabella, Zara, Perfumerías Rouge).
            </p>
            <button
              onClick={() => alert("¡Próximamente enlace directo al catálogo de regalos sugeridos!")}
              className="bg-pink-700 hover:bg-pink-800 text-white font-medium px-6 py-3 rounded-xl shadow-md transition-all inline-flex items-center gap-2"
            >
              <Gift className="w-4 h-4" /> Ver Catálogo de Sugerencias
            </button>
          </div>
        </section>

        {/* 6. MURO DE DESEOS */}
        <section className="glass-card p-8 rounded-3xl shadow-xl relative">
          <div className="text-center mb-6">
            <h2 className="font-serif-delicate text-3xl font-bold text-pink-900 mt-2">Muro de Deseos</h2>
            <p className="text-gray-800 text-sm mt-1">Dejale un mensaje cariñoso a Mía para su gran noche.</p>
          </div>

          <form onSubmit={handleAddWish} className="space-y-4 mb-8">
            <div>
              <input
                type="text"
                required
                placeholder="Tu Nombre / Familia"
                value={newWishName}
                onChange={(e) => setNewWishName(e.target.value)}
                className="w-full px-4 py-3 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm text-sm"
              />
            </div>
            <div>
              <textarea
                rows={3}
                required
                placeholder="Escribí tu mensaje con amor..."
                value={newWishMessage}
                onChange={(e) => setNewWishMessage(e.target.value)}
                className="w-full p-4 rounded-xl bg-white/40 border border-white/70 focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900 shadow-sm text-sm"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-pink-700 hover:bg-pink-800 text-white font-medium py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Send className="w-4 h-4" /> Publicar Deseo
            </button>
          </form>

          <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2">
            {wishes.map((wish) => (
              <div key={wish.id} className="bg-white/30 p-5 rounded-2xl border border-white/60 shadow-sm relative">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-pink-900 text-sm flex items-center gap-1.5">
                    <Heart className="w-3.5 h-3.5 fill-pink-600 text-pink-600" /> {wish.name}
                  </span>
                  <span className="text-[11px] text-gray-600">{wish.date}</span>
                </div>
                <p className="text-gray-900 text-sm italic">{wish.message}</p>
              </div>
            ))}
          </div>
        </section>

        {/* 7. PLAYLIST SUGERIDA */}
        <section className="glass-card p-8 rounded-3xl shadow-xl relative">
          <div className="text-center mb-6">
            <h2 className="font-serif-delicate text-3xl font-bold text-pink-900 mt-2">Música para la Fiesta</h2>
            <p className="text-gray-800 text-sm mt-1">Sugerí las canciones que no pueden faltar en la pista de baile y votá tus favoritas.</p>
          </div>

          <form onSubmit={handleAddSong} className="space-y-4 mb-8 bg-white/30 p-6 rounded-2xl border border-white/60">
            <h4 className="font-semibold text-pink-900 text-sm">Sugerir un tema</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              <input
                type="text"
                required
                placeholder="Título de la canción"
                value={newSongTitle}
                onChange={(e) => setNewSongTitle(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-white/50 border border-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900"
              />
              <input
                type="text"
                required
                placeholder="Artista o Banda"
                value={newSongArtist}
                onChange={(e) => setNewSongArtist(e.target.value)}
                className="px-4 py-2.5 rounded-xl bg-white/50 border border-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900"
              />
            </div>
            <input
              type="text"
              required
              placeholder="Tu Nombre"
              value={newSongUser}
              onChange={(e) => setNewSongUser(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-white/50 border border-white/70 text-sm focus:outline-none focus:ring-2 focus:ring-pink-400 text-gray-900"
            />
            <button
              type="submit"
              className="w-full bg-pink-700 hover:bg-pink-800 text-white font-medium py-2.5 rounded-xl text-sm shadow-md transition-all flex items-center justify-center gap-2"
            >
              <Music className="w-4 h-4" /> Agregar a la Playlist
            </button>
          </form>

          <div className="space-y-3">
            {songs.sort((a, b) => b.votes - a.votes).map((song) => (
              <div key={song.id} className="bg-white/30 p-4 rounded-2xl border border-white/60 shadow-sm flex items-center justify-between">
                <div>
                  <h5 className="font-bold text-gray-900 text-sm">{song.song}</h5>
                  <p className="text-gray-700 text-xs">{song.artist} • Sugerido por {song.suggestedBy}</p>
                </div>
                <button
                  onClick={() => handleVoteSong(song.id)}
                  className="flex items-center gap-1.5 bg-pink-100 hover:bg-pink-200 text-pink-900 px-3 py-1.5 rounded-xl text-xs font-bold transition-all"
                >
                  <Heart className="w-3.5 h-3.5 fill-pink-700 text-pink-700" />
                  <span>{song.votes}</span>
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* 8. CARRUSEL DE FOTOS AUTOMÁTICO */}
        <section className="glass-card p-8 rounded-3xl shadow-xl">
          <div className="text-center mb-6">
            <h2 className="font-serif-delicate text-3xl font-bold text-pink-900 mt-2">Galería de Fotos</h2>
            <p className="text-gray-800 text-sm mt-1">Momentos inolvidables camino a mis 15.</p>
          </div>

          <div className="relative aspect-[4/3] sm:aspect-[16/9] rounded-2xl overflow-hidden shadow-2xl border-2 border-white/70 group">
            <img
              src={galleryImages[currentSlide].url}
              alt={galleryImages[currentSlide].caption}
              className="w-full h-full object-cover transition-all duration-700 cursor-pointer"
              onClick={() => setSelectedImage(galleryImages[currentSlide].url)}
            />
            
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent p-4 flex justify-between items-end">
              <span className="text-white text-sm sm:text-base font-semibold drop-shadow">
                {galleryImages[currentSlide].caption}
              </span>
              <div className="flex gap-1.5">
                {galleryImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setCurrentSlide(idx)}
                    className={`w-2.5 h-2.5 rounded-full transition-all ${currentSlide === idx ? 'bg-white scale-125' : 'bg-white/50'}`}
                  />
                ))}
              </div>
            </div>

            {/* Manual Navigation Arrows */}
            <button
              onClick={() => setCurrentSlide((prev) => (prev - 1 + galleryImages.length) % galleryImages.length)}
              className="absolute left-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-pink-800 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={() => setCurrentSlide((prev) => (prev + 1) % galleryImages.length)}
              className="absolute right-3 top-1/2 -translate-y-1/2 bg-white/70 hover:bg-white text-pink-800 w-10 h-10 rounded-full flex items-center justify-center shadow-lg transition-all opacity-0 group-hover:opacity-100"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </section>

        {/* 9. QR CÓDIGO PARA FOTOS */}
        <section className="glass-card p-8 rounded-3xl shadow-xl text-center max-w-xl mx-auto relative">
          <div className="w-16 h-16 rounded-2xl bg-white/40 text-pink-700 flex items-center justify-center mx-auto mb-4 shadow-sm border border-white/60">
            <QrCode className="w-8 h-8" />
          </div>
          <h3 className="font-serif-delicate text-2xl font-bold text-pink-900 mb-2">¡Subí tus fotos y videos!</h3>
          <p className="text-gray-800 text-sm mb-6">
            Escaneá el código QR durante la fiesta o hacé clic en el botón para compartir tus fotos y videos directamente en nuestro álbum compartido.
          </p>

          <div className="w-48 h-48 mx-auto bg-white/40 p-4 rounded-2xl shadow-inner border-2 border-white/70 flex items-center justify-center mb-6 relative group">
            <div className="absolute inset-2 border-2 border-dashed border-pink-400 rounded-xl flex items-center justify-center">
              <div className="text-center">
                <QrCode className="w-24 h-24 text-pink-800 mx-auto mb-1 animate-pulse" />
                <span className="text-[10px] font-bold text-pink-900">ESCANEAME</span>
              </div>
            </div>
          </div>

          <a
            href="https://photos.app.goo.gl"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-pink-700 hover:bg-pink-800 text-white font-medium px-6 py-3 rounded-xl shadow-md transition-all text-sm"
          >
            <Camera className="w-4 h-4" /> Abrir Álbum en Google Photos <ExternalLink className="w-4 h-4" />
          </a>
        </section>

        {/* LIGHTBOX MODAL */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4">
            <div className="relative max-w-3xl w-full">
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute -top-12 right-0 text-white text-xl font-bold bg-white/20 hover:bg-white/40 w-10 h-10 rounded-full flex items-center justify-center transition-all"
              >
                ✕
              </button>
              <img src={selectedImage} alt="Ampliada" className="w-full max-h-[80vh] object-contain rounded-2xl shadow-2xl border-4 border-white" />
            </div>
          </div>
        )}

        {/* 10. LIORAH STUDIO FOOTER */}
        <footer className="glass-card py-16 px-4 text-center rounded-3xl shadow-xl relative">
          <div className="max-w-xl mx-auto space-y-8">
            <div className="w-20 h-20 rounded-full bg-white/50 shadow-xl border-4 border-white/80 flex items-center justify-center mx-auto text-pink-700 text-3xl animate-float">
              ✨
            </div>
            
            <div>
              <h3 className="font-serif-delicate text-2xl sm:text-3xl font-bold text-pink-900 mb-2">
                ¿Querés una invitación web tan mágica como esta?
              </h3>
              <p className="text-gray-800 text-sm sm:text-base">
                Diseños totalmente personalizados con música, RSVP por WhatsApp, cuenta regresiva y mucho más de la mano de <span className="font-semibold text-pink-800">Liorah Studio</span>. ¡Escribinos!
              </p>
            </div>

            <a
              href="https://wa.me/5491178974625?text=Hola%20Liorah!%20Vi%20la%20invitación%20de%20Fluffy%20Dreams%20de%20Mía%20Isabella%20y%20quiero%20una%20para%20mi%20evento."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold px-8 py-4 rounded-full shadow-xl transition-all transform hover:scale-105"
            >
              <MessageCircle className="w-5 h-5" /> Escribinos por WhatsApp (+54 9 11 7897-4625)
            </a>

            <div className="pt-6 border-t border-white/50">
              <p className="text-xs font-bold text-pink-900 uppercase tracking-wider mb-4">Mirá nuestras redes sociales</p>
              <div className="flex flex-wrap justify-center gap-3">
                <a
                  href="https://www.tiktok.com/@liorah.ok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/50 hover:bg-white text-gray-900 px-4 py-2.5 rounded-xl shadow-sm border border-white/70 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <span className="text-pink-700 font-bold">🎵</span> TikTok (@liorah.ok)
                </a>
                <a
                  href="https://www.instagram.com/liorah.ok"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/50 hover:bg-white text-gray-900 px-4 py-2.5 rounded-xl shadow-sm border border-white/70 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Instagram className="w-4 h-4 text-pink-700" /> Instagram (@liorah.ok)
                </a>
                <a
                  href="https://www.instagram.com/liorah.ok2"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/50 hover:bg-white text-gray-900 px-4 py-2.5 rounded-xl shadow-sm border border-white/70 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Instagram className="w-4 h-4 text-pink-700" /> Instagram 2 (@liorah.ok2)
                </a>
                <a
                  href="https://www.facebook.com/share/1D4RH2VURD/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/50 hover:bg-white text-gray-900 px-4 py-2.5 rounded-xl shadow-sm border border-white/70 text-xs font-semibold flex items-center gap-2 transition-all"
                >
                  <Facebook className="w-4 h-4 text-blue-600" /> Facebook Oficial
                </a>
              </div>
            </div>

            <p className="text-xs text-gray-600 pt-4">
              © 2026 Mía Isabella Mis 15 • Creado con ❤️ por Liorah Studio.
            </p>
          </div>
        </footer>

      </div>
    </div>
  );
}
