interface EducationListData {
  title: string;
  educations: EducationData[];
}

interface EducationCourseWorkData {
  code: string;
  title: string;
}

interface EducationData {
  school: string;
  course: string;
  startDate: string;
  endDate: string;
  status: boolean;
  courseworkStatus: boolean;
  relevantCoursework?: EducationCourseWorkData[];
}

export const EducationData: EducationListData = {
  title: "Education",
  educations: [
    {
      school: "National University of Singapore (NUS)",
      course: "Bachelor of Computing, Computer Science",
      startDate: "August 2026",
      endDate: "August 2030",
      status: true,
      courseworkStatus: true,
      relevantCoursework: [
        { code: "CS1101S", title: "Programming Methodology I" },
        { code: "CS1231S", title: "Discrete Structures" }
      ]
    },
    {
      school: "Dunman High School",
      course: "Singapore-Cambridge GCE A-Level",
      startDate: "February 2022",
      endDate: "November 2023",
      status: false,
      courseworkStatus: false
    }
  ]
};
