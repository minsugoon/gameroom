import { InvitationConfig } from '../types/invitation';

export const QUIZ_PRESETS: InvitationConfig[] = [
  {
    id: 'genius-sequence',
    presetLabel: '시퀀스 추리 (O T T F)',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '당신은 2027년 첫 번째 게임에 초대되었습니다. 아래의 자격을 증명하고 1808 입장 토큰을 획득하세요.',
    quizLabel: 'ENTRY TEST · LOGIC 01',
    questionText: '다음 나열된 알파벳의 규칙을 찾아 마지막 물음표(?)에 들어갈 한 글자를 입력하시오.',
    questionVisual: 'O   T   T   F   F   S   S   ?',
    hintText: '영어로 숫자를 세어보세요. One, Two, Three...',
    validAnswers: ['E', 'EIGHT', '8'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  },
  {
    id: 'hidden-word-boardgame',
    presetLabel: '히든워드 · 유사도 추리',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '당신은 2027년 첫 번째 게임에 초대되었습니다. 아래의 자격을 증명하고 1808 입장 토큰을 획득하세요.',
    quizLabel: 'ENTRY TEST · HIDDEN WORD',
    questionText: '아래 10개의 힌트 단어와 AI 유사도(%)를 종합하여 숨겨진 비밀 단어(정답)를 추리해 입력하시오.',
    questionVisual:
      '취미 (24%), 놀이 (38%), 승부 (45%), 전략 (52%), 규칙 (64%), 테이블 (71%), 주사위 (78%), 카드게임 (80%), 부루마불 (95%), 탁상게임 (98%)',
    hintText: '테이블 위에서 주사위나 카드 등을 활용해 전략과 규칙으로 승부를 겨루는 놀이입니다.',
    validAnswers: ['보드게임'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  },
  {
    id: 'devils-plan-1808',
    presetLabel: '데블스 플랜 · 대칭 암호',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '오직 규칙을 간파한 플레이어만이 문 너머의 피스를 손에 넣을 수 있습니다.',
    quizLabel: 'ENTRY TEST · SYMMETRY',
    questionText: '종이를 위아래로 180도 뒤집어 보아도 변하지 않고 그대로 읽히는 네 자리 입장 코드는 무엇인가?',
    questionVisual: '8 0 8 1  ↻  ? ? ? ?',
    hintText: '8081을 거꾸로 180도 회전시키면 어떤 네 자리 숫자가 될까요?',
    validAnswers: ['1808'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  },
  {
    id: 'new-start-cipher',
    presetLabel: '암호 해독 · 코드 치환',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '2027년의 시작을 함께할 소수의 플레이어에게만 이 암호가 전달되었습니다.',
    quizLabel: 'ENTRY TEST · CIPHER',
    questionText:
      '아래 예시의 암호 변환 규칙을 유추하여, 제시된 코드가 가리키는 영문 단어를 입력하시오.',
    questionVisual: '예시 : PEACE = 16 - 5 - 1 - 3 - 5\n문제 : 14 - 5 - 23 / 19 - 20 - 1 - 18 - 20',
    hintText: '알파벳 순서(A=1, B=2, ..., Z=26)를 숫자로 치환한 암호입니다. 14=N, 5=E, 23=W ...',
    validAnswers: ['NEW START', 'NEWSTART', 'new start', 'newstart'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  },
  {
    id: 'clock-angle-puzzle',
    presetLabel: '더 지니어스 · 반전 시계',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '당신의 관찰력과 추리력을 시험하는 첫 번째 관문입니다.',
    quizLabel: 'ENTRY TEST · TIME LOCK',
    questionText:
      "24시간제 디지털 시계가 '18:08'을 가리키고 있습니다. 이 시계를 위아래로 180도 거꾸로 뒤집어 보았을 때 화면에 표시되는 네 자리 숫자를 입력하시오.",
    questionVisual: '현재 시각 :  1 8 : 0 8   ↻ (180°)',
    hintText:
      '디지털 숫자 18:08을 180도 회전시키면 끝자리의 8이 맨 앞의 8로, 0은 0으로, 8은 8로, 맨 앞의 1은 끝자리 1로 바뀌어 8081이 됩니다.',
    validAnswers: ['8081', '80:81'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  },
  {
    id: 'counting-squares-10',
    presetLabel: '데블스 플랜 · 네모세기',
    loungeTitle: 'GAME ROOM 1808',
    invitationTitle: '비밀 초대장',
    subtitle: '당신은 2027년 첫 번째 게임에 초대되었습니다. 아래의 자격을 증명하고 1808 입장 토큰을 획득하세요.',
    quizLabel: 'ENTRY TEST · COUNTING SQUARES',
    questionText:
      '아래 4×4 격자판에서 직사각형(정사각형 포함)을 선택했을 때, 칸 안의 숫자 합이 목표 숫자(10)와 일치하는 네모는 총 몇 개인가? (빈칸은 0으로 계산)',
    questionVisual: 'TARGET: 10\n4 | 6 | . | 10\n6 | 4 | 15 | .\n. | 15 | 5 | 5\n10 | . | 5 | 5',
    hintText:
      '격자 위를 드래그해 합계가 10이 되는 영역을 찾아보세요. 10이 들어있는 구역(각 3개), 4와 6 구역(6개), 5와 5 구역(6개)을 모두 세어보세요.',
    validAnswers: ['18'],
    revealMessage: '2027년 1월 1일 Game Room 1808 - New Start - 초대합니다.',
    eventDate: '2027년 1월 1일 (금) PM 06:08',
    eventLocation: 'Game Room 1808 (상세 주소 개별 안내)',
    hostNote: '본 토큰 화면을 캡처하여 입장 시 호스트에게 제시해 주십시오.'
  }
];

export const DEFAULT_CONFIG: InvitationConfig = QUIZ_PRESETS[0];
