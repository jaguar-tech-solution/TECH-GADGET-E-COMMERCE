import { loginSchema } from "./signupSchema"
import { useAuth } from "../Context/AuthContext";
import { useNavigate, useLocation, Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState } from "react";
import {zodResolver} from '@hookform/resolvers/zod';
import {Mail, Lock, Eye , EyeOff, AlertCircle, Loader2 , LogIn} from 'lucide-react'


const inputClass =
  "w-full pl-10 pr-md py-sm rounded-md border border-border bg-surface text-ink";
const iconClass =
  "w-4 h-4 text-ink-secondary absolute left-md top-1/2 -translate-y-1/2 pointer-events-none";
const eyeBtnClass =
  "w-10 h-10 flex items-center justify-center text-ink-secondary hover:text-ink absolute right-1 top-1/2 -translate-y-1/2 rounded-sm focus-visible:outline-2 focus-visible:outline-focus-ring";



function Login() {
  const login = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.from || "/"

  const [showPassword, setShowPassword] = useState(false);
  const [ServerMsg, setServerMsg] = useState(null);

  /* 
   pulling function to connect an input to the form + register validation
   object to validate errors keyed 
  */
  const {
    register,
    handleSubmit,
    formState:{errors, isSubmitting},

  } = useForm({
    resolver: zodResolver(loginSchema),
    mode: 'onTouched',
    defaultValues:{email: "", password:""}, 

  });
  
  const onSubmit = async(data) =>{
    setServerMsg(null);

    try {
      await login({email :data.email, password:data.password});

      navigate(redirectTo, {replace: true});
    } catch (error) {
      setServerMsg(error.message);
      
    }
  }
  return (
   <form 
      noValidate
      className="space-y-lg"
     onSubmit={handleSubmit(onSubmit)}
     onChange={() => ServerMsg && setServerMsg(null)}

    >
      {/* email */}
      <div>
        <label htmlFor="login-email" className="block text-label font-semibold text-ink mb-xs" >
          Email
        </label>

        <div className="relative">
          <Mail className={iconClass}/>
          <input type="email"
            id="login-email"
            autoComplete="email"
            placeholder="michael@gmail.com"
            {...register("email")}
            className= {inputClass}
          />

        </div>
        {errors.email && <FieldError message={errors.email.message}/>}
      </div>
     {/* password */}
     <div>

      <div className="flex items-center justify-between mb-xs">
          <label htmlFor="login-password" className="text-label font-semibold text-ink">
            Password
          </label>

          <Link
            to="/forgot-password"
            className="text-label font-semibold text-ink-link hover:underline"
          >
            Forgot password?
          </Link>
          </div>
          <div className="relative">
            <Lock className={iconClass} aria-hidden = "true"/>
            <input type={showPassword ? "text" : "password"} 
              id="login-password"
              autoComplete="current-password"
              placeholder="........"
              aria-invalid = {!!errors.password}
              {...register("password")}
              className={inputClass}
            
            />
            <button 
             type="button"
             onClick={() => setShowPassword((v) => !v)}
             aria-label={showPassword ? "Hide password" : "Show password"}
             className={eyeBtnClass}
            >
              {showPassword ? <EyeOff className="w-4 h-4"/> : <Eye className="w-4 h-4"/>}

            </button>
          </div>
{errors.password && <FieldError message={errors.password.message}/>}


     </div>
{/* server error */}
 {ServerMsg && <FieldError message={ServerMsg}/>}

  <button
        type="submit"
        disabled={isSubmitting}
        className="w-full min-h-touch-min px-xl py-md rounded-md bg-action-primary-bg hover:bg-action-primary-hover active:bg-action-primary-active text-action-primary-text text-button font-semibold inline-flex items-center justify-center gap-sm shadow-sm transition-colors duration-fast disabled:bg-action-disabled-bg disabled:text-action-disabled-text disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" aria-hidden="true" />
            <span>Signing in...</span>
          </>
        ) : (
          <>
            <LogIn className="w-4 h-4" aria-hidden="true" />
            <span>Sign In</span>
          </>
        )}
      </button>

      <p className="text-label text-ink-secondary text-center">
        No account?{" "}
        <Link to="/signup" className="text-ink-link hover:underline font-medium">
          Sign up
        </Link>
      </p>



   </form>
  )
}
function FieldError({ message }) {
  return (
    <p role="alert" className="mt-xs inline-flex items-center gap-xs text-label text-status-error-text font-medium">
      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>{message}</span>
    </p>
  );
}

export default Login