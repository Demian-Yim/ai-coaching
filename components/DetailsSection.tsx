import React from 'react';

const DetailsSection: React.FC = () => {
    return (
        <section id="details" className="py-24 bg-gray-950 scroll-mt-20">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                 <div className="bg-gray-800/50 rounded-2xl p-8 md:p-12 shadow-2xl border border-gray-700">
                    <h2 className="text-center text-3xl font-bold text-white mb-12">과정 안내 및 신청</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-10">
                        <div>
                            <h3 className="text-xl font-bold text-indigo-300 mb-6">🎁 평생 소장 성장 툴킷 5종 제공</h3>
                            <ul className="space-y-3 text-gray-400">
                                <li className="flex items-start"><span className="mr-2 text-indigo-400">•</span>AI 리터러시 활용현황 진단 결과지</li>
                                <li className="flex items-start"><span className="mr-2 text-indigo-400">•</span>AI 도구별 세부 활용 가이드</li>
                                <li className="flex items-start"><span className="mr-2 text-indigo-400">•</span>상황별/직무별 프롬프트 템플릿 50종</li>
                                <li className="flex items-start"><span className="mr-2 text-indigo-400">•</span>디자인 강화 프롬프트 & 시각화 템플릿</li>
                                <li className="flex items-start"><span className="mr-2 text-indigo-400">•</span>AI 기반 생산성 루틴 설계 가이드</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-indigo-300 mb-6">✅ 과정 상세 정보</h3>
                            <div className="space-y-4 text-gray-400">
                                <p className="neon-highlight"><strong className="font-semibold text-gray-200 w-20 inline-block">일정:</strong> 2025년 9월 15일 (월) 10:00 ~ 17:00</p>
                                <p className="neon-highlight"><strong className="font-semibold text-gray-200 w-20 inline-block">장소:</strong> 구루피플스 (서울 서초구 방배로15길 7 2층)</p>
                                <p><strong className="font-semibold text-gray-200 w-20 inline-block">교육비:</strong> 400,000원 (VAT 별도, 중식 제공)</p>
                                <p><strong className="font-semibold text-gray-200 w-20 inline-block">준비물:</strong> 개인 노트북, 구글 계정, ChatGPT/Gemini 유료 계정</p>
                                <p><strong className="font-semibold text-gray-200 w-20 inline-block">정원:</strong> 단 7명 (소수 정예 선착순 마감)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default DetailsSection;