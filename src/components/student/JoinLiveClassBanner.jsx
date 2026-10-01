import React, { useState } from 'react';
import { ACTIVE_LIVE_CLASS } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import Button from '../ui/Button';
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
      <div className="relative overflow-hidden rounded-card bg-white border border-porcelain-border shadow-porcelain p-5 sm:p-6 transition-all">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-5">
          {/* Left: Info */}
          <div className="space-y-2">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-ping" />
                Live Session Active
              </span>
              <span className="px-2 py-0.5 rounded-chip text-xs font-semibold bg-porcelain-track text-porcelain-muted">
                {ACTIVE_LIVE_CLASS.subjectCode} • {ACTIVE_LIVE_CLASS.subjectName}
              </span>
              <span className="inline-flex items-center gap-1 text-xs text-porcelain-faint font-medium">
                <Users className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>{ACTIVE_LIVE_CLASS.attendeesCount} students attending</span>
              </span>
            </div>

            <h3 className="text-base sm:text-lg font-bold text-porcelain-ink">
              {ACTIVE_LIVE_CLASS.topic}
            </h3>

            <div className="flex items-center gap-2 text-xs text-porcelain-muted">
              <span className="flex items-center gap-1 font-semibold text-porcelain-ink">
                {ACTIVE_LIVE_CLASS.instructor}
                <ShieldCheck className="w-3.5 h-3.5 text-porcelain-accent stroke-[1.75]" />
              </span>
              <span>•</span>
              <span>{ACTIVE_LIVE_CLASS.instructorRole}</span>
              <span>•</span>
              <span className="text-porcelain-faint">Started {ACTIVE_LIVE_CLASS.startedAt}</span>
            </div>
          </div>

          {/* Right: Join Button */}
          <div className="shrink-0">
            <Button
              variant="primary"
              size="md"
              onClick={handleJoin}
              icon={Video}
              className="w-full sm:w-auto"
            >
              <span>Join Live Class</span>
              <ExternalLink className="w-3.5 h-3.5 ml-1 opacity-70 stroke-[1.75]" />
            </Button>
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
          <div className="relative aspect-video rounded-card bg-slate-950 flex flex-col justify-between p-4 overflow-hidden border border-slate-800 shadow-porcelain-lg">
            {/* Top Bar inside stream */}
            <div className="flex items-center justify-between z-10">
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-control border border-white/10 text-xs text-white">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="font-semibold">{ACTIVE_LIVE_CLASS.subjectCode} Live Lecture</span>
                <span className="text-slate-400">| 1080p WebRTC</span>
              </div>
              <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-control border border-white/10 text-xs text-slate-200">
                <Users className="w-3.5 h-3.5 text-emerald-400 stroke-[1.75]" />
                <span>{ACTIVE_LIVE_CLASS.attendeesCount + 1} Connected</span>
              </div>
            </div>

            {/* Central Stream Screen */}
            <div className="my-auto text-center space-y-3 z-10">
              <div className="inline-flex p-3 rounded-card bg-white/10 border border-white/20 text-white">
                <Radio className="w-8 h-8 animate-pulse stroke-[1.75]" />
              </div>
              <div>
                <p className="text-base font-bold text-white tracking-wide">
                  Dr. K. Senthil Nathan's Screen Share
                </p>
                <p className="text-xs text-slate-300 mt-1 max-w-md mx-auto">
                  Slide 14: Virtual Memory Management — Page Tables, TLB Hit/Miss Ratio & Inverted Page Tables
                </p>
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/30 text-emerald-300 text-xs">
                <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.75]" />
                <span>Attendance Registered: 23CS4021 (Arun Kumar)</span>
              </div>
            </div>

            {/* Bottom Controls */}
            <div className="flex items-center justify-center gap-3 z-10 bg-black/70 backdrop-blur-md py-2 px-4 rounded-card max-w-md mx-auto border border-white/10">
              <button
                type="button"
                onClick={() => setIsMicMuted(!isMicMuted)}
                className={`p-2.5 rounded-control transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                  isMicMuted ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
                title={isMicMuted ? "Unmute Mic" : "Mute Mic"}
              >
                {isMicMuted ? <MicOff className="w-4 h-4 stroke-[1.75]" /> : <Mic className="w-4 h-4 stroke-[1.75]" />}
              </button>
              <button
                type="button"
                onClick={() => setIsVideoOff(!isVideoOff)}
                className={`p-2.5 rounded-control transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                  isVideoOff ? 'bg-rose-600 text-white' : 'bg-slate-800 text-white hover:bg-slate-700'
                }`}
                title={isVideoOff ? "Turn On Camera" : "Turn Off Camera"}
              >
                {isVideoOff ? <VideoOff className="w-4 h-4 stroke-[1.75]" /> : <Video className="w-4 h-4 stroke-[1.75]" />}
              </button>
              <span className="text-xs text-slate-300 px-2">Mic muted</span>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 rounded-control bg-rose-600 hover:bg-rose-700 text-white text-xs font-bold transition-colors cursor-pointer min-h-[40px]"
              >
                Leave
              </button>
            </div>
          </div>

          {/* Live Lecture Q&A Feed */}
          <div className="border border-porcelain-border rounded-control p-4 bg-porcelain-bg-from space-y-3">
            <div className="flex items-center justify-between text-xs font-bold text-porcelain-ink border-b border-porcelain-divider pb-2">
              <span className="flex items-center gap-1.5">
                <MessageSquare className="w-4 h-4 text-porcelain-accent stroke-[1.75]" />
                Classroom Q&A Chat
              </span>
              <span className="text-[11px] font-normal text-porcelain-muted">Moderated by Faculty</span>
            </div>

            <div className="max-h-36 overflow-y-auto space-y-2 pr-1">
              {chatMessages.map((msg, i) => (
                <div key={i} className="text-xs space-y-0.5">
                  <div className="flex items-center gap-1.5">
                    <span className={`font-semibold ${msg.isFaculty ? 'text-porcelain-accent' : 'text-porcelain-ink'}`}>
                      {msg.sender}
                    </span>
                    {msg.isFaculty && (
                      <span className="bg-porcelain-track text-porcelain-ink px-1.5 py-0.2 rounded-chip text-[10px] font-bold">
                        Faculty
                      </span>
                    )}
                    <span className="text-[10px] text-porcelain-faint">{msg.time}</span>
                  </div>
                  <p className="text-porcelain-muted bg-white p-2 rounded-control border border-porcelain-border">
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
                placeholder="Ask a technical question..."
                className="flex-1 px-3 py-2 text-xs bg-white border border-porcelain-border rounded-control focus:outline-none focus:border-porcelain-accent min-h-[40px]"
              />
              <button
                type="submit"
                className="px-3.5 py-2 bg-brand-gradient text-white rounded-control text-xs font-semibold flex items-center gap-1 cursor-pointer min-h-[40px]"
              >
                <Send className="w-3.5 h-3.5 stroke-[1.75]" />
              </button>
            </form>
          </div>
        </div>
      </Modal>
    </>
  );
}
