
import React from 'react';
import type { Deliverable, TimelineAct, Problem } from './types';
import { CheckCircleIcon, XCircleIcon } from './components/IconComponents';

const problems: Problem[] = [
    { text: "Preso no negócio artesanal" },
    { text: "Dependendo 100% da sua energia" },
    { text: "Faturamento Imprevisível" },
    { text: "Picos de esforço" },
];

const protocolSteps = [
    { number: 1, title: "A Tese de Disrupção", category: "PROPÓSITO E POSICIONAMENTO" },
    { number: 2, title: "O Domínio de Nicho", category: "MERCADO E CONCORRÊNCIA" },
    { number: 3, title: "A Oferta de Tração", category: "DEFINIÇÃO DE OPORTUNIDADES" },
    { number: 4, title: "Unidade de Lucro", category: "MODELOS DE NEGÓCIOS E MONETIZAÇÕES" },
    { number: 5, title: "O Motor de Growth", category: "PLANO DE AÇÕES" },
    { number: 6, title: "O Playbook de Escala", category: "OPERAÇÃO E IMPLANTAÇÃO" },
    { number: 7, title: "O Dashboard do CEO", category: "KPIs E OKRs" },
];

const timelineData: TimelineAct[] = [
    {
        title: "ATO I (Meses 1-6): A Implantação do Scale OS",
        subtitle: "",
        focus: "LUCRO e LIBERDADE",
        promise: "Tirar o fundador do caos, instalar os sistemas operacionais e transformar o negócio em uma operação lucrativa e autogerenciável. No final desta fase, o negócio não depende mais dele para o dia a dia.",
        phases: [
            { months: "Mês 1-2", title: "Tese de Disrupção, Domínio de Nicho, Oferta de Tração", description: "O objetivo é refinar a oferta e o posicionamento para maximizar a atração de clientes de alto valor." },
            { months: "Mês 3-4", title: "Unidade de Lucro, Motor de Growth", description: "O objetivo é instalar os sistemas financeiros e de marketing que criam receita previsível." },
            { months: "Mês 5-6", title: "Playbook de Escala", description: "O objetivo é documentar tudo e construir os processos para dar liberdade ao fundador." },
        ]
    },
    {
        title: "ATO II (Meses 7-12): Aceleração & Valuation",
        subtitle: "",
        focus: "EQUITY e LEGADO",
        promise: "Pegar a máquina que construímos e acelerá-la ao máximo, com foco em estratégias de growth avançado e em aumentar o valor de venda (valuation) da empresa.",
        phases: [
            { months: "Mês 7-8", title: "O Dashboard do CEO", description: "Otimização Avançada. Analisamos os dados da máquina que construímos e otimizamos as taxas de conversão para espremer o máximo de lucro da operação." },
            { months: "Mês 9-10", title: "Alavancagem de Time e Liderança", description: "Aqui vamos além do \"Playbook de Escala\" e focamos em contratar e treinar líderes (um C-Level), e não apenas executores." },
            { months: "Mês 11-12", title: "Arquitetura do Equity", description: "Preparamos o negócio para uma potencial venda futura. Falamos de M&A, como calcular o valuation e como apresentar a empresa para investidores ou compradores." },
        ]
    }
];


const deliverables: Deliverable[] = [
    { id: 1, title: "12 Meses de Acompanhamento Estratégico Individual", description: "Um ano de suporte dedicado para garantir que sua implementação estratégica seja um sucesso." },
    { id: 2, title: "Acesso Completo ao Protocolo Scale OS®", description: "Nossa metodologia proprietária de 7 passos para transformar sua operação em um ativo valioso." },
    { id: 3, title: "24 Sessões Quinzenais de Implementação em Grupo", description: "Encontros práticos para implementar cada fase do protocolo com o suporte de outros operadores de elite." },
    { id: 4, title: "6 Sessões de Conselho 1-para-1 com Amaral Crespo", description: "Para destravar seus gargalos específicos e garantir que o plano está sendo executado no mais alto nível." },
    { id: 5, title: "Acesso à Comunidade 'Ágora Society'", description: "Seu novo conselho de diretores. Um grupo exclusivo com os fundadores que estão no mesmo campo de batalha que você." },
    { id: 6, title: "Acesso à Biblioteca de Ativos Scale OS", description: "Todos os Playbooks, Templates, Modelos de Execução e as gravações de todas as sessões para você consultar quando quiser." },
];

const bonuses = [
    { title: "BÔNUS 1: Convite VIP para a Ágora | Society", description: "Sua cadeira garantida nos nossos encontros presenciais exclusivos, sem custo adicional.", value: "Valor: R$ 750" },
    { title: "BÔNUS 2: Sessão Final de Diagnóstico de Valuation", description: "Ao final dos 12 meses, teremos uma sessão final para analisar os ativos que você construiu e fazer uma estimativa do valuation do seu negócio." }
];

const CTAButton: React.FC<{children: React.ReactNode}> = ({ children }) => (
    <a href="mailto:amaralcrespo@businesstomorrow.com.br" className="w-full sm:w-auto block text-center bg-red-600 hover:bg-red-700 text-white font-bold text-xl py-4 px-10 rounded-lg shadow-lg transition-transform transform hover:scale-105">
        {children}
    </a>
);

const SectionTitle: React.FC<{subtitle?: string, children: React.ReactNode}> = ({ subtitle, children }) => (
    <>
        {subtitle && <p className="text-center font-semibold text-red-500 uppercase tracking-wider">{subtitle}</p>}
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-center text-white mt-2 mb-12">{children}</h2>
    </>
);


const App: React.FC = () => {
    return (
        <div className="bg-gray-900 min-h-screen text-gray-200 font-sans leading-relaxed" style={{backgroundImage: `radial-gradient(circle at top right, rgba(220, 38, 38, 0.1), transparent 40%), radial-gradient(circle at bottom left, rgba(239, 68, 68, 0.1), transparent 50%)`}}>
            
            {/* Hero Section */}
            <header className="py-20 px-4 flex flex-col items-center text-center">
                <div className="max-w-4xl">
                    <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white leading-tight">
                        Transforme Seu Negócio em Uma Máquina de Resultados Que Funciona <span className="text-red-500">Sem Você</span>
                    </h1>
                    <p className="mt-6 text-lg sm:text-xl text-gray-400 max-w-2xl mx-auto">
                        Com o Protocolo Ágora Scale OS®, implementamos os sistemas para você escalar com lucro, previsibilidade e liberdade.
                    </p>
                    <div className="mt-10">
                        <CTAButton>QUERO ESCALAR MEU NEGÓCIO</CTAButton>
                    </div>
                </div>
            </header>

            <main>
                {/* Problem Section */}
                <section className="py-16 bg-gray-900/50 px-4">
                    <div className="container mx-auto max-w-5xl">
                        <SectionTitle subtitle="O Ciclo Vicioso">O PROBLEMA QUE VAMOS RESOLVER JUNTOS</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {problems.map((problem, index) => (
                                <div key={index} className="bg-gray-800 p-6 rounded-lg border border-red-800/50 text-center flex flex-col items-center">
                                    <XCircleIcon className="w-12 h-12 text-red-500 mb-4" />
                                    <p className="text-xl font-semibold text-white">{problem.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Protocol Section */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-5xl">
                         <SectionTitle subtitle="A Solução">PROTOCOLO SCALE OS®: Sua Rota Para a Escala</SectionTitle>
                        <div className="relative border-l-2 border-red-500/30 ml-6 pl-10 flex flex-col gap-12">
                            {protocolSteps.map((step, index) => (
                                <div key={index} className="relative">
                                    <div className="absolute -left-[50px] top-1/2 -translate-y-1/2 w-8 h-8 bg-gray-800 border-2 border-red-500 rounded-full flex items-center justify-center">
                                        <span className="text-red-500 font-bold">{step.number}</span>
                                    </div>
                                    <p className="text-sm font-bold text-red-400 uppercase tracking-widest">{step.category}</p>
                                    <h3 className="text-2xl font-bold text-white mt-1">{step.title}</h3>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>
                
                {/* Timeline Section */}
                <section className="py-16 bg-gray-900/50 px-4">
                    <div className="container mx-auto max-w-6xl">
                         <SectionTitle subtitle="O Plano de 12 Meses">Sua Jornada Para Lucro e Liberdade</SectionTitle>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                            {timelineData.map((act) => (
                                <div key={act.title} className="bg-gray-800 p-8 rounded-lg border border-gray-700">
                                    <h3 className="text-2xl font-bold text-white">{act.title}</h3>
                                    <p className="mt-2 text-lg font-bold text-red-500">Foco: {act.focus}</p>
                                    <p className="mt-4 text-gray-400">{act.promise}</p>
                                    <div className="mt-6 space-y-4">
                                        {act.phases.map(phase => (
                                            <div key={phase.title}>
                                                <p className="font-semibold text-white">{phase.months}: <span className="font-bold">{phase.title}</span></p>
                                                <p className="text-sm text-gray-400">{phase.description}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Deliverables Section */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-5xl">
                        <SectionTitle subtitle="Entregáveis">Tudo Que Você Recebe ao Entrar no Scale OS®</SectionTitle>
                        <div className="space-y-4">
                            {deliverables.map((item) => (
                                <div key={item.id} className="bg-gray-800/80 p-6 rounded-lg flex items-start space-x-4 border border-gray-700">
                                    <CheckCircleIcon className="w-8 h-8 text-red-500 flex-shrink-0 mt-1" />
                                    <div>
                                        <h3 className="text-xl font-bold text-white">{item.title}</h3>
                                        <p className="text-gray-400 mt-1">{item.description}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </section>

                {/* Bonus Section */}
                <section className="py-16 px-4">
                    <div className="container mx-auto max-w-5xl">
                        <SectionTitle subtitle="E Ainda...">Dois Bônus Para Acelerar Seus Resultados</SectionTitle>
                         <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                             {bonuses.map(bonus => (
                                 <div key={bonus.title} className="bg-gradient-to-br from-red-800 to-red-900 p-8 rounded-lg border border-red-700 shadow-xl">
                                     <h3 className="text-2xl font-bold text-white">{bonus.title}</h3>
                                     {bonus.value && <p className="text-yellow-300 font-semibold mt-1">{bonus.value}</p>}
                                     <p className="mt-4 text-red-100">{bonus.description}</p>
                                 </div>
                             ))}
                         </div>
                    </div>
                </section>


                {/* Investment Section */}
                <section className="py-20 bg-gray-900/50 px-4">
                    <div className="container mx-auto max-w-3xl text-center">
                        <SectionTitle subtitle="Investimento">Acesso Imediato ao Seu Novo Sistema Operacional</SectionTitle>
                        <div className="bg-gray-800 p-10 rounded-lg border border-gray-700 inline-block">
                            <p className="text-lg text-gray-400">Durante 12 meses de acompanhamento</p>
                            <p className="text-2xl text-gray-500 line-through my-2">R$ 5.320</p>
                            <p className="text-6xl font-extrabold text-white">R$ 3.320</p>
                            <p className="text-lg text-gray-400 mt-2">por mês</p>
                        </div>
                        <div className="mt-10">
                            <CTAButton>GARANTIR MINHA VAGA AGORA</CTAButton>
                        </div>
                    </div>
                </section>
            </main>

            {/* Footer */}
            <footer className="py-8 px-4 border-t border-gray-800">
                <div className="container mx-auto text-center text-gray-500">
                    <p className="font-bold text-xl text-gray-300 tracking-widest">
                        <span className="font-light">ÁGORA</span><span className="text-red-500">SCALE</span>
                    </p>
                    <p className="text-sm mt-2">© {new Date().getFullYear()} Ágora Scale. Todos os direitos reservados.</p>
                    <p className="text-sm mt-4">Amaral Crespo | <a href="mailto:amaralcrespo@businesstomorrow.com.br" className="hover:text-red-500">amaralcrespo@businesstomorrow.com.br</a></p>
                </div>
            </footer>
        </div>
    );
};

export default App;
