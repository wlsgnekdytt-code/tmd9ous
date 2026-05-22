import { Player, Ranking, ShopItem } from './types';

export const initialPlayers: Player[] = [
  {
    name: '조현우',
    number: 21,
    position: 'GK',
    hint: '빛현우, 압도적인 반사신경을 가진 수문장',
    birthDate: '1991.09.25',
    caps: '25 + (국가대표 주전 키퍼)',
    height: '189cm',
    description: '대한민국 국가대표 수문장이자 울산 HD FC의 뚫리지 않는 방패. 미친 반사신경과 안정감으로 골문을 지킵니다.'
  },
  {
    name: '주민규',
    number: 18,
    position: 'FW',
    hint: 'K리그 득점왕 출신의 강력한 타겟맨 스트라이커',
    birthDate: '1990.04.13',
    caps: '8 (국가대표 공격수)',
    height: '183cm',
    description: 'K리그 최고의 피니셔. 골 냄새를 맡는 탁월한 위치 선정과 강력한 슈팅력으로 빌드업 축구의 마침표를 찍습니다.'
  },
  {
    name: '엄원상',
    number: 11,
    position: 'MF',
    hint: '엄살라, 엄청난 스피드로 측면을 허무는 윙어',
    birthDate: '1999.01.06',
    caps: '7 (국가대표 윙어)',
    height: '173cm',
    description: '공보다 빠른 사나이. 우측 측면에서 엄청난 가속도로 수비진을 초토화하는 울산 HD의 핵심 크랙입니다.'
  },
  {
    name: '설영우',
    number: 66,
    position: 'DF',
    hint: '좌우 풀백을 모두 소화하는 국가대표 수비수',
    birthDate: '1998.12.05',
    caps: '16 (국가대표 풀백)',
    height: '180cm',
    description: '울산 로컬보이 출신의 수비 천재. 탄탄한 대인 마크력과 왕성한 오버래핑 능력으로 공수 전반에 활약합니다.'
  },
  {
    name: '이청용',
    number: 27,
    position: 'MF',
    hint: '블루 드래곤, 뛰어난 테크닉과 경험을 가진 베테랑',
    birthDate: '1988.07.02',
    caps: '90 (레전드 미드필더)',
    height: '180cm',
    description: '‘블루 드래곤’이라는 별명에 걸맞게 여유로운 탈압박과 환상적인 조율로 울산 전체의 리듬을 지배하는 살아있는 레전드.'
  },
  {
    name: '김기희',
    number: 4,
    position: 'DF',
    hint: '울산의 든든한 캡틴이자 노련한 센터백',
    birthDate: '1989.07.13',
    caps: '28 (국가대표 센터백)',
    height: '187cm',
    description: '울산 HD FC의 주장이자 수비진의 리더. 강력한 제공권 소유자이며 위기 순간마다 깔끔한 태클로 위기를 넘깁니다.'
  },
  {
    name: '루빅손',
    number: 10,
    position: 'MF',
    hint: '스웨덴 특급, 저돌적인 돌파가 강점인 미드필더',
    birthDate: '1993.10.20',
    caps: '스웨덴 리그 베테랑',
    height: '182cm',
    description: '칠전팔기 투지의 상징. 지치지 않고 측면과 중앙을 흔드는 활동량과 수비 가담으로 수많은 팬들의 사랑을 받습니다.'
  },
  {
    name: '보야니치',
    number: 8,
    position: 'MF',
    hint: '중원을 장악하는 테크니션, 정확한 패스 능력',
    birthDate: '1994.11.30',
    caps: '스웨덴 국가대표 출신',
    height: '182cm',
    description: '스웨덴 테크니션 미드필더. 정교한 롱패스와 스루패스 능력으로 경기 방향을 단번에 바꾸는 능력을 자랑합니다.'
  },
  {
    name: '이명재',
    number: 13,
    position: 'DF',
    hint: '왼발의 마법사, 날카로운 크로스를 자랑하는 풀백',
    birthDate: '1993.11.04',
    caps: 'K리그 올스타 풀백',
    height: '182cm',
    description: '왼발의 전술적 열쇠. 측면 오버랩 후 파고드는 정교한 크로스와 위협적인 프리킥으로 어시스트를 적립하는 든든한 풀백.'
  },
  {
    name: '강윤구',
    number: 30,
    position: 'MF',
    hint: '울산의 미래를 책임지는 촉망받는 유망주',
    birthDate: '2002.04.08',
    caps: 'U-23 청소년 대표',
    height: '177cm',
    description: '새로운 앙팡 테리블. 좁은 공간에서 환상적인 발재간과 창의적인 턴 동작으로 공격의 윤활유 역할을 수행합니다.'
  }
];

export const initialRankings: Ranking[] = [
  { id: 'rank-1', name: '처용전사_1998', score: 100, date: '2026.05.20', tier: '처용 전설' },
  { id: 'rank-2', name: '울산타이거즈', score: 95, date: '2026.05.21', tier: '명예 호랑이' },
  { id: 'rank-3', name: '빛현우팬클럽', score: 90, date: '2026.05.22', tier: '명예 호랑이' },
  { id: 'rank-4', name: 'K리그지존', score: 80, date: '2026.05.18', tier: '골수 서포터' },
  { id: 'rank-5', name: '동구막걸리덕후', score: 70, date: '2026.05.19', tier: '골수 서포터' },
  { id: 'rank-6', name: '문수경기장순례자', score: 60, date: '2026.05.21', tier: '초보 우승자' },
  { id: 'rank-7', name: 'UlsanFCHero', score: 50, date: '2026.05.22', tier: '신입 서포터' }
];

export const initialShopItems: ShopItem[] = [
  {
    id: 'shop-1',
    name: '2026 Ulsan HD FC Home Uniform',
    price: 90,
    category: 'kit',
    imageUrl: '👕',
    description: '푸른 파도와 우승을 상징하는 골드 장식이 조화로운 2026시즌 어센틱 홈 유니폼 저지.',
    stock: 5,
    purchasedCount: 0
  },
  {
    id: 'shop-2',
    name: 'Cheoyong Jeonsa official Knit Scarf',
    price: 45,
    category: 'scarf',
    imageUrl: '🧣',
    description: '경기장 내 응원전 필수품. 고품질 아크릴 원사 직조로 선명한 서포터 로고가 새겨진 니트 머플러.',
    stock: 10,
    purchasedCount: 0
  },
  {
    id: 'shop-3',
    name: 'Champion\'s Gold Crest Metal Keyring',
    price: 20,
    category: 'souvenir',
    imageUrl: '🔑',
    description: '구단 최초의 엠블럼과 우승 레이블이 새겨진 고급 에폭시 메탈 에디션 키링.',
    stock: 20,
    purchasedCount: 0
  },
  {
    id: 'shop-4',
    name: 'Autographed Retro Classic Ball',
    price: 150,
    category: 'souvenir',
    imageUrl: '⚽',
    description: '구단 선수들의 레이저 프린팅 사인이 담긴 리미티드 32패널 빈티지 가죽 축구화 세팅 인테리어용 볼.',
    stock: 2,
    purchasedCount: 0
  },
  {
    id: 'shop-5',
    name: 'Ulsan Mascot "Mite" Silicon Keyring',
    price: 15,
    category: 'souvenir',
    imageUrl: '🐯',
    description: '울산의 사랑스러운 아기 호랑이 마스코트 "미타" 실리콘 피규어 액세서리.',
    stock: 30,
    purchasedCount: 0
  },
  {
    id: 'shop-6',
    name: 'Dynamic Stadium Fleece Cap',
    price: 35,
    category: 'scarf',
    imageUrl: '🧢',
    description: '문수 구장의 쌀쌀한 밤 바람도 기분 좋게 차단해주는 로고 자수 스트릿 볼캡.',
    stock: 12,
    purchasedCount: 0
  }
];
