// src/components/StudentsPage.jsx
import React, { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { STUDENTS } from "../graphql.js";
import { Container, Card, Table, Spinner, Alert, Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";

const StudentsPage = () => {
    const { data, loading, error } = useQuery(STUDENTS);
    const [searchTerm, setSearchTerm] = useState("");

    if (loading)
        return (
            <Container className="mt-5 text-center">
                <Spinner animation="border" />
            </Container>
        );

    if (error)
        return (
            <Container className="mt-5">
                <Alert variant="danger">Error: {error.message}</Alert>
            </Container>
        );

    const students = data?.students || [];

    const filteredStudents = students.filter((s) => {
        const search = searchTerm.toLowerCase();
        return (
            s.studentNumber.toLowerCase().includes(search) ||
            s.firstName.toLowerCase().includes(search) ||
            s.lastName.toLowerCase().includes(search) ||
            s.email.toLowerCase().includes(search) ||
            s.program.toLowerCase().includes(search)
        );
    });

    return (
        <Container>
            <Card>
                <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <Card.Title className="mb-0">All Students</Card.Title>
                        <InputGroup style={{ maxWidth: "300px" }}>
                            <Form.Control
                                placeholder="Search students..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </div>
                    {filteredStudents.length === 0 ? (
                        <p className="mt-2">No students found matching "{searchTerm}".</p>
                    ) : (
                        <Table striped bordered hover size="sm" className="mt-2">
                            <thead>
                                <tr>
                                    <th>Student #</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Program</th>
                                    <th>Courses</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredStudents.map((s) => (
                                    <tr key={s.id}>
                                        <td>{s.studentNumber}</td>
                                        <td>
                                            {s.firstName} {s.lastName}
                                        </td>
                                        <td>{s.email}</td>
                                        <td>{s.program}</td>
                                        <td>
                                            <Button
                                                as={Link}
                                                to={`/students/${s.id}/courses`}
                                                size="sm"
                                                variant="primary"
                                            >
                                                View Courses
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>
        </Container>
    );
};

export default StudentsPage;
