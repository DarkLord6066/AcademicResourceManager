import React from 'react';
import { useNavigate } from 'react-router-dom';
import PageHeader from '../components/common/PageHeader';
import CourseRows from '../components/ui/CourseRows';
import { COURSES, CURRENT_COLLEGE } from '../data/mockData';
import { useAuth } from '../context/AuthContext';
import { BookOpen } from 'lucide-react';

/**
 * Courses Page ("/courses")
 * - Title "Your courses" (Fraunces serif)
 * - Subtitle with semester and department
 * - Course rows accordion with nearest exam course open by default (CS602)
 */
export default function Courses({ onPreviewResource, resources = [] }) {
  const { currentUser } = useAuth();
  const navigate = useNavigate();

  const department = currentUser?.department || "Department of Computer Science & Engineering";
  const semester = currentUser?.semester || CURRENT_COLLEGE.currentSemester;

  const handleResumeCourse = (course) => {
    // Navigate to resources filtered by this course, or preview the latest resource for this course
    const courseRes = resources.find(r => r.subjectCode === course.id);
    if (courseRes && onPreviewResource) {
      onPreviewResource(courseRes);
    } else {
      navigate(`/resources?course=${course.id}`);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Your courses"
        subtitle={`${semester} • ${department}. Review your active curriculum modules, syllabi, notes, and track your completion progress.`}
        currentPath="/courses"
        pageName="Courses"
      />

      {/* Accordion Course Rows */}
      <CourseRows
        courses={COURSES}
        defaultOpenCourseId="CS602"
        onResumeCourse={handleResumeCourse}
      />
    </div>
  );
}
