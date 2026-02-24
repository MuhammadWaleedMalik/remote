import InternshipFilters from '../components/InternshipFilters';
import InternshipList from '../components/InternshipList';

const Internships = () => {
    return (
        <div className="min-h-screen bg-black">
            <InternshipFilters />
            <InternshipList />
        </div>
    );
};

export default Internships;
