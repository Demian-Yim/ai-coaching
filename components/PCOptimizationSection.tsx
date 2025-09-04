import React from 'react';

const PCOptimizationSection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-950">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                 <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
                    <span className="text-red-500">⚠️</span> 아직 당신이 모르는 진짜 문제
                </h2>
                <p className="mt-6 text-2xl font-bold text-indigo-300">"지금 당신의 PC는 AI 성능을 깎아먹는 환경입니다."</p>
                <p className="mt-4 text-lg text-gray-400">
                    브라우저, 계정, 저장 방식, 프롬프트 기록 관리… 제대로 세팅하지 않은 PC는 AI의 잠재력을 100%가 아닌 50%밖에 쓰지 못하게 만듭니다. 우리는 단순한 기능 학습이 아니라, AI 성능을 극대화하는 <span className="highlight-text">PC 환경 최적화</span>에서부터 코칭을 시작합니다.
                </p>
            </div>
        </section>
    );
};

export default PCOptimizationSection;
