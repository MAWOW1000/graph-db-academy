import courseData from '../../lib/courseData.json';
import GraphCoursePlayer from '../../components/GraphCoursePlayer';

export const metadata = {
  title: 'Học Graph Databases — Graph DB Academy',
  description: 'Trình phát bài giảng hoạt hình 2D kèm giáo trình và bài tập cho 6 module Graph Databases.',
};

export default function LearnPage() {
  return <GraphCoursePlayer modules={courseData.modules} playlistId={courseData.playlistId} />;
}
