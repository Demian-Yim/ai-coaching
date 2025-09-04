import React, { useState, useEffect } from 'react';

const targetDate = new Date('2025-09-15T10:00:00');

interface TimeLeft {
    days?: number;
    hours?: number;
    minutes?: number;
    seconds?: number;
}

const calculateTimeLeft = (): TimeLeft => {
    const difference = +targetDate - +new Date();
    let timeLeft: TimeLeft = {};

    if (difference > 0) {
        timeLeft = {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
            minutes: Math.floor((difference / 1000 / 60) % 60),
            seconds: Math.floor((difference / 1000) % 60)
        };
    }

    return timeLeft;
};

const HeroSection: React.FC = () => {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft());

    useEffect(() => {
        const timer = setInterval(() => {
            setTimeLeft(calculateTimeLeft());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    const handleScrollToDetails = (event: React.MouseEvent<HTMLAnchorElement>) => {
        event.preventDefault();
        const detailsSection = document.getElementById('details');
        if (detailsSection) {
            detailsSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    const intervalLabels: { [key: string]: string } = {
        days: '일',
        hours: '시간',
        minutes: '분',
        seconds: '초',
    };

    const timerComponents = Object.keys(timeLeft).map((interval) => {
        const key = interval as keyof TimeLeft;
        const value = timeLeft[key];

        if (value === undefined) {
            return null;
        }

        return (
            <div key={interval} className="flex flex-col items-center justify-center bg-gray-800/50 rounded-lg p-3 min-w-[6rem] border border-gray-700">
                <span className="text-3xl font-bold text-white">{String(value).padStart(2, '0')}</span>
                <span className="text-sm text-gray-400 uppercase">{intervalLabels[interval]}</span>
            </div>
        );
    });

    return (
        <div className="hero-bg">
            <div className="max-w-7xl mx-auto py-24 px-4 sm:py-32 sm:px-6 lg:px-8 text-center">
                 <p className="text-indigo-400 font-bold text-lg">🚀 기업교육담당자가 알려주는 바로 써먹는 AI 실전 가이드</p>
                <h1 className="mt-4 text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-white">
                    “내 일”을 바꾸는 AI 200% 활용법
                </h1>
                <p className="mt-6 max-w-3xl mx-auto text-lg sm:text-xl font-medium text-gray-300">
                    PC 세팅부터 지식 포탈 구축까지, 결과가 다른 단 한 번의 코칭으로 6시간 만에 당신만의 AI 실무 시스템을 완성합니다.
                </p>

                <div className="mt-10 space-y-8">
                    <div>
                        <p className="text-lg text-indigo-300 mb-4">교육 시작까지 남은 시간</p>
                        <div className="flex flex-wrap justify-center items-center gap-4">
                            {timerComponents.filter(Boolean).length > 0 ? timerComponents : <span>코칭이 시작되었습니다!</span>}
                        </div>
                         <p className="text-md neon-highlight mt-4">일정: 2025년 9월 15일 (월) 10:00</p>
                         <p className="text-md neon-highlight mt-2">장소: 구루피플스 (방배역/내방역 6분)</p>
                    </div>

                    <a href="#details" onClick={handleScrollToDetails} className="cta-button inline-block bg-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-lg shadow-lg">
                        🎟️ 소수 정예 코칭 (단 7명)
                    </a>
                </div>
            </div>
        </div>
    );
};

export default HeroSection;