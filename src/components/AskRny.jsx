import { useEffect, useRef, useState } from 'react';
import { FiArrowUpRight, FiChevronDown, FiClock, FiCoffee, FiMapPin, FiMessageCircle, FiPhone, FiShoppingBag, FiWifi, FiX } from 'react-icons/fi';
import { FaParking } from 'react-icons/fa';
import { address, call, directions, phone, useCafeStatus } from '../utils/cafe';
import Order from './order/Order';
import './AskRny.css';

function Questions({ ko }) {
  const [selected, setSelected] = useState(null);
  const { open, today } = useCafeStatus();
  const questions = [
    [FiClock, ko ? '오늘 영업시간은 어떻게 되나요?' : 'Are you open today?',
      ko ? `지금은 영업 ${open ? '중입니다' : '시간이 아닙니다'}. 오늘 정규 영업시간은 LA 기준 ${today}입니다.`
        : `We’re ${open ? 'open' : 'closed'} now. Today’s regular hours are ${today} (LA time).`],
    [FiMapPin, ko ? '매장이 어디에 있나요?' : 'How do I get there?',
      address, <a href={directions}>{ko ? '길찾기' : 'Get directions'} <FiArrowUpRight/></a>],
    [FaParking, ko ? '주차가 가능한가요?' : 'Is parking available?',
      ko ? '오전 11시 이후에는 발렛 주차를 이용하실 수 있어요.' : 'Valet parking is available after 11 AM.'],
    [FiWifi, ko ? '노트북을 사용해도 되나요?' : 'Can I bring my laptop?',
      ko ? '네, 노트북 사용이 가능하고 무료 Wi-Fi를 이용하실 수 있어요.' : 'Yes, laptops are welcome and Wi-Fi is free.'],
    [FiShoppingBag, ko ? '메뉴 확인과 주문은 어디서 하나요?' : 'Where can I see the menu?',
      ko ? 'Toast에서 현재 메뉴와 가격을 확인하고 픽업 주문을 하실 수 있어요.' : 'Visit Toast for our current menu, prices and pickup orders.',
      <Order placement="faq" label="faq_order">{ko ? '메뉴 보기 및 주문' : 'View menu & order'} <FiArrowUpRight/></Order>],
    [FiPhone, ko ? '다른 문의는 어떻게 하나요?' : 'How can I reach the café?',
      ko ? '영업시간에 매장으로 전화해 주세요.' : 'Call us during opening hours.',
      <a href={call}><FiPhone/> {phone}</a>],
  ];
  return <div className="ask-list">
    {questions.map(([Icon, title, answer, action], index) => {
      const active = selected === index;
      return <div key={index}>
        <button aria-expanded={active} aria-controls={'answer-' + index}
          onClick={() => setSelected(active ? null : index)}>
          <Icon aria-hidden="true"/>{title}<FiChevronDown aria-hidden="true"/>
        </button>
        <div id={'answer-' + index} hidden={!active} className="ask-answer">{answer}{action}</div>
      </div>;
    })}
  </div>;
}

export default function AskRny() {
  const [open, setOpen] = useState(false);
  const [ko, setKo] = useState(() => navigator.language.startsWith('ko'));
  const launcher = useRef(null);
  const root = useRef(null);
  const close = useRef(null);

  useEffect(() => {
    if (!open) return;
    close.current.focus();
    function outside(event) {
      if (!root.current.contains(event.target)) setOpen(false);
    }
    document.addEventListener('pointerdown', outside);
    document.addEventListener('focusin', outside);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('focusin', outside);
    };
  }, [open]);

  function dismiss() {
    setOpen(false);
    launcher.current.focus();
  }

  return <div className="ask" ref={root} lang={ko ? 'ko' : 'en'}
    onKeyDown={event => { if (event.key === 'Escape' && open) dismiss(); }}>
    <button ref={launcher} className="ask-launch" aria-expanded={open} aria-controls="ask-panel"
      onClick={() => setOpen(!open)}><FiMessageCircle/>Ask RNY</button>
    <section id="ask-panel" hidden={!open} aria-label="Ask RNY">
      <div className="ask-top">
        <FiCoffee/> Ask RNY
        <button onClick={() => setKo(!ko)} lang={ko ? 'en' : 'ko'}>{ko ? 'English' : '한국어'}</button>
        <button ref={close} onClick={dismiss} aria-label={ko ? '닫기' : 'Close questions'}><FiX/></button>
      </div>
      <p>{ko ? '궁금한 질문을 선택해 주세요.' : 'Choose a question for a quick answer.'}</p>
      {open && <Questions ko={ko}/>}
    </section>
  </div>;
}
