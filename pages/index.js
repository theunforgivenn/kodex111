import React, { useState, useEffect } from 'react';

const NeuroSyncLanding = () => {
    const [isVisible, setIsVisible] = useState({});

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setIsVisible(prev => ({ ...prev, [entry.target.id]: true }));
                    }
                });
            },
            { threshold: 0.1 }
        );

        const elements = document.querySelectorAll('[data-animate]');
        elements.forEach((el) => observer.observe(el));
        
        return () => {
            elements.forEach((el) => observer.unobserve(el));
            observer.disconnect();
        };
    }, []);

    const agents = [
        {
            title: "Агент-Исследователь",
            description: "Собирает материалы из YouTube, статей и аудио, автоматически формирует базу знаний",
            color: "bg-gradient-to-r from-blue-500 to-cyan-500"
        },
        {
            title: "Агент-Писатель", 
            description: "Превращает заметки и идеи в структуру книги: оглавление, главы, черновики",
            color: "bg-gradient-to-r from-purple-500 to-pink-500"
        },
        {
            title: "Агент-Стилист",
            description: "Поддерживает единый авторский голос на протяжении всей работы",
            color: "bg-gradient-to-r from-green-500 to-emerald-500"
        },
        {
            title: "Агент-Проверяющий",
            description: "Отслеживает ошибки, противоречия и нестыковки в тексте",
            color: "bg-gradient-to-r from-orange-500 to-red-500"
        },
        {
            title: "Агент-Оформитель",
            description: "Создаёт обложки и изображения для глав автоматически",
            color: "bg-gradient-to-r from-indigo-500 to-blue-500"
        }
    ];

    const stats = [
        { value: "+50%", label: "Рост продуктивности" },
        { value: "0", label: "Критических ошибок" },
        { value: "40%", label: "Времени освобождено" }
    ];

    const beforeAfter = [
        { 
            metric: "Продуктивность",
            before: "Сильно снижена: до 40% времени уходило на рутину",
            after: "+50% рост, рутинные задачи занимают вдвое меньше времени",
            change: "+50%"
        },
        {
            metric: "Ошибки и нестыковки", 
            before: "Часто приходилось вручную перепроверять сюжет и факты",
            after: "0 критических ошибок благодаря многоуровневой проверке",
            change: "Устранены"
        },
        {
            metric: "Масштабирование",
            before: "Работал над одним проектом, боялся потерять фокус",
            after: "Ведет несколько проектов одновременно без потери качества", 
            change: "Без ограничений"
        }
    ];

    return (
        <>
            <style jsx>{`
                @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
                .hero-gradient {
                    background: linear-gradient(135deg, #f093fb 0%, #f5576c 25%, #4facfe 50%, #00f2fe 75%, #667eea 100%);
                    background-size: 400% 400%;
                    animation: gradient 15s ease infinite;
                }
                @keyframes gradient {
                    0% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                    100% { background-position: 0% 50%; }
                }
                .card-hover {
                    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                }
                .card-hover:hover {
                    transform: translateY(-8px);
                    box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
                }
            `}</style>

            <div className="min-h-screen bg-white font-inter">
                {/* Header */}
                <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md border-b border-gray-100 z-50">
                    <div className="container mx-auto px-6 py-4">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-2">
                                <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                    <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                    </svg>
                                </div>
                                <span className="text-xl font-bold text-gray-900">NeuroSync</span>
                            </div>
                            <nav className="hidden md:flex space-x-8">
                                <a href="#solution" className="text-gray-600 hover:text-gray-900 transition-colors">Решение</a>
                                <a href="#results" className="text-gray-600 hover:text-gray-900 transition-colors">Результаты</a>
                                <a href="#contact" className="text-gray-600 hover:text-gray-900 transition-colors">Контакты</a>
                            </nav>
                            <button className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-2 rounded-lg hover:shadow-lg transition-all duration-300">
                                Начать проект
                            </button>
                        </div>
                    </div>
                </header>

                {/* Hero Section */}
                <section className="pt-32 pb-20 hero-gradient">
                    <div className="container mx-auto px-6">
                        <div className="max-w-4xl mx-auto text-center" data-animate id="hero">
                            <div className={\`transition-all duration-1000 \${isVisible.hero ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}\`}>
                                <h1 className="text-5xl md:text-7xl font-bold text-white mb-6 leading-tight drop-shadow-lg">
                                    Как мы освободили писателя от рутины и <span className="bg-gradient-to-r from-yellow-300 to-orange-300 bg-clip-text text-transparent">удвоили</span> его продуктивность
                                </h1>
                                <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto drop-shadow">
                                    Реальная история о том, как AI-система помогла талантливому автору сосредоточиться на творчестве, избавив от 40% рутинных задач
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-medium hover:shadow-xl transition-all duration-300 flex items-center justify-center">
                                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M8 5v14l11-7z"/>
                                        </svg>
                                        Посмотреть кейс
                                    </button>
                                    <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300">
                                        Обсудить проект
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Problem Section */}
                <section className="py-20 bg-gray-50" data-animate id="problem">
                    <div className="container mx-auto px-6">
                        <div className={\`transition-all duration-1000 delay-200 \${isVisible.problem ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}\`}>
                            <div className="max-w-4xl mx-auto">
                                <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">В чём заключалась проблема</h2>
                                
                                <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
                                    <div className="flex items-start space-x-4">
                                        <svg className="w-8 h-8 text-blue-600 flex-shrink-0 mt-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" />
                                        </svg>
                                        <blockquote className="text-xl text-gray-700 italic">
                                            «Я чувствую, что пишу меньше, чем мог бы. И не потому, что нет идей. 
                                            Просто половина моего дня уходит на то, что не имеет отношения к творчеству».
                                        </blockquote>
                                    </div>
                                </div>

                                <div className="grid md:grid-cols-2 gap-8">
                                    <div className="space-y-6">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-3 h-3 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900 mb-2">40% времени на рутину</h3>
                                                <p className="text-gray-600">Поиск заметок, проверка логики, правки и форматирование съедали основную часть дня</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start space-x-4">
                                            <div className="w-3 h-3 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900 mb-2">Потерянные идеи</h3>
                                                <p className="text-gray-600">Материалы из видео, статей и аудио терялись в десятках папок</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="space-y-6">
                                        <div className="flex items-start space-x-4">
                                            <div className="w-3 h-3 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900 mb-2">Логические несостыковки</h3>
                                                <p className="text-gray-600">Каждое изменение сюжета грозило цепочкой ошибок</p>
                                            </div>
                                        </div>
                                        <div className="flex items-start space-x-4">
                                            <div className="w-3 h-3 bg-red-500 rounded-full mt-3 flex-shrink-0"></div>
                                            <div>
                                                <h3 className="font-semibold text-lg text-gray-900 mb-2">Нестабильный стиль</h3>
                                                <p className="text-gray-600">Стиль текста "гулял", книга теряла цельность</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Solution Section */}
                <section className="py-20" id="solution" data-animate>
                    <div className="container mx-auto px-6">
                        <div className={\`transition-all duration-1000 delay-300 \${isVisible.solution ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}\`}>
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">Как работает система</h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    Мы построили систему на базе Оркестратора, который управляет группой специализированных агентов. 
                                    Каждый агент отвечает за свою задачу
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
                                {agents.map((agent, index) => (
                                    <div key={index} 
                                         className="bg-white rounded-2xl p-6 shadow-lg card-hover"
                                         style={{ animationDelay: `${index * 0.1}s` }}>
                                        <div className={\`w-16 h-16 rounded-xl \${agent.color} flex items-center justify-center text-white mb-4\`}>
                                            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                        <h3 className="text-xl font-semibold text-gray-900 mb-3">{agent.title}</h3>
                                        <p className="text-gray-600 leading-relaxed">{agent.description}</p>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-center">
                                <h3 className="text-2xl font-bold text-white mb-4">Единая экосистема для творчества</h3>
                                <p className="text-blue-100 text-lg mb-6">
                                    Все агенты работают в связке, создавая бесшовный опыт работы с контентом
                                </p>
                                <button className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium hover:shadow-lg transition-all duration-300">
                                    Узнать подробности →
                                </button>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Results Section */}
                <section className="py-20 bg-gray-50" id="results" data-animate>
                    <div className="container mx-auto px-6">
                        <div className={\`transition-all duration-1000 delay-400 \${isVisible.results ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}\`}>
                            <div className="text-center mb-16">
                                <h2 className="text-4xl font-bold text-gray-900 mb-4">Результаты внедрения</h2>
                                <p className="text-xl text-gray-600">Измеримые изменения в продуктивности и качестве работы</p>
                            </div>

                            {/* Stats */}
                            <div className="grid md:grid-cols-3 gap-8 mb-16">
                                {stats.map((stat, index) => (
                                    <div key={index} className="bg-white rounded-2xl p-8 text-center shadow-lg card-hover">
                                        <div className="w-16 h-16 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white mx-auto mb-4">
                                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                                            </svg>
                                        </div>
                                        <div className="text-4xl font-bold text-gray-900 mb-2">{stat.value}</div>
                                        <div className="text-gray-600">{stat.label}</div>
                                    </div>
                                ))}
                            </div>

                            {/* Before/After Comparison */}
                            <div className="bg-white rounded-2xl p-8 shadow-lg">
                                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">До и после внедрения</h3>
                                <div className="space-y-8">
                                    {beforeAfter.map((item, index) => (
                                        <div key={index} className="border-l-4 border-blue-600 pl-6">
                                            <div className="flex flex-col lg:flex-row lg:items-center gap-4 mb-4">
                                                <h4 className="text-lg font-semibold text-gray-900 min-w-[200px]">{item.metric}</h4>
                                                <div className="flex-1 bg-gradient-to-r from-green-500 to-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
                                                    {item.change}
                                                </div>
                                            </div>
                                            <div className="grid md:grid-cols-2 gap-6">
                                                <div>
                                                    <div className="text-sm text-gray-500 mb-2">До внедрения</div>
                                                    <div className="text-gray-700 bg-red-50 p-4 rounded-lg border-l-4 border-red-300">
                                                        {item.before}
                                                    </div>
                                                </div>
                                                <div>
                                                    <div className="text-sm text-gray-500 mb-2">После внедрения</div>
                                                    <div className="text-gray-700 bg-green-50 p-4 rounded-lg border-l-4 border-green-300">
                                                        {item.after}
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* CTA Section */}
                <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600" data-animate id="cta">
                    <div className="container mx-auto px-6">
                        <div className={\`transition-all duration-1000 delay-500 \${isVisible.cta ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}\`}>
                            <div className="max-w-4xl mx-auto text-center text-white">
                                <h2 className="text-4xl font-bold mb-6">Готовы освободить время для творчества?</h2>
                                <p className="text-xl text-blue-100 mb-8">
                                    Мы создаем AI-решения, которые снимают рутину и помогают сосредоточиться на том, 
                                    что действительно важно — ваших идеях и проектах
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <button className="bg-white text-blue-600 px-8 py-4 rounded-xl text-lg font-medium hover:shadow-xl transition-all duration-300">
                                        Обсудить ваш проект
                                    </button>
                                    <button className="border-2 border-white text-white px-8 py-4 rounded-xl text-lg font-medium hover:bg-white hover:text-blue-600 transition-all duration-300">
                                        Посмотреть другие кейсы
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>

                {/* Footer */}
                <footer className="bg-gray-900 text-white py-16" id="contact">
                    <div className="container mx-auto px-6">
                        <div className="grid md:grid-cols-4 gap-8">
                            <div>
                                <div className="flex items-center space-x-2 mb-4">
                                    <div className="w-8 h-8 bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                        </svg>
                                    </div>
                                    <span className="text-xl font-bold">NeuroSync</span>
                                </div>
                                <p className="text-gray-400">
                                    Легкий старт. Надежная основа. Долгосрочная ценность.
                                </p>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-4">Решения</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white transition-colors">AI для писателей</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Автоматизация контента</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Системы знаний</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-4">Компания</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="#" className="hover:text-white transition-colors">О нас</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Кейсы</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Блог</a></li>
                                </ul>
                            </div>
                            <div>
                                <h3 className="font-semibold mb-4">Контакты</h3>
                                <ul className="space-y-2 text-gray-400">
                                    <li><a href="mailto:hello@neurosync.ai" className="hover:text-white transition-colors">hello@neurosync.ai</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">Telegram</a></li>
                                    <li><a href="#" className="hover:text-white transition-colors">LinkedIn</a></li>
                                </ul>
                            </div>
                        </div>
                        <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
                            <p>&copy; 2025 NeuroSync. Все права защищены.</p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
};

export default NeuroSyncLanding;
