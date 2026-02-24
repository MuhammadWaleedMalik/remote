import TalentHero from '../components/TalentHero';
import TalentPricing from '../components/TalentPricing';
import TalentList from '../components/TalentList';
import TalentFeatures from '../components/TalentFeatures';
import TalentFAQ from '../components/TalentFAQ';

const HireTalents = () => {
    return (
        <div className="min-h-screen bg-black">
            <TalentHero />
            <TalentPricing />
            <TalentList />
            <TalentFeatures />
            <TalentPricing /> {/* Reusing pricing at bottom as shown in mock */}
            <TalentFAQ />
        </div>
    );
};

export default HireTalents;
