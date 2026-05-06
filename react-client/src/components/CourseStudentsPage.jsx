// src/components/CourseStudentsPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";
import { useQuery } from "@apollo/client/react";
import { STUDENTS_BY_COURSE, COURSES } from "../graphql.js";
import {
    Container,
    Card,
    Table,
    Spinner,
    Alert,
    Button,
} from "react-bootstrap";

const CourseStudentsPage = () => {
    const { courseId } = useParams();

    const { data: coursesData } = useQuery(COURSES);
    const { data, loading, error } = useQuery(STUDENTS_BY_COURSE, {
        variables: { courseId },
        fetchPolicy: "network-only",   // force fresh data each time
        nextFetchPolicy: "cache-first",         // Subsequent re-renders use cache
        notifyOnNetworkStatusChange: true,      // Ensure spinner shows on every entry
    });

    const course = coursesData?.courses?.find((c) => c.id === courseId);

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

    const students = data?.studentsByCourse || [];

    return (
        <Container>
            <Card>
                <Card.Body>
                    <Card.Title>
                        Students in{" "}
                        {course
                            ? `${course.courseCode} ${course.courseName} (${course.semester} - Sec ${course.section})`
                            : "Selected Course"}
                    </Card.Title>
                    <Button
                        as={Link}
                        to="/courses"
                        variant="secondary"
                        size="sm"
                        className="mb-3"
                    >
                        ← Back to Courses
                    </Button>

                    {students.length === 0 ? (
                        <p>No students enrolled in this course.</p>
                    ) : (
                        <Table striped bordered hover size="sm">
                            <thead>
                                <tr>
                                    <th>Student #</th>
                                    <th>Name</th>
                                    <th>Email</th>
                                    <th>Program</th>
                                </tr>
                            </thead>
                            <tbody>
                                {students.map((s) => (
                                    <tr key={s.id}>
                                        <td>{s.studentNumber}</td>
                                        <td>
                                            {s.firstName} {s.lastName}
                                        </td>
                                        <td>{s.email}</td>
                                        <td>{s.program}</td>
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

export default CourseStudentsPage;
