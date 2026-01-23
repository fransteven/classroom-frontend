import { Subject } from "@/types";

export const DEPARTMENTS = ['CS','Math','English']
export const DEPARTMENT_OPTIONS = DEPARTMENTS.map((dept)=>({
    value:dept,
    lable:dept
}))

// Mock subject data for three university courses
export const MOCK_SUBJECTS: Subject[] = [
    {
      id: 1,
      code: "CS101",
      name: "Introduction to Computer Science",
      department: "CS",
      description: "An introductory course covering fundamental concepts of computer science including algorithms, data structures, and programming paradigms. Students will learn problem-solving techniques and basic programming skills.",
      createdAt: new Date("2024-01-15")
    },
    {
      id: 2,
      code: "MATH201",
      name: "Calculus II",
      department: "Math",
      description: "Advanced calculus topics including integration techniques, sequences, series, and differential equations. This course builds upon Calculus I and prepares students for higher-level mathematics courses.",
      createdAt: new Date("2024-01-20")
    },
    {
      id: 3,
      code: "ENG150",
      name: "World Literature",
      department: "English",
      description: "A survey of major literary works from around the world, exploring diverse cultures and perspectives through novels, poetry, and drama. Students will develop critical reading and analytical writing skills.",
      createdAt: new Date("2024-01-18")
    }
  ];
