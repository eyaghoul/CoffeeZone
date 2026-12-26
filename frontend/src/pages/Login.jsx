import {useState} from "react";
import {Link , useNavigate} from "react-router-dom";
import {useDispatch , useSelector} from "react-redux";
import {loginUser} from "../redux/AuthSlice";
import "../styles/Auth.css";
function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();
const { loading, error } = useSelector((state) => state.auth);    const [email , setEmail] = useState("");
    const [password , setPassword] = useState("");
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const result = await dispatch(loginUser({email , password})).unwrap();
            if (result.user.role === "admin"){
                navigate("/admin");
            }else{
            navigate("/");
            }
        } catch (err) {
            console.error("Login failed:", err);
        }
    };
    return (
        <div className="auth-page">
            <form className="auth-form" onSubmit={handleSubmit}>
                <h1>Welcome Back </h1>
                <p>Login to your CoffeeZone account.</p>
                {error && <p className="auth-error">{error}</p>}
                <input
                    type="email"
                    placeholder="Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />
                <input
                    type="password"
                    placeholder="Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />
                <button type="submit" disabled={loading}>
                    {loading ? "Logging in..." : "Login"}
                </button>
                <p>Don't have an account? <Link to="/register">Sign up</Link></p>
            </form>
        </div>
    );
}

export default Login;