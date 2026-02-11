import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const ProtectedRoute = ({ children }) => {
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        fetch("http://localhost:4000/api/me", {
            credentials: "include"
        })
        .then(res => {
            if (!res.ok) {
                localStorage.removeItem('isLogged')
                navigate("/login");
            } else {
                setLoading(false);
            }
        })
        .catch(() => navigate("/login"));
    }, []);

    if (loading) return <p>Loading...</p>;

    return children;
};

export default ProtectedRoute;
