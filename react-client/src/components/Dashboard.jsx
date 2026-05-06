// src/components/Dashboard.jsx
import React, { useState } from "react";
import { useQuery, useMutation } from "@apollo/client/react";
import {
    ME,
    MY_COURSES,
    COURSES,
    ADD_COURSE_TO_ME,
    UPDATE_MY_COURSE,
    DROP_MY_COURSE,
} from "../graphql.js";
import { useNotification } from "../context/NotificationContext.jsx";
import {
    Container,
    Card,
    Table,
    Row,
    Col,
    Form,
    Button,
    Modal,
} from "react-bootstrap";

const Dashboard = () => {
    const { data: meData } = useQuery(ME);
    const { data: myCoursesData } = useQuery(MY_COURSES);
    const { data: coursesData } = useQuery(COURSES);
    const { showNotification } = useNotification();

    const [selectedCourseId, setSelectedCourseId] = useState("");
    const [sectionUpdate, setSectionUpdate] = useState({});
    const [editingCourseId, setEditingCourseId] = useState(null);

    // Modal state
    const [showDropModal, setShowDropModal] = useState(false);
    const [courseToDrop, setCourseToDrop] = useState(null);

    const [addCourseToMe, { loading: adding }] = useMutation(ADD_COURSE_TO_ME, {
        update(cache, { data: { addCourseToMe } }) {
            cache.writeQuery({
                query: MY_COURSES,
                data: { myCourses: addCourseToMe.courses },
            });
        },
        onCompleted: () => {
            showNotification("Course added successfully!", "success");
        },
        onError: (err) => {
            showNotification(err.message, "danger");
        }
    });
    const [updateMyCourse] = useMutation(UPDATE_MY_COURSE, {
        update(cache, { data: { updateMyCourse } }) {
            cache.writeQuery({
                query: MY_COURSES,
                data: { myCourses: updateMyCourse.courses },
            });
        },
        onCompleted: () => {
            showNotification("Course updated successfully!", "success");
        },
        onError: (err) => {
            showNotification(err.message, "danger");
        }
    });
    const [dropMyCourse] = useMutation(DROP_MY_COURSE, {
        update(cache, { data: { dropMyCourse } }) {
            cache.writeQuery({
                query: MY_COURSES,
                data: { myCourses: dropMyCourse.courses },
            });
        },
        onCompleted: () => {
            showNotification("Course dropped successfully!", "success");
            setShowDropModal(false);
            setCourseToDrop(null);
        },
        onError: (err) => {
            showNotification(err.message, "danger");
            setShowDropModal(false);
        }
    });

    const me = meData?.me;
    const myCourses = myCoursesData?.myCourses || [];
    const allCourses = coursesData?.courses || [];

    const getSectionOptionsForCourse = (course) => {
        // find all courses with the same code and semester
        const matches = allCourses.filter(
            (c) =>
                c.courseCode === course.courseCode &&
                c.semester === course.semester
        );

        // get unique sections
        const uniqueSections = Array.from(
            new Set(matches.map((c) => c.section))
        );

        return uniqueSections;
    };

    const handleAddCourse = async (e) => {
        e.preventDefault();
        const selected = allCourses.find((c) => c.id === selectedCourseId);
        if (!selected) return;

        try {
            await addCourseToMe({
                variables: {
                    course: {
                        courseCode: selected.courseCode,
                        courseName: selected.courseName,
                        section: selected.section,
                        semester: selected.semester,
                    },
                },
            });
            setSelectedCourseId("");
        } catch (err) {
            // Error handled by useMutation onError
        }
    };

    const confirmDrop = (course) => {
        setCourseToDrop(course);
        setShowDropModal(true);
    };

    const handleDrop = async () => {
        if (!courseToDrop) return;
        try {
            await dropMyCourse({ variables: { courseId: courseToDrop.id } });
        } catch (err) {
            // Error handled by useMutation onError
        }
    };

    const handleSectionChange = (courseId, value) => {
        setSectionUpdate((prev) => ({ ...prev, [courseId]: value }));
    };

    const handleUpdateSection = async (courseId) => {
        const newSection = sectionUpdate[courseId];
        if (!newSection) {
            showNotification("Please enter a new section.", "warning");
            return;
        }
        try {
            await updateMyCourse({
                variables: {
                    courseId,
                    updates: { section: newSection },
                },
            });
        } catch (err) {
            // Error handled by useMutation onError
        }
    };

    return (
        <Container>
            <h2 className="mb-4">Dashboard</h2>

            {me && (
                <Card className="mb-3">
                    <Card.Body>
                        <Card.Title className="mb-3">
                            Welcome, {me.firstName} {me.lastName}
                        </Card.Title>
                        <Row>
                            <Col md={6}>
                                <p>
                                    <strong>Student #:</strong> {me.studentNumber}
                                </p>
                                <p>
                                    <strong>Email:</strong> {me.email}
                                </p>
                            </Col>
                            <Col md={6}>
                                <p>
                                    <strong>Program:</strong> {me.program || "N/A"}
                                </p>
                                <p>
                                    <strong>City:</strong> {me.city || "N/A"}
                                </p>
                            </Col>
                        </Row>
                    </Card.Body>
                </Card>
            )}

            <Card className="mb-3">
                <Card.Body>
                    <Card.Title>Add Course</Card.Title>
                    <Form
                        className="d-flex gap-2 align-items-center mt-2"
                        onSubmit={handleAddCourse}
                    >
                        <Form.Select
                            className="flex-grow-1"
                            value={selectedCourseId}
                            onChange={(e) => setSelectedCourseId(e.target.value)}
                            required
                        >
                            <option value="">Select a course...</option>
                            {allCourses.map((c) => (
                                <option key={c.id} value={c.id}>
                                    {c.courseCode} {c.courseName} ({c.semester} - Sec {c.section})
                                </option>
                            ))}
                        </Form.Select>

                        <Button
                            type="submit"
                            disabled={adding}
                            className="flex-shrink-0"
                            style={{ minWidth: "150px" }}
                        >
                            {adding ? "Adding..." : "Add Course"}
                        </Button>
                    </Form>
                </Card.Body>
            </Card>

            <Card className="mb-3">
                <Card.Body>
                    <Card.Title>My Courses</Card.Title>
                    {myCourses.length === 0 ? (
                        <p className="mt-2">You are not enrolled in any courses yet.</p>
                    ) : (
                        <Table striped bordered hover size="sm" className="mt-2">
                            <thead>
                                <tr>
                                    <th>Code</th>
                                    <th>Name</th>
                                    <th>Semester</th>
                                    <th>Section</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {myCourses.map((c) => (
                                    <tr key={c.id}>
                                        <td style={{ whiteSpace: "nowrap", width: "10%" }}>
                                            {c.courseCode}
                                        </td>
                                        <td>{c.courseName}</td>
                                        <td>{c.semester}</td>
                                        <td style={{ whiteSpace: "nowrap", width: "25%" }}>
                                            <div
                                                className="d-flex align-items-center gap-2"
                                                style={{ maxWidth: "260px" }}   // responsive cap
                                            >
                                                {editingCourseId === c.id ? (
                                                    <>
                                                        <Form.Select
                                                            size="sm"
                                                            style={{ flexBasis: "90px", flexShrink: 0 }}
                                                            value={sectionUpdate[c.id] ?? c.section}
                                                            onChange={(e) => handleSectionChange(c.id, e.target.value)}
                                                        >
                                                            {getSectionOptionsForCourse(c).map((sec) => (
                                                                <option key={sec} value={sec}>{sec}</option>
                                                            ))}
                                                        </Form.Select>

                                                        <Button
                                                            size="sm"
                                                            variant="success"
                                                            style={{ flexShrink: 0 }}
                                                            onClick={async () => {
                                                                await handleUpdateSection(c.id);   // send mutation
                                                                setEditingCourseId(null);          // exit edit mode
                                                            }}
                                                        >
                                                            Save
                                                        </Button>

                                                        <Button
                                                            size="sm"
                                                            variant="outline-secondary"
                                                            style={{ flexShrink: 0 }}
                                                            onClick={() => {
                                                                setEditingCourseId(null);          // exit edit mode
                                                                setSectionUpdate((prev) => {       // optional: clear temp value
                                                                    const copy = { ...prev };
                                                                    delete copy[c.id];
                                                                    return copy;
                                                                });
                                                            }}
                                                        >
                                                            Cancel
                                                        </Button>
                                                    </>
                                                ) : (
                                                    <>
                                                        <span style={{ flexShrink: 0 }}>{c.section}</span>
                                                        <Button
                                                            size="sm"
                                                            variant="secondary"
                                                            style={{ flexShrink: 0 }}
                                                            onClick={() => {
                                                                setEditingCourseId(c.id);
                                                                setSectionUpdate(prev => ({ ...prev, [c.id]: c.section }));
                                                            }}
                                                        >
                                                            Change
                                                        </Button>
                                                    </>
                                                )}
                                            </div>
                                        </td>
                                        <td>
                                            <Button
                                                size="sm"
                                                variant="danger"
                                                onClick={() => confirmDrop(c)}
                                            >
                                                Drop
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </Table>
                    )}
                </Card.Body>
            </Card>

            {/* Drop Course Confirmation Modal */}
            <Modal show={showDropModal} onHide={() => setShowDropModal(false)} centered>
                <Modal.Header closeButton>
                    <Modal.Title>Confirm Drop Course</Modal.Title>
                </Modal.Header>
                <Modal.Body>
                    {courseToDrop && (
                        <p>
                            Are you sure you want to drop{" "}
                            <strong>
                                {courseToDrop.courseCode}: {courseToDrop.courseName}
                            </strong>
                            ? This action cannot be undone.
                        </p>
                    )}
                </Modal.Body>
                <Modal.Footer>
                    <Button variant="secondary" onClick={() => setShowDropModal(false)}>
                        Cancel
                    </Button>
                    <Button variant="danger" onClick={handleDrop}>
                        Drop Course
                    </Button>
                </Modal.Footer>
            </Modal>
        </Container>
    );
};

export default Dashboard;
