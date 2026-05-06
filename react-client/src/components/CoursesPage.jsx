// src/components/CoursesPage.jsx
import React, { useState } from "react";
import { useQuery } from "@apollo/client/react";
import { COURSES } from "../graphql.js";
import { Container, Card, Table, Spinner, Alert, Button, Form, InputGroup } from "react-bootstrap";
import { Link } from "react-router-dom";

const CoursesPage = () => {
    const { data, loading, error } = useQuery(COURSES);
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

    const courses = data?.courses || [];
    
    const filteredCourses = courses.filter((c) => {
        const search = searchTerm.toLowerCase();
        return (
            c.courseCode.toLowerCase().includes(search) ||
            c.courseName.toLowerCase().includes(search) ||
            c.semester.toLowerCase().includes(search) ||
            c.section.toLowerCase().includes(search)
        );
    });

    return (
        <Container>
            <Card>
                <Card.Body>
                    <div className="d-flex justify-content-between align-items-center mb-3">
                        <Card.Title className="mb-0">All Courses</Card.Title>
                        <InputGroup style={{ maxWidth: "300px" }}>
                            <Form.Control
                                placeholder="Search courses..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                            />
                        </InputGroup>
                    </div>
                    {filteredCourses.length === 0 ? (
                        <p className="mt-2">No courses found matching "{searchTerm}".</p>
                    ) : (
                        <Table striped bordered hover size="sm" className="mt-2">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Name</th>
                                    <th>Semester</th>
                                    <th>Section</th>
                                    <th>Students</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredCourses.map((c) => (
                                    <tr key={c.id}>
                                        <td>{c.courseCode}</td>
                                        <td>{c.courseName}</td>
                                        <td>{c.semester}</td>
                                        <td>{c.section}</td>
                                        <td>
                                            <Button
                                                as={Link}
                                                to={`/courses/${c.id}`}
                                                size="sm"
                                                variant="primary"
                                            >
                                                View Students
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

export default CoursesPage;
