import React from 'react';

const ResultsSection: React.FC = () => {
    return (
        <section id="results" className="py-24 bg-gray-900 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">Before & After: 6시간 후, 당신은 이렇게 달라집니다</h2>
                    <p className="mt-4 text-lg text-gray-400">뜬구름 잡는 약속이 아닌, 당신이 직접 경험할 현실입니다.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {/* Pair 1 */}
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center">
                        <p className="text-gray-500 font-bold mb-2">BEFORE</p>
                        <p className="text-2xl font-bold">막막한 흰 화면 앞에서<br/>한숨만 쉬던 당신</p>
                    </div>
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center bg-indigo-600/20 border-indigo-500">
                        <p className="text-indigo-300 font-bold mb-2">AFTER</p>
                        <p className="text-2xl font-bold text-white">AI 자동화 단축키 하나로<br/><span className="highlight-text">보고서 초안이 1분 만에!</span></p>
                    </div>
                    {/* Pair 2 */}
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center">
                        <p className="text-gray-500 font-bold mb-2">BEFORE</p>
                        <p className="text-2xl font-bold">몇 시간을 들여 만든<br/>평범한 기획서와 PT</p>
                    </div>
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center bg-indigo-600/20 border-indigo-500">
                        <p className="text-indigo-300 font-bold mb-2">AFTER</p>
                        <p className="text-2xl font-bold text-white"><span className="highlight-text">인터랙티브 웹사이트</span>로<br/>압도적인 설득력을!</p>
                    </div>
                    {/* Pair 3 */}
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center">
                        <p className="text-gray-500 font-bold mb-2">BEFORE</p>
                        <p className="text-2xl font-bold">코딩은 전문가의<br/>영역이라 생각했다</p>
                    </div>
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center bg-indigo-600/20 border-indigo-500">
                        <p className="text-indigo-300 font-bold mb-2">AFTER</p>
                        <p className="text-2xl font-bold text-white">코딩 없이 내 아이디어를<br/>담은 <span className="highlight-text">앱/웹 서비스</span>를 직접 제작!</p>
                    </div>
                    {/* Pair 4 */}
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center">
                        <p className="text-gray-500 font-bold mb-2">BEFORE</p>
                        <p className="text-2xl font-bold">흩어져 있는 정보와<br/>AI 결과물들</p>
                    </div>
                    <div className="ba-card p-8 rounded-lg flex flex-col justify-center items-center text-center bg-indigo-600/20 border-indigo-500">
                        <p className="text-indigo-300 font-bold mb-2">AFTER</p>
                        <p className="text-2xl font-bold text-white">나만의 <span className="highlight-text">AI 지식 포탈</span>에<br/>모든 것을 축적하고 성장!</p>
                    </div>
                </div>
            </div>
        </section>
    );
};
export default ResultsSection;