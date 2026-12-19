import Banner from '@/src/components/home/Banner';
import BestSell from '@/src/components/home/BestSell';
import CommingSoon from '@/src/components/home/CommingSoon';
import NewArrivals from '@/src/components/home/NewArrivals';
import SpcielOffer from '@/src/components/home/SpcielOffer';
import TopCategory from '@/src/components/home/TopCategory';
import TrendingNow from '@/src/components/home/TrendingNow';
import ViralProducts from '@/src/components/home/ViralProducts';
import React from 'react';

const page = () => {
    return (
        <div>
            <Banner/>
            <TopCategory/>
            <NewArrivals/>
            <BestSell/>
            <TrendingNow/>
            <SpcielOffer/>
            <CommingSoon/>
            <ViralProducts/>
        </div>
    );
};

export default page;