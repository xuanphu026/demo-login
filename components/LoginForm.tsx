
import React, { useState } from 'react';
import { User, Lock, ArrowRight, AlertCircle, Info } from 'lucide-react';
import { Input } from './Input';
import { Button } from './Button';
import firebase from 'firebase/compat/app';
import 'firebase/compat/auth';
import 'firebase/compat/firestore';

interface LoginFormProps {
  onLoginSuccess: (userData: any, isFallback?: boolean) => void;
}

export const LoginForm: React.FC<LoginFormProps> = ({ onLoginSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [showConfigHelper, setShowConfigHelper] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setIsLoading(true);
    setShowConfigHelper(false);

    const db = firebase.firestore();
    const auth = firebase.auth();

    try {
      // 1. Kiểm tra trong Firestore trước (Bảng users)
      let userDoc;
      try {
        const userSnapshot = await db.collection('users')
          .where('email', '==', email)
          .where('password', '==', password)
          .get();

        if (userSnapshot.empty) {
          throw new Error('Thông tin tài khoản hoặc mật khẩu không đúng trong cơ sở dữ liệu.');
        }
        userDoc = userSnapshot.docs[0].data();
      } catch (dbErr: any) {
        console.error("DB Error:", dbErr);
        if (dbErr.code === 'permission-denied') {
          throw new Error("LỖI QUYỀN TRUY CẬP: Firestore đang chặn truy cập. Hãy vào Firebase Console -> Firestore -> Rules và đổi thành 'allow read, write: if true;' để test.");
        }
        throw dbErr;
      }

      // 2. Thử đăng nhập Firebase Auth
      try {
        await auth.signInWithEmailAndPassword(email, password);
        onLoginSuccess(auth.currentUser);
      } catch (authErr: any) {
        console.warn("Auth Service Error:", authErr.code);
        
        // Nếu lỗi do chưa cấu hình Auth Method, nhưng DB đã khớp, cho phép vào Dashboard ở chế độ Fallback
        if (authErr.code === 'auth/configuration-not-found' || authErr.code === 'auth/operation-not-allowed') {
          console.log("Dữ liệu DB hợp lệ nhưng Auth Service chưa bật. Đang vào chế độ Preview...");
          onLoginSuccess({ email, displayName: userDoc.name || 'Admin' }, true);
        } else {
          throw new Error("Lỗi xác thực: " + (authErr.message || "Không xác định"));
        }
      }
      
      setIsLoading(false);
    } catch (err: any) {
      setIsLoading(false);
      setError(err.message);
      if (err.message.includes("Console") || err.message.includes("configuration")) {
        setShowConfigHelper(true);
      }
    }
  };

  return (
    <div className="w-full">
      <form onSubmit={handleSubmit} className="space-y-6">
        <Input
          label="Email"
          type="email"
          placeholder="admin@brycen.com.vn"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          icon={<User className="w-5 h-5" />}
          autoFocus
          required
        />

        <Input
          label="Mật khẩu"
          type="password"
          placeholder="••••••••"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          icon={<Lock className="w-5 h-5" />}
          required
        />

        {error && (
          <div className="p-4 bg-red-50 border-2 border-red-100 rounded-2xl flex items-start gap-3 animate-in fade-in slide-in-from-top-2">
            <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-sm font-bold text-red-700 leading-tight">{error}</p>
              {showConfigHelper && (
                <div className="mt-3 p-3 bg-white/50 rounded-xl border border-red-200">
                  <p className="text-[10px] text-red-600 font-bold uppercase tracking-widest mb-1 flex items-center gap-1">
                    <Info className="w-3 h-3" /> Hướng dẫn sửa lỗi
                  </p>
                  <ol className="text-[10px] text-gray-600 space-y-1 list-decimal ml-3 font-medium">
                    <li>Vào <b>Firebase Console</b></li>
                    <li>Mục <b>Authentication</b> → <b>Sign-in method</b></li>
                    <li>Bật (Enable) <b>Email/Password</b></li>
                    <li>Mục <b>Firestore</b> → <b>Rules</b></li>
                    <li>Sửa thành <code>allow read, write: if true;</code></li>
                  </ol>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="pt-2">
          <Button type="submit" isLoading={isLoading}>
            <span className="tracking-tight">Đăng nhập</span>
            {!isLoading && <ArrowRight className="w-5 h-5 ml-2" />}
          </Button>
        </div>
      </form>
    </div>
  );
};
