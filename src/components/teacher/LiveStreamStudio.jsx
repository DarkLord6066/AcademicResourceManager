import React, { useState, useEffect } from 'react';
import { COURSES } from '../../data/mockData';
import { useToast } from '../common/Toast';
import Modal from '../common/Modal';
import Button from '../ui/Button';
import {
  Radio,
  Video,
  Mic,
  MicOff,
  VideoOff,
  ScreenShare,
  Users,
  CheckCircle2,
  PhoneOff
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
    addToast(`Broadcasting live for ${subject}. Push notification sent to enrolled students.`, 'success');
  };

  const handleEndBroadcast = () => {
    setIsBroadcasting(false);
    setIsOpen(false);
    addToast(`Stream ended. Lecture recording and auto-attendance summary exported.`, 'info');
  };

  const formatSeconds = (sec) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <>
      {/* Start Live Stream Studio Card */}
      <div className="bg-surface rounded-card border border-line shadow-subtle p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-control bg-rose-50 border border-rose-200 text-live-text flex items-center justify-center shrink-0 shadow-xs">
            <Radio className="w-5 h-5 animate-pulse stroke-[1.75]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-base font-serif font-semibold text-ink">Faculty Live Broadcast Studio</h3>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-rose-50 text-live-text border border-rose-200">
                WebRTC Enabled
              </span>
            </div>
            <p className="text-xs text-ink-muted mt-0.5">
              Initiate official video lectures with automated student attendance and screen sharing.
            </p>
          </div>
        </div>

        <Button
          variant="primary"
          size="md"
          onClick={() => setIsOpen(true)}
          icon={Radio}
          className="self-start sm:self-auto"
        >
          Start live stream
        </Button>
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
          /* Pre-Stream Setup */
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-medium text-ink">Course / Class</label>
                <select
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary font-medium text-ink min-h-[44px]"
                >
                  {COURSES.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.id} - {c.name}
                    </option>
                  ))}
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-medium text-ink">Lecture Topic</label>
                <input
                  type="text"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Unit 4: Banker's Algorithm and Resource Graphs"
                  className="w-full px-3 py-2.5 text-xs bg-page border border-line rounded-control focus:outline-none focus:border-brand-primary text-ink min-h-[44px]"
                />
              </div>
            </div>

            {/* Hardware Toggles */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              <button
                type="button"
                onClick={() => setMicEnabled(!micEnabled)}
                className={`p-3 rounded-control border flex flex-col items-center gap-2 text-xs font-medium transition-all cursor-pointer min-h-[70px] ${
                  micEnabled
                    ? 'bg-tint/60 border-brand-sky/60 text-brand-primary'
                    : 'bg-surface border-line text-ink-muted'
                }`}
              >
                {micEnabled ? <Mic className="w-5 h-5 text-brand-primary stroke-[1.75]" /> : <MicOff className="w-5 h-5 stroke-[1.75]" />}
                <span>Mic: {micEnabled ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setVideoEnabled(!videoEnabled)}
                className={`p-3 rounded-control border flex flex-col items-center gap-2 text-xs font-medium transition-all cursor-pointer min-h-[70px] ${
                  videoEnabled
                    ? 'bg-tint/60 border-brand-sky/60 text-brand-primary'
                    : 'bg-surface border-line text-ink-muted'
                }`}
              >
                {videoEnabled ? <Video className="w-5 h-5 text-brand-primary stroke-[1.75]" /> : <VideoOff className="w-5 h-5 stroke-[1.75]" />}
                <span>Camera: {videoEnabled ? 'On' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setScreenShareEnabled(!screenShareEnabled)}
                className={`p-3 rounded-control border flex flex-col items-center gap-2 text-xs font-medium transition-all cursor-pointer min-h-[70px] ${
                  screenShareEnabled
                    ? 'bg-tint/60 border-brand-sky/60 text-brand-primary'
                    : 'bg-surface border-line text-ink-muted'
                }`}
              >
                <ScreenShare className={`w-5 h-5 stroke-[1.75] ${screenShareEnabled ? 'text-brand-primary' : 'text-ink-muted'}`} />
                <span>Screen: {screenShareEnabled ? 'Active' : 'Off'}</span>
              </button>

              <button
                type="button"
                onClick={() => setAutoAttendance(!autoAttendance)}
                className={`p-3 rounded-control border flex flex-col items-center gap-2 text-xs font-medium transition-all cursor-pointer min-h-[70px] ${
                  autoAttendance
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-700'
                    : 'bg-surface border-line text-ink-muted'
                }`}
              >
                <CheckCircle2 className={`w-5 h-5 stroke-[1.75] ${autoAttendance ? 'text-emerald-600' : 'text-ink-muted'}`} />
                <span>Attendance: {autoAttendance ? 'Auto' : 'Manual'}</span>
              </button>
            </div>

            {/* Launch Action */}
            <div className="pt-2 flex justify-end gap-3">
              <Button
                variant="secondary"
                size="md"
                onClick={() => setIsOpen(false)}
              >
                Cancel
              </Button>
              <Button
                variant="primary"
                size="md"
                onClick={handleStartBroadcast}
                icon={Radio}
              >
                Go live now
              </Button>
            </div>
          </div>
        ) : (
          /* Active Broadcasting Stage */
          <div className="space-y-4">
            <div className="relative aspect-video bg-slate-950 rounded-card overflow-hidden border border-slate-800 p-4 flex flex-col justify-between shadow-card-hover">
              {/* Top status */}
              <div className="flex items-center justify-between z-10">
                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-control border border-white/10 text-xs text-white">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500 animate-ping" />
                  <span className="font-semibold text-rose-400 uppercase tracking-wider">LIVE ON-AIR</span>
                  <span className="text-slate-400 font-mono">[{formatSeconds(streamDuration)}]</span>
                </div>

                <div className="flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-control border border-white/10 text-xs text-white">
                  <Users className="w-4 h-4 text-brand-sky stroke-[1.75]" />
                  <span>{viewerCount} Students in Class</span>
                </div>
              </div>

              {/* Central instructor view */}
              <div className="my-auto text-center space-y-2 z-10">
                <div className="w-16 h-16 rounded-full bg-white/10 border border-white/20 mx-auto flex items-center justify-center text-white">
                  <Video className="w-7 h-7 stroke-[1.75]" />
                </div>
                <h4 className="text-base font-serif font-semibold text-white">{topic}</h4>
                <p className="text-xs text-slate-400">Broadcasting 1080p WebRTC stream with low latency</p>
              </div>

              {/* Bottom controls */}
              <div className="flex items-center justify-center gap-3 z-10 bg-black/70 backdrop-blur-md py-2.5 px-6 rounded-card max-w-sm mx-auto border border-white/10">
                <button
                  type="button"
                  onClick={() => setMicEnabled(!micEnabled)}
                  className={`p-2.5 rounded-control transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                    micEnabled ? 'bg-slate-800 text-white' : 'bg-rose-600 text-white'
                  }`}
                  title="Toggle Mic"
                >
                  {micEnabled ? <Mic className="w-4 h-4 stroke-[1.75]" /> : <MicOff className="w-4 h-4 stroke-[1.75]" />}
                </button>
                <button
                  type="button"
                  onClick={() => setVideoEnabled(!videoEnabled)}
                  className={`p-2.5 rounded-control transition-colors cursor-pointer min-h-[40px] min-w-[40px] flex items-center justify-center ${
                    videoEnabled ? 'bg-slate-800 text-white' : 'bg-rose-600 text-white'
                  }`}
                  title="Toggle Video"
                >
                  {videoEnabled ? <Video className="w-4 h-4 stroke-[1.75]" /> : <VideoOff className="w-4 h-4 stroke-[1.75]" />}
                </button>
                <button
                  type="button"
                  onClick={handleEndBroadcast}
                  className="px-4 py-2 rounded-control bg-rose-600 hover:bg-rose-700 text-white font-semibold text-xs flex items-center gap-1.5 transition-colors cursor-pointer min-h-[40px]"
                >
                  <PhoneOff className="w-3.5 h-3.5 stroke-[1.75]" />
                  <span>End live session</span>
                </button>
              </div>
            </div>

            {/* Attendance & Recording Notice */}
            <div className="flex items-center justify-between p-3 rounded-control bg-emerald-50 border border-emerald-200 text-xs text-emerald-800">
              <span className="flex items-center gap-1.5 font-medium">
                <CheckCircle2 className="w-4 h-4 stroke-[1.75]" />
                Auto-Attendance Engine logging student roll numbers.
              </span>
              <span className="font-mono font-semibold">54 Registered</span>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
