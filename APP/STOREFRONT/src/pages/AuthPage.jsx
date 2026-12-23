
import AuthLayout from "../components/layout/AuthLayout"
import Authcard from "../components/layout/Authcard"
import { useNavigate, useParams } from "react-router-dom"

const AuthPage = () => {
  /*  const [mode , setMode] = useState("register");
   function handleModechange(nextMode){
       setMode(nextMode);
   } */
  const { type } = useParams();
  const navigate = useNavigate();

  if (type !== "login" && type !== "register") {
    return <navigate to="/auth/login" replace />;
  }
  const handleModeChange = (nextMode) => {
    // Updates the URL to /auth/login or /auth/register
    navigate(`/auth/${nextMode}`);
  };

  return (
    <AuthLayout onBackToStore={() => (window.location.href = "/")} onSupportClick={() => (window.location.href = "/support")}>
      <Authcard
        mode={type}
        onModeChange={handleModeChange}

      />
    </AuthLayout>

  )
}

export default AuthPage