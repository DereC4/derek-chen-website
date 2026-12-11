'use client';

import React, { useState, useRef } from 'react';

type ClickEventRecord = {
    id: number;
    button: 'Left' | 'Middle' | 'Right' | 'Other';
    interval: number | null;
    isDouble: boolean;
    timestamp: string;
};

export default function MouseTestPage() {
    const [threshold, setThreshold] = useState<number>(80);
    const [leftCount, setLeftCount] = useState<number>(0);
    const [rightCount, setRightCount] = useState<number>(0);
    const [middleCount, setMiddleCount] = useState<number>(0);
    const [doubleClickCount, setDoubleClickCount] = useState<number>(0);
    const [fastestInterval, setFastestInterval] = useState<number | null>(null);
    const [logs, setLogs] = useState<ClickEventRecord[]>([]);
    const [activeButton, setActiveButton] = useState<string | null>(null);
    const [lastEventWasDouble, setLastEventWasDouble] = useState<boolean>(false);

    const lastClickTimeRef = useRef<{ [key: number]: number }>({});
    const nextIdRef = useRef<number>(1);
    const activeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

    const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
        e.preventDefault();

        const now = performance.now();
        const btn = e.button;
        const prevTime = lastClickTimeRef.current[btn];
        lastClickTimeRef.current[btn] = now;

        let interval: number | null = null;
        let isDouble = false;

        if (prevTime !== undefined) {
            interval = Math.round(now - prevTime);
            if (interval <= threshold) {
                isDouble = true;
            }
            setFastestInterval((prev) => (prev === null ? interval : Math.min(prev, interval!)));
        }

        let buttonName: 'Left' | 'Middle' | 'Right' | 'Other' = 'Other';
        if (btn === 0) {
            buttonName = 'Left';
            setLeftCount((c) => c + 1);
        } else if (btn === 1) {
            buttonName = 'Middle';
            setMiddleCount((c) => c + 1);
        } else if (btn === 2) {
            buttonName = 'Right';
            setRightCount((c) => c + 1);
        }

        if (isDouble) {
            setDoubleClickCount((c) => c + 1);
        }

        setActiveButton(buttonName);
        setLastEventWasDouble(isDouble);

        if (activeTimeoutRef.current) {
            clearTimeout(activeTimeoutRef.current);
        }
        activeTimeoutRef.current = setTimeout(() => {
            setActiveButton(null);
        }, 120);

        const newLog: ClickEventRecord = {
            id: nextIdRef.current++,
            button: buttonName,
            interval,
            isDouble,
            timestamp: new Date().toLocaleTimeString(),
        };

        setLogs((prev) => [newLog, ...prev.slice(0, 49)]);
    };

    const handleReset = () => {
        lastClickTimeRef.current = {};
        setLeftCount(0);
        setRightCount(0);
        setMiddleCount(0);
        setDoubleClickCount(0);
        setFastestInterval(null);
        setLogs([]);
        setActiveButton(null);
        setLastEventWasDouble(false);
    };

    return (
        <div className='min-h-screen pt-28 pb-16 px-4 max-w-4xl mx-auto flex flex-col gap-6 text-foreground'>
            <div className='flex flex-col gap-2'>
                <h1 className='text-3xl font-bold text-primary'>Mouse Double Click Checker</h1>
                <p className='text-sm text-foreground/70'>
                    Test your mouse switches for hardware switch chatter / unwanted double clicks. Left, middle, and right clicks are supported.
                </p>
            </div>

            <div className='grid grid-cols-2 sm:grid-cols-5 gap-3'>
                <div className='p-4 rounded-xl border border-border bg-card flex flex-col items-center justify-center'>
                    <span className='text-xs text-foreground/60 uppercase tracking-wider font-semibold'>Left</span>
                    <span className='text-2xl font-bold'>{leftCount}</span>
                </div>
                <div className='p-4 rounded-xl border border-border bg-card flex flex-col items-center justify-center'>
                    <span className='text-xs text-foreground/60 uppercase tracking-wider font-semibold'>Middle</span>
                    <span className='text-2xl font-bold'>{middleCount}</span>
                </div>
                <div className='p-4 rounded-xl border border-border bg-card flex flex-col items-center justify-center'>
                    <span className='text-xs text-foreground/60 uppercase tracking-wider font-semibold'>Right</span>
                    <span className='text-2xl font-bold'>{rightCount}</span>
                </div>
                <div className={`p-4 rounded-xl border flex flex-col items-center justify-center transition-colors ${doubleClickCount > 0 ? 'border-red-500 bg-red-500/10 text-red-500' : 'border-border bg-card'}`}>
                    <span className='text-xs uppercase tracking-wider font-semibold'>Faults</span>
                    <span className='text-2xl font-bold'>{doubleClickCount}</span>
                </div>
                <div className='col-span-2 sm:col-span-1 p-4 rounded-xl border border-border bg-card flex flex-col items-center justify-center'>
                    <span className='text-xs text-foreground/60 uppercase tracking-wider font-semibold'>Fastest</span>
                    <span className='text-2xl font-bold'>{fastestInterval !== null ? `${fastestInterval}ms` : '--'}</span>
                </div>
            </div>

            <div className='flex flex-wrap items-center justify-between gap-4 p-4 rounded-xl border border-border bg-card'>
                <div className='flex items-center gap-3'>
                    <label htmlFor='threshold' className='text-sm font-medium'>
                        Threshold: <span className='text-primary font-bold'>{threshold}ms</span>
                    </label>
                    <input
                        id='threshold'
                        type='range'
                        min={20}
                        max={150}
                        step={5}
                        value={threshold}
                        onChange={(e) => setThreshold(Number(e.target.value))}
                        className='cursor-pointer accent-primary'
                    />
                </div>
                <button
                    onClick={handleReset}
                    className='px-4 py-1.5 rounded-lg border border-border hover:bg-foreground/5 text-sm font-medium transition-colors cursor-pointer'
                >
                    Reset Stats
                </button>
            </div>

            <div
                onPointerDown={handlePointerDown}
                onContextMenu={(e) => e.preventDefault()}
                className={`select-none cursor-pointer h-64 rounded-2xl border-2 border-dashed flex flex-col items-center justify-center gap-3 transition-all duration-75 ${
                    lastEventWasDouble
                        ? 'border-red-500 bg-red-500/20 shadow-lg shadow-red-500/20'
                        : activeButton
                        ? 'border-primary bg-primary/10 shadow-lg shadow-primary/10'
                        : 'border-border bg-card/50 hover:bg-card hover:border-foreground/30'
                }`}
            >
                <div className='text-xl sm:text-2xl font-bold text-center px-4'>
                    {lastEventWasDouble ? (
                        <span className='text-red-500'>Double Click Detected!</span>
                    ) : activeButton ? (
                        <span>{activeButton} Click</span>
                    ) : (
                        <span>Click inside this box</span>
                    )}
                </div>
                <p className='text-xs text-foreground/50'>Right click is enabled and context menu is suppressed</p>
            </div>

            <div className='flex flex-col gap-2'>
                <h2 className='text-lg font-semibold'>Recent Clicks</h2>
                <div className='max-h-60 overflow-y-auto rounded-xl border border-border bg-card p-2 divide-y divide-border/50 text-sm'>
                    {logs.length === 0 ? (
                        <div className='py-6 text-center text-foreground/40 text-xs'>No clicks recorded yet</div>
                    ) : (
                        logs.map((log) => (
                            <div key={log.id} className='flex items-center justify-between py-2 px-3'>
                                <div className='flex items-center gap-3'>
                                    <span className={`px-2 py-0.5 rounded text-xs font-semibold ${log.isDouble ? 'bg-red-500 text-white' : 'bg-primary/20 text-primary'}`}>
                                        {log.button}
                                    </span>
                                    <span className='text-xs text-foreground/50'>{log.timestamp}</span>
                                </div>
                                <div className='font-mono text-xs'>
                                    {log.interval !== null ? (
                                        <span className={log.isDouble ? 'text-red-500 font-bold' : 'text-foreground/80'}>
                                            {log.interval}ms {log.isDouble ? '(Fault)' : ''}
                                        </span>
                                    ) : (
                                        <span className='text-foreground/40'>First</span>
                                    )}
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
}
