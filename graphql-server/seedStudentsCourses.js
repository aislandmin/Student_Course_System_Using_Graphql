// graphql-server/seedStudentsCourses.js
import mongooseConnect from "./config/mongoose.js";
import StudentModel from "./models/student.server.model.js";
import CourseModel from "./models/course.server.model.js";

const coursesData = [
    {
        courseCode: "COMP213",
        courseName: "Web Interface Design",
        section: "001",
        semester: "Winter 2026",
    },
    {
        courseCode: "COMP213",
        courseName: "Web Interface Design",
        section: "002",
        semester: "Winter 2026",
    },
    {
        courseCode: "COMP308",
        courseName: "Emerging Technologies",
        section: "001",
        semester: "Winter 2026",
    },
    {
        courseCode: "COMP125",
        courseName: "Gaming Development",
        section: "001",
        semester: "Winter 2026",
    },
    {
        courseCode: "COMP228",
        courseName: "Java Programming",
        section: "001",
        semester: "Winter 2026",
    },
    {
        courseCode: "COMP231",
        courseName: "Web Application Development",
        section: "001",
        semester: "Winter 2026",
    },
];

const studentsData = [
    {
        studentNumber: "300100001",
        password: "password123",
        firstName: "Alice",
        lastName: "Wong",
        address: "123 Main St",
        city: "Toronto",
        phoneNumber: "4161112222",
        email: "alice@example.com",
        program: "Software Engineering",
        enrollments: [
            { code: "COMP213", section: "001" },
            { code: "COMP308", section: "001" },
            { code: "COMP125", section: "001" },
        ],
    },
    {
        studentNumber: "300100002",
        password: "password123",
        firstName: "Bob",
        lastName: "Smith",
        address: "55 Park Ave",
        city: "Scarborough",
        phoneNumber: "6475551122",
        email: "bob@example.com",
        program: "AI Engineering",
        enrollments: [
            { code: "COMP213", section: "002" },
        ],
    },
    {
        studentNumber: "300100003",
        password: "password123",
        firstName: "Charlie",
        lastName: "Jones",
        address: "99 Young St",
        city: "North York",
        phoneNumber: "4165559876",
        email: "charlie@example.com",
        program: "Cyber Security",
        enrollments: [],
    },
];

async function seed() {
    try {
        console.log("Connecting to MongoDB...");
        await mongooseConnect();

        console.log("Clearing existing data...");
        await StudentModel.deleteMany({});
        await CourseModel.deleteMany({});

        console.log("Inserting courses...");
        const createdCourses = await CourseModel.insertMany(
            coursesData.map(c => ({
                ...c,
                courseCode: c.courseCode.toUpperCase().trim(),
                courseName: c.courseName.trim(),
                section: c.section.trim(),
                semester: c.semester.trim(),
            }))
        );
        console.log(`${createdCourses.length} courses inserted.`);

        console.log("Inserting students and enrolling in courses...");

        for (const s of studentsData) {
            // Find the ObjectIds for the requested enrollments
            const courseIds = s.enrollments.map(e => {
                const found = createdCourses.find(
                    c => c.courseCode === e.code && c.section === e.section
                );
                return found ? found._id : null;
            }).filter(id => id !== null);

            await StudentModel.create({
                studentNumber: s.studentNumber,
                password: s.password,
                firstName: s.firstName,
                lastName: s.lastName,
                address: s.address,
                city: s.city,
                phoneNumber: s.phoneNumber,
                email: s.email,
                program: s.program,
                courses: courseIds,
            });
            console.log(`Student ${s.firstName} ${s.lastName} created.`);
        }

        console.log("\nDatabase seeding completed successfully!");
    } catch (err) {
        console.error("Error while seeding database:", err);
    } finally {
        await CourseModel.db.close();
        console.log("MongoDB connection closed.");
        process.exit(0);
    }
}

seed();
