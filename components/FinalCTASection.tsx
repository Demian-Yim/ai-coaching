import React from 'react';

const FinalCTASection: React.FC = () => {
    return (
        <section className="py-24 bg-gray-900">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">
                    AI는 도구가 아니라, 당신의 경험과 전문성을 증폭시키는<br className="hidden sm:block"/>
                    가장 강력한 <span className="text-indigo-400">확성기</span>입니다.
                </h2>
                <p className="mt-6 text-lg text-gray-400">
                    지금까지 당신은 AI라는 최고의 악기를 연주자 없이 방치해두었습니다. <br/>
                    이 코칭은 당신에게 지휘봉을 쥐여드리는 시간입니다. 당신의 아이디어와 비전을 악보 삼아, AI의 모든 잠재력을 이끌어내어 세상에 단 하나뿐인 당신만의 교향곡을 연주하세요.
                </p>
                <div className="mt-10">
                     <a href="https://m.blog.naver.com/gurupp/223992969140" className="cta-button inline-flex flex-col items-center bg-indigo-600 text-white font-bold text-lg px-10 py-4 rounded-lg shadow-lg">
                        <span>🎵 나의 AI 오케스트라 지휘하기</span>
                        <span className="text-base font-medium mt-1">&lt;신청&gt;</span>
                    </a>
                </div>
            </div>
        </section>
    );
};

export default FinalCTASection;
