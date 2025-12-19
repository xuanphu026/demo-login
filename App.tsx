
import React, { useState, useEffect } from 'react';
import { GoogleGenAI, Type } from "@google/genai";
import { LoginForm } from './components/LoginForm';
import { Dashboard } from './components/Dashboard';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

// --- Cấu hình Firebase ---
const firebaseConfig = {
  apiKey: "AIzaSyBA-_t8ki3sz9e3WjPlC9-7Qca4Sgd6yB8",
  authDomain: "xphu-8a162.firebaseapp.com",
  projectId: "xphu-8a162",
  storageBucket: "xphu-8a162.firebasestorage.app",
  messagingSenderId: "224290567405",
  appId: "1:224290567405:web:11f297b4d3d6708f1848e4",
  measurementId: "G-QRGW89F7D6"
};

if (!firebase.apps.length) {
  firebase.initializeApp(firebaseConfig);
}

const App: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [isCheckingAuth, setIsCheckingAuth] = useState(true);
    const [aiGreeting, setAiGreeting] = useState<string>("Brycen VN");
    const [securityTip, setSecurityTip] = useState<string>("");
    const [isLocalSession, setIsLocalSession] = useState(false);

    useEffect(() => {
        const unsubscribe = firebase.auth().onAuthStateChanged((currentUser) => {
            if (currentUser) {
                setUser(currentUser);
                setIsLocalSession(false);
            }
            setIsCheckingAuth(false);
        });
        //fetchAiInsights();
        return () => unsubscribe();
    }, []);

    const fetchAiInsights = async () => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            const response = await ai.models.generateContent({
                model: 'gemini-3-flash-preview',
                contents: `Viết 1 câu chào mừng admin Brycen VN và 1 mẹo bảo mật ngắn. JSON: {"greeting": "...", "tip": "..."}`,
                config: { 
                    responseMimeType: "application/json",
                    responseSchema: {
                        type: Type.OBJECT,
                        properties: {
                            greeting: { type: Type.STRING },
                            tip: { type: Type.STRING }
                        },
                        required: ["greeting", "tip"]
                    }
                }
            });
            const data = JSON.parse(response.text || '{}');
            setAiGreeting(data.greeting || "Chào mừng Quản trị viên!");
            setSecurityTip(data.tip || "Sử dụng mật khẩu mạnh để bảo vệ dữ liệu.");
        } catch (error) {
            setAiGreeting("Hệ thống Brycen VN");
        }
    };

    const handleLoginSuccess = (userData: any, isFallback: boolean = false) => {
        setUser(userData);
        setIsLocalSession(isFallback);
    };

    const handleLogout = async () => {
        try {
            await firebase.auth().signOut();
            setUser(null);
            setIsLocalSession(false);
        } catch (error) {
            setUser(null);
        }
    };

    if (isCheckingAuth) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-indigo-900">
                <div className="flex flex-col items-center gap-4">
                    <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                    <p className="text-white font-bold text-sm animate-pulse tracking-widest uppercase">Xác thực hệ thống...</p>
                </div>
            </div>
        );
    }

    if (user) {
        return (
            <>
                <Dashboard onLogout={handleLogout} />
            </>
        );
    }

    return (
        <div className="w-full flex items-center justify-center min-h-screen p-4">
            <div className="relative w-full max-w-md glass rounded-[2.5rem] overflow-hidden shadow-2xl animate-in zoom-in-95 duration-500 p-8 md:p-12">
                {/* Logo & Header Section */}
                <div className="text-center mb-10">
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-600 rounded-2xl shadow-xl shadow-indigo-500/30 mb-6 rotate-3 hover:rotate-0 transition-transform duration-300">
                        <span className="text-white text-3xl font-black">B</span>
                    </div>
                    <h1 className="text-2xl font-black text-gray-900 tracking-tight mb-2">
                        {aiGreeting}
                    </h1>
                </div>

                {/* Login Form */}
                <div className="w-full">
                    <LoginForm onLoginSuccess={handleLoginSuccess} />
                </div>

                {/* AI Security Tip Footer */}
                {securityTip && (
                    <div className="mt-10 pt-6 border-t border-gray-100">
                        <div className="flex items-start gap-3 p-4 bg-indigo-50/50 rounded-2xl border border-indigo-100/50">
                            <div className="w-6 h-6 bg-indigo-600 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5">
                                <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="text-[11px] font-semibold text-indigo-700 leading-relaxed italic">
                                "{securityTip}"
                            </p>
                        </div>
                    </div>
                )}

                <div className="mt-8 text-center">
                    <p className="text-[10px] text-gray-300 font-black uppercase tracking-widest">
                        © 2026 Brycen Việt Nam Enterprise
                    </p>
                </div>
            </div>
        </div>
    );
};

export default App;
