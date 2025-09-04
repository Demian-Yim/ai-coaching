import React from 'react';

const CurriculumSection: React.FC = () => {
    return (
        <section id="curriculum" className="py-24 bg-gray-900 scroll-mt-20">
             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">6시간 코칭 커리큘럼: 당신의 AI 시스템 구축 로드맵</h2>
                    <p className="mt-4 text-lg text-gray-400">이론은 최소화하고, 즉시 활용 가능한 실습 중심으로 진행됩니다.</p>
                </div>
                 <div className="relative max-w-2xl mx-auto">
                    <div className="absolute left-1/2 top-0 bottom-0 w-1 bg-gray-700 -translate-x-1/2"></div>
                    <div className="space-y-12">
                        {/* Step 1 */}
                        <div className="relative">
                            <div className="absolute left-1/2 top-4 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 border-4 border-gray-900"></div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="text-right">
                                    <p className="text-indigo-400 font-bold">1단계 (60분)</p>
                                    <h3 className="text-2xl font-bold text-white">잠재력 해방</h3>
                                </div>
                                <div className="md:border-l-2 border-gray-700 md:pl-8">
                                    <p className="text-gray-400">AI 성능을 200% 끌어올리는 PC 최적화 세팅과 당신의 전문성을 AI에 각인시켜 ‘나만의 전문 비서’로 만드는 방법을 배웁니다.</p>
                                </div>
                            </div>
                        </div>
                        {/* Step 2 */}
                         <div className="relative">
                            <div className="absolute left-1/2 top-4 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 border-4 border-gray-900"></div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="md:text-right md:order-2">
                                    <p className="text-indigo-400 font-bold">2단계 (90분)</p>
                                    <h3 className="text-2xl font-bold text-white">시간 단축</h3>
                                </div>
                                <div className="md:border-r-2 border-gray-700 md:pr-8 md:order-1 md:text-right">
                                     <p className="text-gray-400">반복 업무를 시스템화하는 ‘자동화 레시피’와 키워드 하나로 결과물을 생성하는 ‘나만의 AI 단축키’를 직접 설계합니다.</p>
                                </div>
                            </div>
                        </div>
                        {/* Step 3 */}
                        <div className="relative">
                            <div className="absolute left-1/2 top-4 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 border-4 border-gray-900"></div>
                            <div className="grid md:grid-cols-2 gap-8">
                                <div className="text-right">
                                    <p className="text-indigo-400 font-bold">3단계 (120분)</p>
                                    <h3 className="text-2xl font-bold text-white">결과물 창조</h3>
                                </div>
                                <div className="md:border-l-2 border-gray-700 md:pl-8">
                                    <p className="text-gray-400">보고서, 기획서는 기본. 코딩 없이 인터랙티브 웹, 고품질 인포그래픽, 동영상까지 제작하는 실전 노하우를 익힙니다.</p>
                                </div>
                            </div>
                        </div>
                        {/* Step 4 */}
                        <div className="relative">
                            <div className="absolute left-1/2 top-4 w-4 h-4 bg-indigo-500 rounded-full -translate-x-1/2 border-4 border-gray-900"></div>
                            <div className="grid md:grid-cols-2 gap-8">
                                 <div className="md:text-right md:order-2">
                                    <p className="text-indigo-400 font-bold">4단계 (90분)</p>
                                    <h3 className="text-2xl font-bold text-white">지속 성장</h3>
                                </div>
                                <div className="md:border-r-2 border-gray-700 md:pr-8 md:order-1 md:text-right">
                                    <p className="text-gray-400">'Notion 기반 지식 포탈'을 구축하여, 일회성 활용을 넘어 AI와 함께 평생 성장하는 당신만의 시스템을 완성합니다.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CurriculumSection;