import React from 'react';

const TargetAudienceSection: React.FC = () => {
    return (
        <section id="target" className="py-24 bg-gray-950 scroll-mt-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight sm:text-4xl text-white">이 코칭이 반드시 필요한 4개의 그룹</h2>
                    <p className="mt-4 text-lg text-gray-400">당신의 현재 위치와 고민에 맞춰, 가장 확실한 성장 경로를 제시합니다.</p>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    
                    <div className="target-card p-8 rounded-2xl lg:col-span-2">
                        <div className="flex items-center mb-4">
                            <span className="number-badge w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold mr-4">1</span>
                            <h3 className="text-xl font-bold text-indigo-300">AI 대전환 시대의 팀 리더</h3>
                        </div>
                        <p className="text-gray-300 text-lg font-medium leading-relaxed">
                            팀원들은 AI로 무장하는데, 당신은 아직 뒤처지는 기분인가요? 그들이 가져온 AI 결과물 앞에서 ‘좋다’, ‘나쁘다’ 이상의 피드백을 주지 못해 권위가 흔들릴까 두렵지 않으신가요? <br/><br/> 
                            <span className="text-indigo-400 font-bold">리더십을 지키고 싶다면, AI를 이해해야 합니다.</span> AI 리터러시는 이제 선택이 아닌 생존 조건입니다. 팀원의 결과물을 제대로 평가하고, 명확히 지시하며, 변화의 시대에 흔들리지 않는 권위를 세우기 위한 가장 확실한 방법입니다. 단 6시간, 당신의 AI가 ‘내 PC·내 일상’으로 들어와 리더십과 성과를 함께 세팅해 드립니다.
                        </p>
                    </div>

                    <div className="target-card p-8 rounded-2xl">
                         <div className="flex items-center mb-4">
                            <span className="number-badge w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold mr-4">2</span>
                            <h3 className="text-xl font-bold text-indigo-300">의지는 있지만, 명확한 가이드가 필요한 분</h3>
                        </div>
                        <p className="text-gray-400">AI를 잘 쓰고 싶은 마음은 굴뚝같지만, 정보의 홍수 속에서 길을 잃으셨나요? 수많은 유튜브와 책을 봐도, 막상 내 업무에는 어떻게 적용해야 할지 막막하다면, 이 코칭이 당신을 위한 나침반이 되어줄 것입니다. 뜬구름 잡는 이론이 아닌, 당신의 PC 환경 최적화부터 시작하여 당신의 업무에 바로 적용 가능한 <span className="highlight-text">'개인별 맞춤 가이드라인'</span>을 6시간 만에 완성합니다.</p>
                    </div>

                    <div className="target-card p-8 rounded-2xl">
                         <div className="flex items-center mb-4">
                            <span className="number-badge w-10 h-10 rounded-full flex items-center justify-center text-xl font-bold mr-4">3</span>
                            <h3 className="text-xl font-bold text-indigo-300">AI 결과물 품질과 생산성을 높이고 싶은 분</h3>
                        </div>
                        <p className="text-gray-400">AI가 내놓는 결과물이 뻔하고 획일적이라 실망했나요? 당신의 전문성과 AI를 결합하여 누구도 따라 할 수 없는 압도적인 결과물을 만들고 싶다면, 이 코칭이 정답입니다. 당신만의 <span className="highlight-text">자동화 레시피와 단축키</span>로, 보고서, 기획서, 웹페이지, 인포그래픽까지 업무의 질을 한 단계 끌어올리세요.</p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default TargetAudienceSection;