import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FcGoogle } from "react-icons/fc";
import { HiSparkles } from "react-icons/hi2";
import { TbCopy, TbSettings, TbDownload, TbLogin2, TbX } from "react-icons/tb";
import { SiValorant } from "react-icons/si";
import { auth, provider } from "../utils/firebase";
import { signInWithPopup } from "firebase/auth";
import axios from "axios";
import { ServerUrl } from "../App";
import { useDispatch } from "react-redux";
import { setUserData } from "../redux/userSlice";

const steps = [
  { icon: TbLogin2,   title: "Login with Google",   desc: "Secure OAuth to unlock all AI tools instantly." },
  { icon: HiSparkles, title: "Get 150 AI Credits",      desc: "Free credits to generate premium UI components." },
  { icon: TbSettings, title: "Customize Props",     desc: "Fine-tune and preview every change live." },
  { icon: TbCopy,     title: "Generate Components", desc: "AI builds production-ready JSX components." },
  { icon: TbDownload, title: "Copy or Save",        desc: "Export clean code straight into your project." },
];

function Auth({ onClose }) {
  const [active, setActive] = useState(0);
  const dispatch = useDispatch();

  // Auth States
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const id = setInterval(() => setActive(s => (s + 1) % steps.length), 2400);
    return () => clearInterval(id);
  }, []);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setErrorMsg("");
  };

  const handleStandardAuth = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg("");
    try {
      const endpoint = isLogin ? "/api/auth/login" : "/api/auth/signup";
      const payload = isLogin ? { email: formData.email, password: formData.password } : formData;
      const result = await axios.post(ServerUrl + endpoint, payload, { withCredentials: true });
      const userData = result.data.user || result.data;
      if (result.data.token) {
        localStorage.setItem("token", result.data.token);
      }
      dispatch(setUserData(userData));
      onClose();
    } catch (error) {
      console.error("Auth Error:", error);
      setErrorMsg(error.response?.data?.message || "Authentication failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    try {
      const response = await signInWithPopup(auth, provider);
      let User = response.user;
      let name = User.displayName;
      let email = User.email;
      const result = await axios.post(ServerUrl + "/api/auth/googlesignup", { name, email }, { withCredentials: true });
      const userData = result.data.user || result.data;
      if (result.data.token) {
        localStorage.setItem("token", result.data.token);
      }
      dispatch(setUserData(userData));
      onClose();
    } catch (error) {
      dispatch(setUserData(null));
      console.error("Google Auth Error:", error);
      const errorMessage = error.response?.data?.message || error.message || "Unknown error";
      alert("Google Login Failed: " + errorMessage);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 flex items-center justify-center bg-black/70 backdrop-blur-sm z-50 p-4"
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <motion.div
        initial={{ opacity: 0, y: 28, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col sm:flex-row w-full max-w-[880px] max-h-[90vh] overflow-y-auto rounded-2xl border border-[#3be8ff]/10 shadow-[0_40px_80px_rgba(0,0,0,0.8)] relative"
      >
        {/* Close btn */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-20 w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-white/50 hover:text-white transition-all cursor-pointer"
        >
          <TbX size={15} />
        </button>

        {/* ── LEFT ── */}
        <div className="sm:w-[52%] bg-gradient-to-br from-[#03181c] to-[#041e24] p-6 sm:p-10 relative overflow-hidden">
          <div className="absolute -top-16 -right-16 w-64 h-64 rounded-full bg-[radial-gradient(circle,rgba(59,232,255,0.08)_0%,transparent_70%)] pointer-events-none" />

          {/* Logo */}
          <motion.div
            initial={{ opacity: 0, x: -14 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}
            className="flex items-center gap-3 mb-7 sm:mb-9"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#3be8ff] to-[#0ab5d4] flex items-center justify-center shadow-[0_0_18px_rgba(59,232,255,0.35)]">
              <SiValorant size={17} color="#051c20" />
            </div>
            <span className="text-xl font-bold text-[#e8f8fa] tracking-tight" style={{ fontFamily:"'Syne',sans-serif" }}>VectorUI</span>
          </motion.div>

          <p className="text-[10px] font-semibold tracking-[3px] text-[#3be8ff] uppercase mb-4 sm:mb-5">How it works</p>

          {/* Steps — horizontal scroll on mobile, vertical on sm+ */}
          <div className="flex sm:flex-col gap-2 sm:gap-1 overflow-x-auto sm:overflow-x-visible pb-2 sm:pb-0 -mx-1 px-1">
            {steps.map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -18 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.07 }}
                className={`flex-shrink-0 sm:flex-shrink flex items-start gap-3 px-3 py-2.5 rounded-xl border transition-all duration-300 min-w-[200px] sm:min-w-0 ${active === i ? "bg-[#3be8ff]/[0.07] border-[#3be8ff]/20" : "bg-transparent border-transparent"}`}
              >
                <div className={`min-w-[28px] h-7 rounded-lg flex items-center justify-center border transition-all duration-300 ${active === i ? "bg-gradient-to-br from-[#3be8ff] to-[#0ab8d6] border-transparent" : "bg-[#3be8ff]/[0.08] border-[#3be8ff]/20"}`}>
                  <Icon size={13} color={active === i ? "#051c20" : "#3be8ff"} />
                </div>
                <div>
                  <p className={`text-[12.5px] font-semibold transition-colors duration-300 whitespace-nowrap sm:whitespace-normal ${active === i ? "text-[#d4f5fa]" : "text-white/55"}`}>{title}</p>
                  <div className={`overflow-hidden transition-all duration-500 ${active === i ? "max-h-8 opacity-100 mt-0.5" : "max-h-0 opacity-0"}`}>
                    <p className="text-[11px] text-[#3be8ff]/40 leading-relaxed">{desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ── RIGHT ── */}
        <motion.div
          initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25, duration: 0.5 }}
          className="sm:w-[48%] bg-[#040f12] px-6 sm:px-8 py-8 flex flex-col justify-center items-center relative overflow-hidden"
        >
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,232,255,0.025)_1px,transparent_1px),linear-gradient(90deg,rgba(59,232,255,0.025)_1px,transparent_1px)] bg-[size:32px_32px]" />

          <div className="relative z-10 w-full max-w-[300px] mx-auto">
            
            <h3 className="text-2xl font-bold text-[#e4f6f8] tracking-tight mb-2 text-center" style={{ fontFamily:"'Syne',sans-serif" }}>
              {isLogin ? "Welcome back" : "Create Account"}
            </h3>
            <p className="text-[12px] text-[#96bec8]/60 leading-relaxed mb-6 text-center">
              Sign in to generate AI-powered UI components in seconds
            </p>

            {/* Stats (Kept as requested, made slightly smaller) */}
            <div className="flex justify-center gap-4 mb-6">
              {[["150","Tokens"],["∞","Components"],["JSX","Ready"]].map(([v, l], i) => (
                <div key={i} className="text-center">
                  <div className="text-[13px] font-bold text-[#3be8ff]">{v}</div>
                  <div className="text-[8px] text-[#78aab4]/50 uppercase tracking-wider font-medium">{l}</div>
                </div>
              ))}
            </div>

            {/* Standard Auth Form */}
            <form onSubmit={handleStandardAuth} className="flex flex-col gap-3 mb-5">
              {!isLogin && (
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full bg-[#03181c]/50 border border-[#3be8ff]/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#3be8ff]/40 transition-colors"
                />
              )}
              <input
                type="email"
                name="email"
                placeholder="Email Address"
                value={formData.email}
                onChange={handleInputChange}
                required
                className="w-full bg-[#03181c]/50 border border-[#3be8ff]/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#3be8ff]/40 transition-colors"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full bg-[#03181c]/50 border border-[#3be8ff]/10 rounded-xl px-4 py-2.5 text-sm text-white placeholder-white/30 focus:outline-none focus:border-[#3be8ff]/40 transition-colors"
              />

              {errorMsg && (
                <p className="text-red-400 text-xs text-center">{errorMsg}</p>
              )}

              <motion.button
                whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={loading}
                className="w-full py-2.5 rounded-xl bg-gradient-to-r from-[#3be8ff] to-[#0ab5d4] text-[#051c20] font-bold text-sm cursor-pointer shadow-[0_4px_15px_rgba(59,232,255,0.2)] disabled:opacity-70 mt-1"
              >
                {loading ? "Please wait..." : isLogin ? "Login" : "Sign Up"}
              </motion.button>
            </form>

            <div className="flex items-center gap-3 mb-5">
              <div className="flex-1 h-[1px] bg-[#3be8ff]/10"></div>
              <span className="text-[10px] text-[#64919b] uppercase tracking-widest font-semibold">OR</span>
              <div className="flex-1 h-[1px] bg-[#3be8ff]/10"></div>
            </div>

            {/* Google button */}
            <motion.button
              onClick={handleGoogleLogin}
              whileHover={{ y: -1, scale: 1.01 }} whileTap={{ scale: 0.98 }}
              className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-xl bg-white/5 border border-white/10 text-[#d4f5fa] font-medium text-[13px] cursor-pointer hover:bg-white/10 hover:border-white/20 transition-all"
            >
              <FcGoogle size={17} /> Continue with Google
            </motion.button>

            <p className="text-[11px] text-[#64919b]/60 mt-5 text-center">
              {isLogin ? "Don't have an account? " : "Already have an account? "}
              <span 
                onClick={() => {
                  setIsLogin(!isLogin);
                  setErrorMsg("");
                  setFormData({ name: "", email: "", password: "" });
                }}
                className="text-[#3be8ff]/80 cursor-pointer hover:text-[#3be8ff] hover:underline transition-colors"
              >
                {isLogin ? "Sign up" : "Login"}
              </span>
            </p>

          </div>
        </motion.div>

      </motion.div>
    </motion.div>
  );
}

export default Auth;