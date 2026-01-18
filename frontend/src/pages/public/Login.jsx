import { useNavigate } from "react-router-dom";
import { useAuth } from "../../hooks/useAuth";
import { LoginForm } from "@/components/login-form";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleSubmit = async (e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);
        const email = formData.get("email");
        const password = formData.get("password");

        const success = await login(email, password);

        if (success) {
            navigate("/dashboard");
        } else {
            alert("Invalid email or password");
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-background px-4">
            <div className="w-full max-w-5xl">
                <LoginForm onSubmit={handleSubmit} />
            </div>
        </div>
    );
};

export default Login;
