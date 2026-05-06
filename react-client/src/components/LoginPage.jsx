// src/components/LoginPage.jsx
import React, { useState } from "react";
import { Container, Card, Form, Button, Alert } from "react-bootstrap";
import { useMutation } from "@apollo/client/react";
import { LOGIN, IS_LOGGED_IN } from "../graphql.js";
import { useNavigate, Link } from "react-router-dom";
import client from "../apolloClient.js";
import { useAuth } from "../context/AuthContext.jsx";
import { useNotification } from "../context/NotificationContext.jsx";
import { Eye, EyeOff } from "lucide-react";

const LoginPage = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const { showNotification } = useNotification();
    const [form, setForm] = useState({ studentNumber: "", password: "" });
    const [showPassword, setShowPassword] = useState(false);

    const [loginMutation, { loading }] = useMutation(LOGIN);

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const { data } = await loginMutation({ variables: { input: form } });
            if (data?.login) {
                await login();
                navigate("/dashboard");
            } else {
                showNotification("Invalid student number or password", "danger");
            }
        } catch (err) {
            showNotification(err.message, "danger");
        }
    };

    return (
        <Container
            fluid
            className="d-flex justify-content-center align-items-center bg-light"
            style={{ minHeight: "100vh" }}
        >
            <Card style={{ width: "380px" }} className="shadow-sm">
                <Card.Body>
                    <h3 className="text-center mb-3">Student Login</h3>

                    <Form onSubmit={handleSubmit}>
                        <Form.Group className="mb-3">
                            <Form.Label>Student Number</Form.Label>
                            <Form.Control
                                name="studentNumber"
                                value={form.studentNumber}
                                onChange={handleChange}
                                required
                            />
                        </Form.Group>

                        <Form.Group className="mb-3">
                            <Form.Label>Password</Form.Label>
                            <div className="position-relative">
                                <Form.Control
                                    type={showPassword ? "text" : "password"}
                                    name="password"
                                    value={form.password}
                                    onChange={handleChange}
                                    required
                                    style={{ paddingRight: "40px" }}
                                />

                                <span
                                    onClick={() => setShowPassword(!showPassword)}
                                    style={{
                                        position: "absolute",
                                        top: "50%",
                                        right: "12px",
                                        transform: "translateY(-50%)",
                                        cursor: "pointer",
                                        color: "#6c757d"
                                    }}
                                >
                                    {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                </span>
                            </div>
                        </Form.Group>

                        <Button type="submit" className="w-100" disabled={loading}>
                            {loading ? "Logging in..." : "Login"}
                        </Button>
                    </Form>

                    <div className="text-center mt-3">
                        <small>
                            No account? <Link to="/signup">Sign up</Link>
                        </small>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default LoginPage;
