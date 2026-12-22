import React, { useState, useEffect } from 'react';
import { withTrackingParams } from '../../utils/urlParams';
import { 
  ArrowRight, 
  CheckCircle2, 
  Search, 
  ShoppingBag, 
  PackageCheck, 
  Calculator as CalcIcon, 
  FileCheck2, 
  Store, 
  Container, 
  Globe2, 
  Sparkles, 
  ShieldCheck, 
  HelpCircle, 
  ChevronDown,
  ExternalLink,
  MapPin,
  Clock,
  Layers,
  Truck,
  Box,
  ChevronRight
} from 'lucide-react';
import { siteConfig, customerScenarios, coreServices, deliveryMethods, faqList } from '../../siteConfig';
import { CabinetWalkthrough } from '../common/CabinetWalkthrough';
import { CabinetVideoShowcase } from '../common/CabinetVideoShowcase';
import { TrackingWidget } from '../common/TrackingWidget';
import { CalculatorWidget } from '../common/CalculatorWidget';
import { OfficialLegalEntitySection } from '../home/OfficialLegalEntitySection';
import { DailyArrivalsBlock } from '../common/DailyArrivalsBlock';
import { ToastCenter } from '../common/ToastCenter';
import { DeliveryStatusSection } from '../services/DeliveryStatusSection';
import { IndividualDeliveryCalculation } from '../home/IndividualDeliveryCalculation';
import { CargoJourney } from '../home/CargoJourney';
import { trackEvent } from '../../utils/analytics';

const TYPEWRITER_PHRASES = [
  'Войти в личный кабинет',
  'Пробовать бесплатно',
  'Зарегистрироваться',
];

interface HomePageProps {
  onOpenLeadModal: (requestType?: string) => void;
  onOpenDirectLeadModal?: (requestType?: string) => void;
  onNavigate: (route: string) => void;
  showDailyArrivals?: boolean;
  showDeliveryProofBlocks?: boolean;
  showJourney?: boolean;
}

export const HomePage: React.FC<HomePageProps> = ({
  onOpenLeadModal,
  onOpenDirectLeadModal,
  onNavigate,
  showDailyArrivals = false,
  showDeliveryProofBlocks = false,
  showJourney = false,
}) => {
  const [openFaqId, setOpenFaqId] = useState<string | null>('faq-1');

  // Живые дата/время для бейджа «Статусы поставок»
  const [now, setNow] = useState(() => new Date());
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(t);
  }, []);

  const fmtNow = (d: Date) => {
    const p = (n: number) => String(n).padStart(2, '0');
    return `${p(d.getDate())}.${p(d.getMonth() + 1)}.${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}:${p(d.getSeconds())}`;
  };

  // Typewriter effect state for the Hero cabinet button
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const currentPhrase = TYPEWRITER_PHRASES[phraseIndex];
    let timer: NodeJS.Timeout;

    if (!isDeleting) {
      // Typing phase: type letter by letter (~65ms)
      if (displayText.length < currentPhrase.length) {
        timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length + 1));
        }, 65);
      } else {
        // Full phrase displayed: wait for 4 seconds (4000ms)
        timer = setTimeout(() => {
          setIsDeleting(true);
        }, 4000);
      }
    } else {
      // Deleting phase: backspace quickly (~30ms)
      if (displayText.length > 0) {
        timer = setTimeout(() => {
          setDisplayText(currentPhrase.slice(0, displayText.length - 1));
        }, 30);
      } else {
        // Fully cleared: short pause (~250ms), then move to next phrase
        timer = setTimeout(() => {
          setIsDeleting(false);
          setPhraseIndex((prev) => (prev + 1) % TYPEWRITER_PHRASES.length);
        }, 250);
      }
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, phraseIndex]);

  const toggleFaq = (id: string) => {
    setOpenFaqId(openFaqId === id ? null : id);
  };

  const getScenarioIcon = (iconName: string) => {
    switch (iconName) {
      case 'Search': return <Search className="w-5 h-5 text-blue-600" />;
      case 'ShoppingBag': return <ShoppingBag className="w-5 h-5 text-emerald-600" />;
      case 'PackageCheck': return <PackageCheck className="w-5 h-5 text-indigo-600" />;
      case 'Calculator': return <CalcIcon className="w-5 h-5 text-purple-600" />;
      case 'FileCheck2': return <FileCheck2 className="w-5 h-5 text-blue-600" />;
      case 'Store': return <Store className="w-5 h-5 text-amber-600" />;
      case 'Container': return <Container className="w-5 h-5 text-teal-600" />;
      case 'Globe2': return <Globe2 className="w-5 h-5 text-amber-600" />;
      default: return <Sparkles className="w-5 h-5 text-blue-600" />;
    }
  };

  return (
    <div className="et-home space-y-8 sm:space-y-12 lg:space-y-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative pt-4 pb-5 sm:pt-10 sm:pb-10 overflow-hidden bg-gradient-to-b from-slate-50 via-white to-slate-50 border-b border-slate-200/60">
        
        {showJourney ? <CargoJourney /> : (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#e2e8f0_1px,transparent_1px),linear-gradient(to_bottom,#e2e8f0_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-40" />
        )}

        <div className="max-w-7xl mx-auto px-4 relative z-10 space-y-10">
          
          <div className="max-w-4xl mx-auto text-center space-y-4 sm:space-y-6">
            


            {/* H1 Headline */}
            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black text-slate-950 tracking-tight leading-[1.1]">
              Официальный импорт из Китая <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-orange-600 to-amber-600">для бизнеса</span>
            </h1>

            {/* Subtitle */}
            <p className="text-base sm:text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto font-normal">
              Оставьте ссылку на товар или обсудите инвойс с менеджером. До закупки рассчитаем доставку, пошлину, НДС и себестоимость единицы. Проверим поставщика, оформим ввоз и подготовим документы для бухгалтерии.
            </p>

            {/* Hero CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  onOpenLeadModal('Официальный импорт: расчёт себестоимости');
                  trackEvent('lead_start', { source: 'hero_primary' });
                }}
                className="w-full sm:w-auto bg-gradient-to-r from-orange-600 to-amber-600 hover:from-orange-500 hover:to-amber-500 text-white font-bold text-base px-8 py-4 rounded-2xl shadow-xl shadow-orange-600/25 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
              >
                <span>Рассчитать поставку</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <a
                href={withTrackingParams('https://my.express-today.ru/registration')}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => trackEvent('cabinet_registration_click', { source: 'hero_typewriter_btn' })}
                className="w-full sm:w-[310px] h-[58px] bg-slate-900 hover:bg-slate-800 text-white font-bold text-base px-6 rounded-2xl shadow-md hover:shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98 shrink-0 group border border-slate-800 select-none"
                title="Регистрация в личном кабинете Express Today"
              >
                <span className="flex items-center justify-center min-w-0">
                  <span className="whitespace-nowrap tracking-tight">{displayText}</span>
                  <span className="w-[2px] h-4.5 bg-orange-400 ml-1 inline-block animate-pulse shrink-0" aria-hidden="true"></span>
                </span>
                <ExternalLink className="w-4 h-4 text-orange-400 shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            </div>

            {showDeliveryProofBlocks && (
              <a href="#offers" className="inline-flex items-center min-h-11 font-semibold text-blue-800 underline underline-offset-4"
                onClick={() => trackEvent('commercial_offer_link', { source: 'hero' })}>
                Посмотреть 4 примера расчёта ↓
              </a>
            )}

            {showJourney && (
              <div data-journey-road aria-hidden="true" className="pointer-events-none h-[clamp(142px,19svh,200px)]" />
            )}

            {/* Eyebrow & Platform Badges */}
            <div className="flex flex-wrap items-center justify-center gap-2 max-w-4xl mx-auto">
              {/* Main Service Process Pill with orange dot */}
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100/90 border border-orange-200 text-orange-950 text-xs font-bold uppercase tracking-wider shadow-xs animate-in fade-in duration-300">
                <span className="w-2 h-2 rounded-full bg-orange-600 animate-pulse"></span>
                <span>Закупка у поставщиков и на площадках</span>
              </div>

              {/* 1688 Badge */}
              <a
                 href="/vikup-1688-alibaba" onClick={(e) => { e.preventDefault(); onNavigate('/vikup-1688-alibaba'); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-orange-300 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all cursor-pointer active:scale-95 group"
                title="Оптовый выкуп с 1688.com"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="group-hover:text-orange-600 transition-colors">1688</span>
              </a>

              {/* ALIBABA Badge */}
              <a
                 href="/vikup-1688-alibaba" onClick={(e) => { e.preventDefault(); onNavigate('/vikup-1688-alibaba'); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-orange-300 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all cursor-pointer active:scale-95 group"
                title="Оптовый выкуп с Alibaba.com"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="group-hover:text-orange-600 transition-colors">ALIBABA</span>
              </a>

              {/* POIZON Badge */}
              <a
                 href="/vikup-poizon-tmall-taobao" onClick={(e) => { e.preventDefault(); onNavigate('/vikup-poizon-tmall-taobao'); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all cursor-pointer active:scale-95 group"
                title="Выкуп с POIZON (Dewu)"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="group-hover:text-emerald-600 transition-colors">POIZON</span>
              </a>

              {/* TMALL Badge */}
              <a
                 href="/vikup-poizon-tmall-taobao" onClick={(e) => { e.preventDefault(); onNavigate('/vikup-poizon-tmall-taobao'); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-red-300 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all cursor-pointer active:scale-95 group"
                title="Выкуп с TMALL.com"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="group-hover:text-red-600 transition-colors">TMALL</span>
              </a>

              {/* TAOBAO Badge */}
              <a
                 href="/vikup-poizon-tmall-taobao" onClick={(e) => { e.preventDefault(); onNavigate('/vikup-poizon-tmall-taobao'); }}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-slate-50 border border-slate-200 hover:border-orange-300 text-slate-900 text-xs font-extrabold uppercase tracking-wider shadow-xs transition-all cursor-pointer active:scale-95 group"
                title="Выкуп с TAOBAO.com"
              >
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0"></span>
                <span className="group-hover:text-orange-600 transition-colors">TAOBAO</span>
              </a>
            </div>

            {/* Trust Block - 4 Interactive Facts */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6">
              <a
                href="/dokumenty-soprovozhdayushchie-postavku-gruzov"
                onClick={(e) => { e.preventDefault(); onNavigate('/dokumenty-soprovozhdayushchie-postavku-gruzov'); }}
                className="block bg-white/90 hover:bg-orange-50/80 backdrop-blur-xs p-4 rounded-2xl border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-md text-left space-y-1 transition-all cursor-pointer active:scale-98 group"
              >
                <div className="w-8 h-8 rounded-lg bg-emerald-100 group-hover:bg-emerald-200 text-emerald-700 flex items-center justify-center transition-colors">
                  <FileCheck2 className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors">Документы поставок</div>
                <div className="text-sm text-slate-600">УПД или ДТ по вашему договору</div>
              </a>

              <a
                href="/konsolidaciya-tovara-v-kitaye"
                onClick={(e) => { e.preventDefault(); onNavigate('/konsolidaciya-tovara-v-kitaye'); }}
                className="block bg-white/90 hover:bg-orange-50/80 backdrop-blur-xs p-4 rounded-2xl border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-md text-left space-y-1 transition-all cursor-pointer active:scale-98 group"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 group-hover:bg-orange-200 text-orange-700 flex items-center justify-center transition-colors">
                  <PackageCheck className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors">Фото, вес и объем в ЛК</div>
                <div className="text-sm text-slate-600">Точные замеры со склада КНР</div>
              </a>

              <div 
                onClick={() => {
                  const elem = document.getElementById('cabinet-video-showcase');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/90 hover:bg-orange-50/80 backdrop-blur-xs p-4 rounded-2xl border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-md text-left space-y-1 transition-all cursor-pointer active:scale-98 group"
              >
                <div className="w-8 h-8 rounded-lg bg-amber-100 group-hover:bg-amber-200 text-amber-700 flex items-center justify-center transition-colors">
                  <Layers className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors">Консолидация заказов</div>
                <div className="text-sm text-slate-600">Сбор от разных поставщиков</div>
              </div>

              <div 
                onClick={() => {
                  const elem = document.getElementById('tracking');
                  if (elem) elem.scrollIntoView({ behavior: 'smooth' });
                }}
                className="bg-white/90 hover:bg-orange-50/80 backdrop-blur-xs p-4 rounded-2xl border border-slate-200/90 hover:border-orange-400 shadow-xs hover:shadow-md text-left space-y-1 transition-all cursor-pointer active:scale-98 group"
              >
                <div className="w-8 h-8 rounded-lg bg-orange-100 group-hover:bg-orange-200 text-orange-700 flex items-center justify-center transition-colors">
                  <Truck className="w-5 h-5" />
                </div>
                <div className="text-sm font-bold text-slate-900 group-hover:text-orange-600 transition-colors">Прозрачный трекинг</div>
                <div className="text-sm text-slate-600">Все этапы пути в реальном времени</div>
              </div>
            </div>

            {/* Бейдж-ссылка: «Статусы и сроки доставки Express Today {дата время}» */}
            <div className="pt-2">
              <a
                href="/dostavka"
                onClick={(e) => { e.preventDefault(); onNavigate('/dostavka'); }}
                className="inline-flex items-center gap-2.5 bg-slate-900 hover:bg-slate-800 text-white pl-4 pr-3.5 py-2.5 rounded-xl text-sm font-semibold border border-slate-700/60 shadow-md hover:shadow-lg transition-all cursor-pointer group"
              >
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
                </span>
                <span className="text-slate-300">Статусы и сроки доставки Express Today</span>
                <span className="font-bold text-white tabular-nums">{fmtNow(now)}</span>
                <ChevronRight className="w-4 h-4 text-orange-400 group-hover:translate-x-0.5 transition-transform" />
              </a>
            </div>

          </div>

        </div>
      </section>

      {showDeliveryProofBlocks && (
        <div id="offers" className="scroll-mt-24 max-w-7xl mx-auto px-4">
          <IndividualDeliveryCalculation
            onOpenLeadModal={onOpenDirectLeadModal || onOpenLeadModal}
          />
        </div>
      )}

      <OfficialLegalEntitySection onOpenLeadModal={onOpenLeadModal} />

      {/* Dedicated Video Showcase for LK Consolidation & Shipping */}
      <div id="cabinet-video-showcase" className="max-w-7xl mx-auto px-4">
        <CabinetVideoShowcase onOpenLeadModal={onOpenLeadModal} />
      </div>

      {showDeliveryProofBlocks && (
        <div className="max-w-7xl mx-auto px-4 space-y-8 lg:space-y-10">
          <DeliveryStatusSection
            onOpenLeadModal={onOpenLeadModal}
            stabilityTitle="Стабильность поставок – залог успешного будущего"
            testHomeVariant
          />
        </div>
      )}

      {/* Customer Scenario Selector ("Какая задача у вас сейчас?") */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="space-y-6">
          
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-3">
            <div>
              <div className="text-sm font-bold uppercase tracking-wider text-orange-600 mb-1">Сценарии решения</div>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900">Какая задача у вас сейчас?</h2>
            </div>
            <p className="text-sm text-slate-600 max-w-md">
              Выберите ваше направление — система предзаполнит нужные данные для мгновенного ответа
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {customerScenarios.map(scen => (
              <a
                key={scen.id}
                href={scen.targetSlug || '/raschet-stoimosti-dostavki-gruza-iz-kitaja'}
                onClick={(e) => {
                  e.preventDefault();
                  trackEvent('select_request_type', { requestType: scen.requestType });
                  if (scen.targetSlug && scen.targetSlug !== '/raschet-stoimosti-dostavki-gruza-iz-kitaja') {
                    onNavigate(scen.targetSlug);
                  } else {
                    onOpenLeadModal(scen.requestType);
                  }
                }}
                className="bg-white rounded-2xl border border-slate-200/90 p-5 shadow-xs hover:shadow-xl hover:border-orange-400 transition-all cursor-pointer group flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="w-10 h-10 rounded-xl bg-slate-100 group-hover:bg-orange-50 flex items-center justify-center transition-colors">
                      {getScenarioIcon(scen.iconName)}
                    </div>
                    {scen.badge && (
                      <span className="text-xs font-bold px-2.5 py-0.5 rounded-md bg-slate-100 text-slate-700 group-hover:bg-orange-100 group-hover:text-orange-900 transition-colors">
                        {scen.badge}
                      </span>
                    )}
                  </div>
                  <h3 className="font-bold text-slate-900 text-base group-hover:text-orange-600 transition-colors">
                    {scen.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {scen.description}
                  </p>
                </div>

                <div className="flex items-center gap-1 text-sm font-bold text-orange-600 group-hover:translate-x-1 transition-transform">
                  <span>Выбрать сценарий</span>
                  <ChevronRight className="w-4 h-4" />
                </div>
              </a>
            ))}
          </div>

        </div>
      </section>



      {/* How It Works - 6-Step Workflow Schema */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-br from-amber-50/80 via-white to-orange-50/80 text-slate-900 rounded-3xl p-6 sm:p-12 border border-orange-200/80 space-y-8 shadow-xl">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="text-sm font-bold uppercase tracking-wider text-orange-600">Прозрачный процесс</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-950">Как мы работаем</h2>
            <p className="text-sm sm:text-base text-slate-600">
              Понятные 6 шагов от первого обращения до получения партии груза
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { num: '01', title: 'Заявка и расчет', text: 'Оставляете заявку, ссылку на товар или инвойс поставщика. Менеджер производит расчет.' },
              { num: '02', title: 'Уточнение деталей', text: 'Согласуем категорию товара, объемы, требуемые документы и тип транспортировки.' },
              { num: '03', title: 'Выкуп или приемка', text: 'Выкупаем за 24ч или принимаем партию от вашей фабрики на складе в Гуанчжоу.' },
              { num: '04', title: 'Проверка и упаковка', text: 'Проверяем брак, делаем фотоотчет в ЛК, упаковываем в жесткую обрешетку.' },
              { num: '05', title: 'Международная доставка', text: 'Отправляем груз выбранным маршрутом с полным отслеживанием на пути в РФ.' },
              { num: '06', title: 'Получение в России', text: 'Выдача со склада в Москве, отправка через ТК в ваш город или доставка на маркетплейс.' },
            ].map(step => (
              <div key={step.num} className="bg-white rounded-2xl p-5 border border-orange-200/80 shadow-sm hover:shadow-md transition-shadow space-y-2 relative">
                <div className="text-3xl font-black text-orange-600 font-mono">{step.num}</div>
                <h3 className="text-base font-bold text-slate-900">{step.title}</h3>
                <p className="text-sm text-slate-600 leading-relaxed">{step.text}</p>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Тестовый блок приходов (страница /test2) — между «Как мы работаем» и «Мы работаем официально» */}
      {showDailyArrivals && (
        <div className="max-w-7xl mx-auto px-4">
          <DailyArrivalsBlock />
        </div>
      )}

      {/* Центр сообщений: промо «Отсрочка платежа» + ТТН-пуши единой колонкой */}
      <ToastCenter
        onOpenLeadModal={onOpenDirectLeadModal || onOpenLeadModal}
        showTtnHideAction={showDeliveryProofBlocks}
      />

      {/* Official Chinese Legal Entity Block ("Мы работаем официально") */}


      {/* Core Services Grid */}
      <section className="max-w-7xl mx-auto px-4">
        <div className="space-y-8">
          
          <div className="text-center space-y-2 max-w-2xl mx-auto">
            <div className="text-sm font-bold uppercase tracking-wider text-orange-600">Наши возможности</div>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Комплексные логистические услуги</h2>
            <p className="text-sm sm:text-base text-slate-600">
              Сопровождаем цепочку поставок от поиска фабрики в КНР до выдачи товара на складе в РФ
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {coreServices.map(srv => (
              <div
                key={srv.id}
                className="bg-white rounded-3xl border border-slate-200/90 p-6 shadow-xs hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center font-bold">
                    <Box className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 leading-snug">{srv.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{srv.shortDesc}</p>

                  <ul className="space-y-2 pt-2 border-t border-slate-100">
                    {srv.features.map((feat, idx) => (
                      <li key={idx} className="text-sm text-slate-700 flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-2">
                  <a
                    href={`/${srv.slug}`}
                    onClick={(e) => { e.preventDefault(); onNavigate(`/${srv.slug}`); }}
                    className="w-full bg-slate-100 hover:bg-orange-600 hover:text-white text-slate-800 font-semibold text-sm py-2.5 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1"
                  >
                    <span>Подробнее об услуге</span>
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Client Cabinet Walkthrough Component */}
      <CabinetWalkthrough />

      {/* Independent Tracking Module Anchor */}
      <div className="max-w-7xl mx-auto px-4">
        <TrackingWidget />
      </div>

      {/* Delivery Calculator Widget */}
      <section className="max-w-7xl mx-auto px-4">
        <CalculatorWidget onOpenLeadModal={onOpenLeadModal} />
      </section>

      {/* Trust & Searchable FAQ Accordions */}
      <section className="max-w-7xl mx-auto px-4 space-y-8">
        
        <div className="text-center space-y-2 max-w-2xl mx-auto">
          <div className="text-xs font-bold uppercase tracking-wider text-blue-600">Вопросы и ответы</div>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-slate-900">Ответы на частые вопросы</h2>
          <p className="text-xs sm:text-sm text-slate-500">
            Подробная информация о выкупе, складе в КНР, проверке и получении
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {faqList.map(faq => (
            <div
              key={faq.id}
              className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden transition-all"
            >
              <button
                onClick={() => toggleFaq(faq.id)}
                className="w-full text-left p-4 sm:p-5 font-bold text-sm sm:text-base text-slate-900 flex items-center justify-between gap-4 cursor-pointer hover:text-blue-600"
              >
                <span>{faq.question}</span>
                <ChevronDown className={`w-5 h-5 text-slate-400 transition-transform shrink-0 ${openFaqId === faq.id ? 'rotate-180 text-blue-600' : ''}`} />
              </button>

              {openFaqId === faq.id && (
                <div className="px-4 pb-5 sm:px-5 sm:pb-6 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 animate-in fade-in duration-150">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>

      </section>

    </div>
  );
};
