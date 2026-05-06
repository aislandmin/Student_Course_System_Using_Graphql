// src/components/SignupPage.jsx
import React, { useState } from "react";
import { Container, Card, Form, Button, Alert, Row, Col } from "react-bootstrap";
import { useMutation } from "@apollo/client/react";
import { SIGNUP } from "../graphql.js";
import { useNavigate, Link } from "react-router-dom";
import { useNotification } from "../context/NotificationContext.jsx";
import { Eye, EyeOff } from "lucide-react";

const SignupPage = () => {
    const navigate = useNavigate();
    const { showNotification } = useNotification();
    const [showPassword, setShowPassword] = useState(false);
    const [form, setForm] = useState({
        studentNumber: "",
        password: "",
        firstName: "",
        lastName: "",
        address: "",
        city: "",
        phoneNumber: "",
        email: "",
        program: "",
    });

    const [signup, { loading }] = useMutation(SIGNUP);

    const handleChange = (e) => {
        setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await signup({ variables: { input: form } });
            showNotification("Account created successfully! Please login.", "success");
            navigate("/login");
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
            <Card style={{ width: "620px" }} className="shadow-sm">
                <Card.Body>
                    <h3 className="text-center mb-3">Student Signup</h3>

                    <Form onSubmit={handleSubmit}>
                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Student Number</Form.Label>
                                    <Form.Control
                                        name="studentNumber"
                                        value={form.studentNumber}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control
                                        type="email"
                                        name="email"
                                        value={form.email}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>First Name</Form.Label>
                                    <Form.Control
                                        name="firstName"
                                        value={form.firstName}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Last Name</Form.Label>
                                    <Form.Control
                                        name="lastName"
                                        value={form.lastName}
                                        onChange={handleChange}
                                        required
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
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
                                            onMouseEnter={(e) => (e.currentTarget.style.color = "#000")}
                                            onMouseLeave={(e) => (e.currentTarget.style.color = "#6c757d")}
                                            style={{
                                                position: "absolute",
                                                top: "50%",
                                                right: "12px",
                                                transform: "translateY(-50%)",
                                                cursor: "pointer",
                                                color: "#6c757d",
                                                transition: "color 0.2s ease"
                                            }}
                                        >
                                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                                        </span>
                                    </div>
                                    {/* <Form.Control
                                        type="password"
                                        name="password"
                                        value={form.password}
                                        onChange={handleChange}
                                        required
                                    /> */}
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Program</Form.Label>
                                    <Form.Control
                                        name="program"
                                        value={form.program}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Row>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>City</Form.Label>
                                    <Form.Control
                                        name="city"
                                        value={form.city}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                            <Col md={6}>
                                <Form.Group className="mb-3">
                                    <Form.Label>Phone Number</Form.Label>
                                    <Form.Control
                                        name="phoneNumber"
                                        value={form.phoneNumber}
                                        onChange={handleChange}
                                    />
                                </Form.Group>
                            </Col>
                        </Row>

                        <Form.Group className="mb-3">
                            <Form.Label>Address</Form.Label>
                            <Form.Control
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                            />
                        </Form.Group>

                        <Button type="submit" className="w-100" disabled={loading}>
                            {loading ? "Creating account..." : "Sign Up"}
                        </Button>
                    </Form>

                    <div className="text-center mt-3">
                        <small>
                            Already have an account? <Link to="/login">Login</Link>
                        </small>
                    </div>
                </Card.Body>
            </Card>
        </Container>
    );
};

export default SignupPage;
