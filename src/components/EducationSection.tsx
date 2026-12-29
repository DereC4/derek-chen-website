'use client';

import { useState } from 'react';
import { FiMapPin } from 'react-icons/fi';
import { coursework, type CourseWork } from '@/data/coursework';

const MATH = new Set(['M', 'SDS']);
const BUSINESS = new Set(['ACC', 'LEB', 'ECO', 'MKT', 'FIN']);
const TABS = [
    ['cs', 'CS'],
    ['math', 'Math'],
    ['business', 'Business'],
] as const;

export default function EducationSection() {
    const [tab, setTab] = useState<'cs' | 'math' | 'business'>('cs');
    const inTab = (c: CourseWork, t: string) => {
        const prefix = c.id.split(' ')[0];
        return t === 'cs' ? prefix === 'CS' : t === 'math' ? MATH.has(prefix) : BUSINESS.has(prefix);
    };

    return (
        <>
            <h2 className='text-4xl md:text-5xl font-bold text-foreground text-center mb-12'>Education</h2>
            <div className='border border-foreground/15 rounded-xl p-6 md:p-8 bg-background/60'>
                <div className='flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-2 mb-6'>
                    <div>
                        <h3 className='text-2xl font-bold text-foreground'>University of Texas at Austin</h3>
                        <p className='text-foreground/75 text-base md:text-lg mt-1'>
                            Bachelor of Science, Computer Science · Minor in Business
                        </p>
                    </div>
                    <div className='flex flex-col sm:items-end gap-1'>
                        <span className='text-primary font-semibold text-sm md:text-base'>2022 – 2026</span>
                        <span className='inline-flex items-center gap-1 text-sm text-foreground/65 whitespace-nowrap leading-none'>
                            <FiMapPin aria-hidden='true' />
                            Austin, Texas
                        </span>
                    </div>
                </div>
                <div className='flex flex-wrap items-center justify-between gap-3 mb-5'>
                    <span className='text-sm font-semibold uppercase tracking-wider text-foreground/60'>Relevant Coursework</span>
                    <div className='flex flex-wrap gap-2'>
                        {TABS.map(([id, label]) => (
                            <button
                                key={id}
                                type='button'
                                onClick={() => setTab(id)}
                                className={`px-3 py-1.5 rounded-lg text-sm cursor-pointer ${
                                    tab === id
                                        ? 'bg-primary text-background font-semibold'
                                        : 'border border-foreground/15 text-foreground/75 hover:border-primary/60 hover:text-foreground'
                                }`}
                            >
                                {label} ({coursework.filter(c => inTab(c, id)).length})
                            </button>
                        ))}
                    </div>
                </div>
                <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-4'>
                    {coursework
                        .filter(c => TABS.some(([id]) => inTab(c, id)))
                        .map((c, i) => (
                            <div
                                key={`${c.id}-${c.uniqueNumber}-${i}`}
                                className={`${inTab(c, tab) ? 'flex' : 'hidden'} flex-col gap-0.5 pt-3 border-t border-foreground/10`}
                            >
                                <span className='font-mono text-xs font-semibold text-primary'>{c.id}</span>
                                <span className='text-sm md:text-[0.95rem] font-medium text-foreground leading-snug'>{c.name}</span>
                            </div>
                        ))}
                </div>
            </div>
        </>
    );
}
