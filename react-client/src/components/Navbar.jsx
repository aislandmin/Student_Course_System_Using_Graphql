// src/components/Navbar.jsx
import React from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Link, useNavigate } from "react-router-dom";
import { useMutation } from "@apollo/client/react";
import { LOGOUT, IS_LOGGED_IN } from "../graphql.js";
import client from "../apolloClient.js";

import { useAuth } from "../context/AuthContext.jsx";

const AppNavbar = () => {
    const navigate = useNavigate();
    const { logout: contextLogout } = useAuth();
    const [logout] = useMutation(LOGOUT);

    const handleLogout = async () => {
        try {
            await logout();
            await contextLogout();
            navigate("/login");
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <Navbar bg="dark" variant="dark" expand="lg" className="mb-4">
            <Container>
                <Navbar.Brand as={Link} to="/dashboard">
                    Student Course System
                </Navbar.Brand>
                <Navbar.Toggle aria-controls="main-navbar" />
                <Navbar.Collapse id="main-navbar">
                    <Nav className="me-auto">
                        <Nav.Link as={Link} to="/dashboard">
                            Dashboard
                        </Nav.Link>
                        <Nav.Link as={Link} to="/courses">
                            Courses
                        </Nav.Link>
                        <Nav.Link as={Link} to="/students">
                            Students
                        </Nav.Link>
                    </Nav>
                    <Button variant="outline-light" size="sm" onClick={handleLogout}>
                        Logout
                    </Button>
                </Navbar.Collapse>
            </Container>
        </Navbar>
    );
};

export default AppNavbar;