import React, { useState } from 'react';
import { ACTIVE_LIVE_CLASS } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import {
  Video,
  Radio,
  Users,
  ExternalLink,
  ShieldCheck,
  Mic,
  MicOff,
  VideoOff,
  MessageSquare,
  Send,
  Sparkles,
  CheckCircle2
} from 'lucide-react';

export default function JoinLiveClassBanner() {
  const { addToast } = useToast();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isMicMuted, setIsMicMuted] = useState(true);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [chatMessages, setChatMessages] = useState([
    { sender: "Dr. K. Senthil Nathan", text: "Welcome everyone. Today we analyze LRU and FIFO page replacement algorithms with reference strings.", time: "10:02 AM", isFaculty: true },
    { sender: "Karthik R (23CS4012)", text: "Good morning Sir, screen is visible clearly.", time: "10:03 AM" }
  ]);
  const [inputMsg, setInputMsg] = useState("");

  const handleJoin = () => {
    setIsModalOpen(true);
    addToast("Joined live classroom. Attendance logged automatically.", "success");
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (!inputMsg.trim()) return;
    setChatMessages((prev) => [
      ...prev,
      {
        sender: "Arun Kumar (You)",
        text: inputMsg.trim(),
        time: "Just now"
      }
    ]);
    setInputMsg("");
  };

  return (
    <>
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-academic-900 via-academic-800 to-navy-900 text-white shadow-xl border border-academic-700/50 p-5 sm:p-6 transition-all hover:shadow-2xl">
        {/* Ambient glow */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-10 w-48 h-48 bg-red-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Left: Info */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold bg-red-500 text-white shadow-md shadow-red-500/30">
                <span className="w-2 h-2 rounded-full bg-white animate-ping" />
                LIVE CLASS NOW
              </span>
              <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-white/10 text-academic-200 border border-white/10">
                {ACTIVE_LIVE_CLASS.subjectCode} • {ACTIVE_LIVE_CLASS.subjectName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-academic-200 font-medium">
                <Users className="w-3.5 h-3.5" />
                <span>{ACTIVE_LIVE_CLASS.attendeesCount} students attending</span>
              </span>
            </div>

            <h3 className="text-lg sm:text-xl font-bold tracking-tight text-white">
              {ACTIVE_LIVE_CLASS.topic}
            </h3>

            <div className="flex items-center gap-2 text-xs text-slate-300">
              <span className="flex items-center gap-1 text-white font-semibold">
                {ACTIVE_LIVE_CLASS.instructor}
                <ShieldCheck className="w-3.5 h-3.5 text-academic-400" />
              </span>
              <span>•</span>
              <span className="text-academic-200">{ACTIVE_LIVE_CLASS.instructorRole}</span>
              <span>•</span>
              <span className="text-slate-400">Started {ACTIVE_LIVE_CLASS.startedAt}</span>
            </div>
          </div>

          {/* Right: Join Button */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              onClick={handleJoin}
              className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-academic-950 font-bold text-sm shadow-lg shadow-black/20 hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
            >
              <Video className="w-4 h-4 text-red-600" />
              <span>Join Live Class</span>
              <ExternalLink className="w-3.5 h-3.5 text-slate-500" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Virtual Classroom Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title={ACTIVE_LIVE_CLASS.topic}
        maxWidth="max-w-4xl"
      >
        <div className="space-y-4">
          {/* Simulated Video Player Screen */}
          <div className="relative aspect-video rounded-xl bg-slate-950 flex flex-col justify-between p-4 overflow-hidden border border-slate-800 shadow-inner">
            {/* Top Bar inside stream */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                <span className="font-semibold">{ACTIVE_LIVE_CLASS.subjectCode} Live Lecture</span>
                <span className="text-slate-400">| 1080p HD</span>
              </div>
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs text-slate-200">
                <Users className="w-3.5 h-3.5 text-emerald-400" />
                <span>{ACTIVE_LIVE_CLASS.attendeesCount + 1} Connected</span>
              </div>
            </div>

            {/* Central Simulated Lecture Content (Blackboard / Slides) */}
            <div className="my-auto text-center space-y-3 z-10">
              <div className="inline-flex p-3 rounded-2xl bg-academic-900/60 border border-academic-500/30 text-academic-300">
                <Radio className="w-8 h-8 animate-pulse text-academic-400" />
              </div>
              <div>
                <p className="text-base font-bold text-white tracking-wide">
                  Dr. K. Senthil Nathan's Screen Share
                </p>
                <p className="text-xs text-slate-400 mt-1 max-w-md mx-auto">
                  Slide 14: Virtual Memory Management — Page Tables, TLB Hit/Miss Ratio & Inverted Page Tables
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs">
                <CheckCircle2 className="w-3.5 h-3.5" />
                <span>Attendance Registered: 23CS4021 (Arun Kumar)</span>
              </div>
            </div>

            {/* Controls bottom bar */}
            <div className="flex items-center justify-center gap-3 z-10 bg-black/60 backdrop-blur-md py-2 px-4 rounded-xl max-w-md mx-auto border border-white/10">
              <button
                onClick={() => setIsMicMuted(!isMicMuted)}
                className={`p-2.5 rounded-lg transition-colors ${
                  isMicMuted ? 'bg-rose-600 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'
                }`}
                title={isMicMuted ? "Unmute Mic" : "Mute Mic"}
              >
                {isMicMuted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
              </button>
              <button
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`p-2.5 rounded-lg transition-colors ${
                  isVideoOff ? 'bg-rose-600 text-white' : 'bg-slate-700 text-white hover:bg-slate-600'
                }`}
                title={isVideoOff ? "Turn On Camera" : "Turn Off Camera"}
              >
                {isVideoOff ? <VideoOff className="w-4 h-4" /> : <Video className="w-4 h-4" />}
              </button>
              <span className="text-xs text-slate-400 px-2">Microphone muted by faculty</span>
              <button
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-lg bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors"
              >
                Leave
              </button>
            </div>
          </div>

          {/* Live Lecture Chat Feed */}
          <div className="border border-slate-200 rounded-xl p-4 bg-slate-50 space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-slate-700 border-b border-slate-200 pb-2">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-academic-600" />
                Classroom Q&A Chat
              </span>
              <span className="text-[11px] font-normal text-slate-500">Moderated by Faculty</span>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-2 pr-2">
              {chatMessages.map((msg, i) => (
                <div key={i} className="text-xs space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold ${msg.isFaculty ? 'text-academic-700' : 'text-slate-800'}`}>
                      {msg.sender}
                    </span>
                    {msg.isFaculty && (
                      <span className="bg-academic-100 text-academic-800 px-1.5 py-0.2 rounded text-[10px] font-bold">
                        Faculty
                      </span>
                    )}
                    <span className="text-[10px] text-slate-400">{msg.time}</span>
                  </div>
                  <p className="text-slate-600 bg-white p-2 rounded-lg border border-slate-200/70">
                    {msg.text}
                  </p>
                </div>
              ))}
            </div>

            {/* Chat message input */}
            <form onSubmit={handleSendMessage} className="flex gap-2">
              <input
                type="text"
                value={inputMsg}
                onChange={(e) => setInputMsg(e.target.value)}
                placeholder="Type a question for the instructor..."
                className="flex-1 px-3 py-2 text-xs bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-1 focus:ring-academic-500"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-academic-600 hover:bg-academic-700 text-white rounded-lg text-xs font-semibold flex items-center gap-1"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}
