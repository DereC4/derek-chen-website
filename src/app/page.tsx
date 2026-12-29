'use client';

import ProjectsSection from '@/components/ProjectsSection';
import EducationSection from '@/components/EducationSection';
import Navbar from '@/components/Navbar';
import ExperienceTimeline from '@/components/ExperienceTimeline';
import UnderConstructionNotice from '@/components/UnderConstructionNotice';
import WebringRouter from '@/components/WebringRouter';
import HomeHeroSection from '@/components/HomeHeroSection';
import GithubStats from '@/components/GitHubStats';

export default function Home() {
    return (
        <>
            <Navbar></Navbar>
            {/* First Part */}
            <HomeHeroSection />

            {/* Experience */}
            <div id='experience' className='min-h-screen bg-secondary py-16 px-4'>
                <div className='max-w-6xl mx-auto'>
                    <ExperienceTimeline />
                </div>
            </div>

            <div id='education' className='bg-secondary py-16 px-4'>
                <div className='max-w-6xl mx-auto px-2 sm:px-6'>
                    <EducationSection />
                </div>
            </div>

            {/* Projects */}
            <div id='projects' className='min-h-screen bg-secondary py-16 px-4'>
                <div className='max-w-6xl mx-auto px-6'>
                    <ProjectsSection />
                </div>
            </div>
            
            <GithubStats></GithubStats>

            <div id='end' className='min-h-screen bg-secondary py-16 px-4 flex items-center justify-center'>
                <div className='max-w-6xl mx-auto px-6'>
                    <UnderConstructionNotice />
                    <WebringRouter />
                </div>
            </div>
        </>
    );
}
