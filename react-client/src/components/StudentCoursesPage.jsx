// src/components/StudentCoursesPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { COURSES_BY_STUDENT, STUDENTS } from "../graphql.js";
import {
    Container,
    Card,
    Table,
    Spinner,
    Alert,
    Button,
} from "react-bootstrap";

const StudentCoursesPage = () => {
    const { studentId } = useParams();

    const { data: studentsData } = useQuery(STUDENTS);
    const { data, loading, error } = useQuery(COURSES_BY_STUDENT, {
        variables: { studentId },
    });

    const student = studentsData?.students?.find((s) => s.id === studentId);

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

    const courses = data?.coursesByStudent || [];

    return (
        <Container>
            <Card>
                <Card.Body>
                    <Card.Title>
                        Courses for{" "}
                        {student
                            ? `${student.firstName} ${student.lastName} (${student.studentNumber})`
                            : "Selected Student"}
                    </Card.Title>
                    <Button
                        as={Link}
                        to="/students"
                        variant="secondary"
                        size="sm"
                        className="mb-3"
                    >
                        ← Back to Students
                    </Button>

                    {courses.length === 0 ? (
                        <p>This student is not enrolled in any courses.</p>
                    ) : (
                        <Table striped bordered hover size="sm">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Name</th>
                                    <th>Semester</th>
                                    <th>Section</th>
                                </tr>
                            </thead>
                            <tbody>
                                {courses.map((c) => (
                                    <tr key={c.id}>
                                        <td>{c.courseCode}</td>
                                        <td>{c.courseName}</td>
                                        <td>{c.semester}</td>
                                        <td>{c.section}</td>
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

export default StudentCoursesPage;
