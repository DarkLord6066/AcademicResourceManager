import React, { useState, useEffect } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import {
  Radio,
  Video,
  Mic,
  MicOff,
  VideoOff,
  ScreenShare,
  Users,
  CheckCircle2,
  PhoneOff,
  Sparkles,
  Settings2,
  MessageSquare
} from 'lucide-react';

export default function LiveStreamStudio() {
  const { addToast } = useToast();
  const [isOpen, setIsOpen] = useState(false);
  const [isBroadcasting, setIsBroadcasting] = useState(false);
  const [subject, setSubject] = useState('CS602');
  const [topic, setTopic] = useState('Operating Systems: Deadlock Recovery & Storage Management');
  const [micEnabled, setMicEnabled] = useState(true);
  const [videoEnabled, setVideoEnabled] = useState(true);
  const [screenShareEnabled, setScreenShareEnabled] = useState(true);
  const [autoAttendance, setAutoAttendance] = useState(true);
  const [viewerCount, setViewerCount] = useState(48);
  const [streamDuration, setStreamDuration] = useState(0);

  // Timer while broadcasting
  useEffect(() => {
    let timer;
    if (isBroadcasting) {
      timer = setInterval(() => {
        setStreamDuration((prev) => prev + 1);
      }, 1000);
    } else {
      setStreamDuration(0);
    }
    return () => clearInterval(timer);
  }, [isBroadcasting]);

  const handleStartBroadcast = () => {
    setIsBroadcasting(true);
    addToast(`Broadcasting live for ${subject}! Push notification sent to all enrolled students.`, 'success');
  };

  const handleEndBroadcast = () => {
    setIsBroadcasting(false);
    setIsOpen(false);
    addToast(`Stream ended. Lecture recording and auto-attendance summary exported to portal.`, 'info');
  };

  const formatSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <>
      {/* Start Live Stream Button Component (Requirement 3.4) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-red-50 border border-red-200 text-red-600 flex items-center justify-center shadow-xs shrink-0">
            <Radio className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-bold text-slate-900">Faculty Live Broadcast Studio</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-red-100 text-red-700 border border-red-200">
                WebRTC Enabled
              </span>
            </div>
            <p className="text-xs text-slate-500 mt-0.5">
              Initiate official video lecture sessions with automated student attendance and screen sharing
            </p>
          </div>
        </div>

        {/* The "Start Live Stream" button */}
        <button
          onClick={() => setIsOpen(true)}
          className="px-5 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer self-start sm:self-auto"
        >
          <Radio className="w-4 h-4" />
          <span>Start Live Stream</span>
        </button>
      </div>

      {/* Broadcast Studio Modal */}
      <Modal
        isOpen={isOpen}
        onClose={() => {
          if (isBroadcasting) {
            if (window.confirm("You are currently broadcasting. Do you want to terminate the live class?")) {
              handleEndBroadcast();
            }
          } else {
            setIsOpen(false);
          }
        }}
        title={isBroadcasting ? `LIVE BROADCAST • ${subject}` : "Configure Live Stream Studio"}
        maxWidth="max-w-4xl"
      >
        {!isBroadcasting ? (
          /* Pre-Stream Setup Configuration */
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Course / Class</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 font-medium text-slate-800"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700">Lecture Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Unit 4: Banker's Algorithm and Resource Graphs"
                  className="w-full px-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-1 focus:ring-academic-500 text-slate-800"
                />
              </div>
            </div>

            {/* Hardware & Feature Toggles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setMicEnabled(!micEnabled)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
                  micEnabled
                    ? 'bg-academic-50 border-academic-300 text-academic-800'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                {micEnabled ? <Mic className="w-5 h-5 text-academic-600" /> : <MicOff className="w-5 h-5" />}
                <span>Mic: {micEnabled ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setVideoEnabled(!videoEnabled)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
                  videoEnabled
                    ? 'bg-academic-50 border-academic-300 text-academic-800'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                {videoEnabled ? <Video className="w-5 h-5 text-academic-600" /> : <VideoOff className="w-5 h-5" />}
                <span>Camera: {videoEnabled ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setScreenShareEnabled(!screenShareEnabled)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
                  screenShareEnabled
                    ? 'bg-academic-50 border-academic-300 text-academic-800'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <ScreenShare className={`w-5 h-5 ${screenShareEnabled ? 'text-academic-600' : 'text-slate-400'}`} />
                <span>Screen Share: {screenShareEnabled ? 'Active' : 'Disabled'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoAttendance(!autoAttendance)}
                className={`p-3 rounded-xl border flex flex-col items-center gap-2 text-xs font-semibold transition-all ${
                  autoAttendance
                    ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                    : 'bg-slate-50 border-slate-200 text-slate-400'
                }`}
              >
                <CheckCircle2 className={`w-5 h-5 ${autoAttendance ? 'text-emerald-600' : 'text-slate-400'}`} />
                <span>Auto-Attendance: {autoAttendance ? 'Auto Log' : 'Manual'}</span>
              </button>
            </div>

            {/* Launch Action */}
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleStartBroadcast}
                className="px-6 py-2.5 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs shadow-md shadow-red-600/25 flex items-center gap-2"
              >
                <Radio className="w-4 h-4" />
                <span>Go Live Now</span>
              </button>
            </div>
          </div>
        ) : (
          /* Active Broadcasting Stage */
          <div className="space-y-4">
            <div className="relative aspect-video bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 p-4 flex flex-col justify-between shadow-2xl">
              {/* Top status bar inside stream */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white">
                  <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
                  <span className="font-extrabold text-red-400 uppercase tracking-wider">LIVE ON-AIR</span>
                  <span className="text-slate-400 font-mono">[{formatSeconds(streamDuration)}]</span>
                </div>

                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-lg border border-white/10 text-xs text-white">
                  <Users className="w-4 h-4 text-emerald-400" />
                  <span>{viewerCount} Students in Class</span>
                </div>
              </div>

              {/* Central instructor view mock */}
              <div className="my-auto text-center space-y-2 z-10">
                <div className="w-20 h-20 rounded-full bg-academic-900/80 border-2 border-academic-400 mx-auto flex items-center justify-center text-academic-200">
                  <Video className="w-9 h-9" />
                </div>
                <h4 className="text-base font-bold text-white">{topic}</h4>
                <p className="text-xs text-slate-400">Broadcasting 1080p WebRTC stream with low latency</p>
              </div>

              {/* Bottom controls */}
              <div className="flex items-center justify-center gap-4 z-10 bg-black/70 backdrop-blur-md py-2.5 px-6 rounded-2xl max-w-sm mx-auto border border-white/10">
                <button
                  onClick={() => setMicEnabled(!micEnabled)}
                  className={`p-2.5 rounded-xl transition-colors ${
                    micEnabled ? 'bg-slate-800 text-white' : 'bg-red-600 text-white'
                  }`}
                  title="Toggle Mic"
                >
                  {micEnabled ? <Mic className="w-4 h-4" /> : <MicOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={() => setVideoEnabled(!videoEnabled)}
                  className={`p-2.5 rounded-xl transition-colors ${
                    videoEnabled ? 'bg-slate-800 text-white' : 'bg-red-600 text-white'
                  }`}
                  title="Toggle Video"
                >
                  {videoEnabled ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
                </button>
                <button
                  onClick={handleEndBroadcast}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-bold text-xs flex items-center gap-1.5 transition-colors shadow-sm"
                >
                  <PhoneOff className="w-3.5 h-3.5" />
                  <span>End Live Session</span>
                </button>
              </div>
            </div>

            {/* Attendance & Recording Notice */}
            <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                Auto-Attendance Engine recording student roll numbers in real-time.
              </span>
              <span className="font-mono font-bold">54 Registered</span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
