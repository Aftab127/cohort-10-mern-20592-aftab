
// import React, { useState } from "react";
// import {
//   NotebookPen,
//   UserRound,
//   Mail,
//   LockKeyhole,
//   Eye,
//   EyeOff,
//   ArrowRight,
//   CheckCircle2,
// } from "lucide-react";

// const Register = () => {
//   const [showPassword, setShowPassword] = useState(false);
//   const [showConfirmPassword, setShowConfirmPassword] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log("Registration form submitted");
//   };

//   return (
//     <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-2">

//       {/* MAIN CARD */}
//       <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden">

//         {/* LEFT SECTION - BRANDING */}
//         <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-900 p-7 text-white">

//           <div>
//             <div className="flex items-center gap-3">
//               <div className="bg-indigo-500 p-2 rounded-xl">
//                 <NotebookPen size={23} />
//               </div>

//               <h1 className="text-xl font-bold tracking-tight">
//                 NoteSpace
//               </h1>
//             </div>

//             <div className="mt-6">
//               <h2 className="text-4xl font-bold leading-tight">
//                 Organize your thoughts.
//                 <span className="text-indigo-400">
//                   {" "}Simplify your life.
//                 </span>
//               </h2>

//               <p className="mt-3 text-slate-300 text-sm leading-6 max-w-md">
//                 Your ideas deserve a better place. Create, organize,
//                 and manage all your notes in one secure workspace.
//               </p>
//             </div>

//             <div className="mt-5 space-y-3">
//               {[
//                 "Keep all your notes in one place",
//                 "Access your personal workspace",
//                 "Stay organized and productive",
//               ].map((item, index) => (
//                 <div key={index} className="flex items-center gap-3">
//                   <CheckCircle2
//                     size={18}
//                     className="text-indigo-400 shrink-0"
//                   />

//                   <p className="text-slate-300 text-sm">
//                     {item}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>

//           <div className="border-t border-white/10 pt-3 mt-4">
//             <p className="text-xs text-slate-400">
//               Your ideas. Your space. Your productivity.
//             </p>
//           </div>

//         </div>

//         {/* RIGHT SECTION - REGISTRATION FORM */}
//         <div className="flex flex-col justify-center px-8 py-3 sm:px-12 lg:px-14">

//           <div className="max-w-md w-full mx-auto">

//             {/* MOBILE BRANDING */}
//             <div className="flex lg:hidden items-center justify-center gap-3 mb-4">
//               <div className="bg-indigo-600 p-2 rounded-xl text-white">
//                 <NotebookPen size={22} />
//               </div>

//               <h1 className="text-xl font-bold text-slate-900">
//                 NoteSpace
//               </h1>
//             </div>

//             {/* FORM HEADER */}
//             <div className="mb-3">
//               <p className="text-xs font-semibold text-indigo-600 mb-1">
//                 GET STARTED FOR FREE
//               </p>

//               <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
//                 Create your account
//               </h2>

//               <p className="text-slate-500 mt-0.5 text-xs leading-5">
//                 Join NoteSpace and start organizing your thoughts today.
//               </p>
//             </div>

//             {/* REGISTRATION FORM */}
//             <form onSubmit={handleSubmit} className="space-y-2">

//               {/* FULL NAME */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-0.5">
//                   Full Name
//                 </label>

//                 <div className="relative">
//                   <UserRound
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />

//                   <input
//                     type="text"
//                     name="name"
//                     placeholder="Enter your full name"
//                     required
//                     autoComplete="name"
//                     className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
//                   />
//                 </div>
//               </div>

//               {/* EMAIL */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-0.5">
//                   Email Address
//                 </label>

//                 <div className="relative">
//                   <Mail
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />

//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Enter your email address"
//                     required
//                     autoComplete="email"
//                     className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
//                   />
//                 </div>
//               </div>

//               {/* PASSWORD */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-0.5">
//                   Password
//                 </label>

//                 <div className="relative">
//                   <LockKeyhole
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />

//                   <input
//                     type={showPassword ? "text" : "password"}
//                     name="password"
//                     placeholder="Create a password"
//                     required
//                     autoComplete="new-password"
//                     className="w-full pl-10 pr-10 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
//                   />

//                   <button
//                     type="button"
//                     onClick={() => setShowPassword(!showPassword)}
//                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
//                     aria-label={showPassword ? "Hide password" : "Show password"}
//                   >
//                     {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </div>
//               </div>

//               {/* CONFIRM PASSWORD */}
//               <div>
//                 <label className="block text-sm font-semibold text-slate-700 mb-0.5">
//                   Confirm Password
//                 </label>

//                 <div className="relative">
//                   <LockKeyhole
//                     size={17}
//                     className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
//                   />

//                   <input
//                     type={showConfirmPassword ? "text" : "password"}
//                     name="confirmPassword"
//                     placeholder="Confirm your password"
//                     required
//                     autoComplete="new-password"
//                     className="w-full pl-10 pr-10 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
//                   />

//                   <button
//                     type="button"
//                     onClick={() =>
//                       setShowConfirmPassword(!showConfirmPassword)
//                     }
//                     className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
//                     aria-label={
//                       showConfirmPassword
//                         ? "Hide confirm password"
//                         : "Show confirm password"
//                     }
//                   >
//                     {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
//                   </button>
//                 </div>
//               </div>

//               {/* TERMS AND CONDITIONS */}
//               <div className="flex items-start gap-2.5 pt-1">
//                 <input
//                   type="checkbox"
//                   id="terms"
//                   required
//                   className="mt-1 h-4 w-4 rounded border-slate-300 accent-indigo-600 cursor-pointer"
//                 />

//                 <label
//                   htmlFor="terms"
//                   className="text-xs text-slate-500 leading-5 cursor-pointer"
//                 >
//                   I agree to the{" "}
//                   <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
//                     Terms of Service
//                   </a>{" "}
//                   and{" "}
//                   <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
//                     Privacy Policy
//                   </a>.
//                 </label>
//               </div>

//               {/* CREATE ACCOUNT BUTTON */}
//               <button
//                 type="submit"
//                 className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold py-2.5 rounded-lg transition-all duration-200 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 active:scale-[0.98]"
//               >
//                 Create Account
//                 <ArrowRight size={17} />
//               </button>

//             </form>

//             {/* LOGIN LINK */}
//             <div className="mt-3 text-center">
//               <p className="text-sm text-slate-500">
//                 Already have an account?{" "}
//                 <a
//                   href="/login"
//                   className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
//                 >
//                   Sign in
//                 </a>
//               </p>
//             </div>

//             {/* FOOTER */}
//             <div className="mt-3 pt-2 border-t border-slate-100 text-center">
//               <p className="text-xs text-slate-400">
//                 © {new Date().getFullYear()} NoteSpace. All rights reserved.
//               </p>
//             </div>

//           </div>
//         </div>

//       </div>
//     </div>
//   );
// };

// export default Register;

import React, { useState } from "react";

import {
  NotebookPen,
  UserRound,
  Mail,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";

import api from "../services/api"; 
import { Link } from "react-router-dom";

const Register = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Registration form state
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // API states
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  
  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
  
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  
    // Clear password mismatch error when either password field changes
    if (
      (name === "password" || name === "confirmPassword") &&
      error === "Passwords do not match."
    ) {
      setError("");
    }
  };
  

  // Handle registration
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    // Check password confirmation
    if (formData.password !== formData.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/register",
        formData
      );

      setSuccess(response.data.message);

      // Clear form after successful registration
      setFormData({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Registration failed. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center px-4 py-2">

      {/* MAIN CARD */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 bg-white rounded-3xl shadow-xl shadow-slate-200/60 overflow-hidden">

        {/* LEFT SECTION - BRANDING */}
        <div className="hidden lg:flex flex-col justify-between bg-gradient-to-br from-indigo-950 via-blue-950 to-slate-900 p-7 text-white">

          <div>
            <div className="flex items-center gap-3">
              <div className="bg-indigo-500 p-2 rounded-xl">
                <NotebookPen size={23} />
              </div>

              <h1 className="text-xl font-bold tracking-tight">
                NoteSpace
              </h1>
            </div>

            <div className="mt-6">
              <h2 className="text-4xl font-bold leading-tight">
                Organize your thoughts.
                <span className="text-indigo-400">
                  {" "}Simplify your life.
                </span>
              </h2>

              <p className="mt-3 text-slate-300 text-sm leading-6 max-w-md">
                Your ideas deserve a better place. Create, organize,
                and manage all your notes in one secure workspace.
              </p>
            </div>

            <div className="mt-5 space-y-3">
              {[
                "Keep all your notes in one place",
                "Access your personal workspace",
                "Stay organized and productive",
              ].map((item, index) => (
                <div key={index} className="flex items-center gap-3">
                  <CheckCircle2
                    size={18}
                    className="text-indigo-400 shrink-0"
                  />

                  <p className="text-slate-300 text-sm">
                    {item}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-white/10 pt-3 mt-4">
            <p className="text-xs text-slate-400">
              Your ideas. Your space. Your productivity.
            </p>
          </div>

        </div>

        {/* RIGHT SECTION - REGISTRATION FORM */}
        <div className="flex flex-col justify-center px-8 py-3 sm:px-12 lg:px-14">

          <div className="max-w-md w-full mx-auto">

            {/* MOBILE BRANDING */}
            <div className="flex lg:hidden items-center justify-center gap-3 mb-4">
              <div className="bg-indigo-600 p-2 rounded-xl text-white">
                <NotebookPen size={22} />
              </div>

              <h1 className="text-xl font-bold text-slate-900">
                NoteSpace
              </h1>
            </div>

            {/* FORM HEADER */}
            <div className="mb-3">
              <p className="text-xs font-semibold text-indigo-600 mb-1">
                GET STARTED FOR FREE
              </p>

              <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
                Create your account
              </h2>

              <p className="text-slate-500 mt-0.5 text-xs leading-5">
                Join NoteSpace and start organizing your thoughts today.
              </p>
            </div>

            {/* REGISTRATION FORM */}
            <form onSubmit={handleSubmit} className="space-y-2">

              {/* FULL NAME */}
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-slate-700 mb-0.5">
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    required
                    autoComplete="name"
                    minLength={2}
                    maxLength={100}
                    className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              </div>

              {/* EMAIL */}
              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-0.5">
                  Email Address
                </label>

                <div className="relative">
                  <Mail
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Enter your email address"
                    required
                    autoComplete="email"
                    className="w-full pl-10 pr-3 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />
                </div>
              </div>

              {/* PASSWORD */}
              <div>
                <label htmlFor="password" className="block text-sm font-semibold text-slate-700 mb-0.5">
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="Create a password"
                    required
                    minLength={8}
                    autoComplete="new-password"
                    className="w-full pl-10 pr-10 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-semibold text-slate-700 mb-0.5">
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={17}
                    className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                  />

                  <input
                    id="confirmPassword"
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    required
                    autoComplete="new-password"
                    className="w-full pl-10 pr-10 py-2 rounded-lg border border-slate-200 bg-slate-50/50 text-sm text-slate-800 placeholder:text-slate-400 outline-none transition-all focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10"
                  />

                  <button
                    type="button"
                    onClick={() =>
                      setShowConfirmPassword(!showConfirmPassword)
                    }
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-indigo-600 transition-colors"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                  >
                    {showConfirmPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                  </button>
                </div>
              </div>

              {/* TERMS AND CONDITIONS */}
              <div className="flex items-start gap-2.5 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  required
                  className="mt-1 h-4 w-4 rounded border-slate-300 accent-indigo-600 cursor-pointer"
                />


                <label className="text-xs text-slate-500 leading-5 cursor-pointer">
                  I agree to the{" "}
                  <Link
                    to="/terms"
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Terms of Service
                  </Link>{" "}
                  and{" "}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-indigo-600 hover:text-indigo-700"
                  >
                    Privacy Policy
                  </Link>
                </label>

                {/* <label
                  htmlFor="terms"
                  className="text-xs text-slate-500 leading-5 cursor-pointer"
                >
                  I agree to the{" "}
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
                    Terms of Service
                  </a>{" "}
                  and{" "}
                  <a href="#" className="font-semibold text-indigo-600 hover:text-indigo-700">
                    Privacy Policy
                  </a>.
                </label> */}
              </div>

              {/* ERROR MESSAGE */}
              {error && (
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 border border-red-200 px-3 py-2 text-sm text-red-600"
                >
                  {error}
                </div>
              )}

              {/* SUCCESS MESSAGE */}
              {success && (
                <div
                  role="status"
                  className="rounded-lg bg-green-50 border border-green-200 px-3 py-2 text-sm text-green-700"
                >
                  {success}
                </div>
              )}

              {/* CREATE ACCOUNT BUTTON */}
              <button
                type="submit"
                disabled={loading}
                className="w-full flex items-center justify-center gap-2 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white text-sm font-semibold py-2.5 rounded-lg transition-all duration-200 shadow-lg shadow-indigo-600/20 hover:shadow-indigo-600/30 active:scale-[0.98]"
              >
                {loading ? "Creating Account..." : "Create Account"}

                {!loading && <ArrowRight size={17} />}
              </button>

            </form>

            {/* LOGIN LINK */}
            <div className="mt-3 text-center">
              <p className="text-sm text-slate-500">
                Already have an account?{" "}
                <a
                  href=""
                  className="font-semibold text-indigo-600 hover:text-indigo-700 transition-colors"
                >
                  Sign in
                </a>
              </p>
            </div>

            {/* FOOTER */}
            <div className="mt-3 pt-2 border-t border-slate-100 text-center">
              <p className="text-xs text-slate-400">
                © {new Date().getFullYear()} NoteSpace. All rights reserved.
              </p>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Register;
