import PostJobStats from '../components/PostJobStats';
import PostJobForm from '../components/PostJobForm';

export default function PostJob() {
    return (
        <div className="min-h-screen bg-black pt-8">
            <PostJobStats />
            <PostJobForm />
        </div>
    );
}
