/* i18n dictionary for Gothic Chest Resolver, plus the language context. */
import { createContext, useContext } from 'react'
import type { Lang } from './types'

export type TVars = Record<string, string | number>
export type TFunc = (key: string, vars?: TVars) => string

const I18N: Record<Lang, Record<string, string>> = {
  pl: {
    subtitle: 'Solver suwanych zamków — ustaw każdą płytkę na środku (pozycja 4)',
    cfg: 'Konfiguracja',
    plateCount: 'Liczba płytek',
    range: 'od 3 do 6',
    initPos: 'Pozycje początkowe',
    plate: 'Płytka',
    deps: 'Zależności',
    depHint:
      'Gdy ruszasz płytkę główną, płytka zależna przesuwa się razem z nią — w tym samym albo przeciwnym kierunku. Zależności są kierunkowe: możesz ustawić, że ruch płytki 1 rusza 2, a ruch płytki 2 rusza 1 i 3 — dodaj po prostu osobną regułę dla każdej. Jedna płytka może pociągać kilka innych.',
    depMove: 'Ruch',
    depMoves: 'rusza',
    dirSame: 'ten sam',
    dirOpp: 'przeciwny',
    addDep: '+ Dodaj zależność',
    depEmpty: 'Brak zależności — każda płytka rusza się samodzielnie.',
    depInvalid: 'Płytka nie może ruszać samej siebie.',
    solve: 'Rozwiąż zamek',
    controls: 'Sterowanie',
    invertLabel: 'Klawisz przeciwny do ruchu (jak w grze)',
    invertHint:
      'W grze, aby pchnąć płytkę w prawo, wciskasz strzałkę w lewo. Pokazujemy klawisz do wciśnięcia.',
    lock: 'Zamek',
    leftToRight: 'Płytki liczone od lewej do prawej.',
    moveOf: 'Ruch {x} z {y}',
    opened: 'Zamek otwarty',
    right: 'w prawo',
    left: 'w lewo',
    press: 'wciśnij',
    youMove: 'ruszasz tę',
    solution: 'Rozwiązanie',
    idle: 'Ustaw zamek po lewej i kliknij „Rozwiąż”, aby zobaczyć kolejność ruchów.',
    noSolution: 'Brak rozwiązania',
    noSolutionHint:
      'Przy tych zależnościach nie da się ustawić wszystkich płytek na pozycji 4. Sprawdź kierunki zależności albo pozycje początkowe — czasem dwie płytki blokują się nawzajem na krawędziach.',
    alreadySolved: 'Już ustawione!',
    solHead: 'Wykonaj ruchy w tej kolejności:',
    also: 'pociąga:',
    legendPrimary: 'płytka, którą ruszasz',
    legendFollower: 'pociągana razem',
    share: 'Udostępnij układ',
    shareHint: 'Skopiuj link — kto go otworzy, dostanie ten sam układ gotowy do rozwiązania.',
    copyLink: 'Kopiuj link',
    copied: 'Skopiowano!',
    importPaste: 'Wklej link, aby wczytać układ…',
    importBtn: 'Wczytaj',
    importBad: 'Nieprawidłowy link.',
    loadedFromLink: 'Wczytano układ z linku.',
  },
  en: {
    subtitle: 'Sliding-lock solver — set every plate to the centre (position 4)',
    cfg: 'Configuration',
    plateCount: 'Number of plates',
    range: 'from 3 to 6',
    initPos: 'Starting positions',
    plate: 'Plate',
    deps: 'Dependencies',
    depHint:
      'When you move a driver plate, the dependent plate slides along with it — in the same or the opposite direction. Dependencies are directional: you can set that moving plate 1 moves 2, while moving plate 2 moves 1 and 3 — just add a separate rule for each. One plate can drag several others.',
    depMove: 'Moving',
    depMoves: 'moves',
    dirSame: 'same',
    dirOpp: 'opposite',
    addDep: '+ Add dependency',
    depEmpty: 'No dependencies — every plate moves on its own.',
    depInvalid: 'A plate cannot move itself.',
    solve: 'Solve the lock',
    controls: 'Controls',
    invertLabel: 'Key opposite to motion (as in game)',
    invertHint: 'In the game, to push a plate right you press the left arrow. We show the key to press.',
    lock: 'Lock',
    leftToRight: 'Plates are numbered left to right.',
    moveOf: 'Move {x} of {y}',
    opened: 'Lock opened',
    right: 'right',
    left: 'left',
    press: 'press',
    youMove: 'move this',
    solution: 'Solution',
    idle: 'Set up the lock on the left and click “Solve” to see the move order.',
    noSolution: 'No solution',
    noSolutionHint:
      'With these dependencies it is impossible to set every plate to position 4. Check the dependency directions or the starting positions — sometimes two plates block each other at the edges.',
    alreadySolved: 'Already solved!',
    solHead: 'Perform the moves in this order:',
    also: 'also moves:',
    legendPrimary: 'plate you move',
    legendFollower: 'dragged along',
    share: 'Share layout',
    shareHint: 'Copy the link — whoever opens it gets the same layout, ready to solve.',
    copyLink: 'Copy link',
    copied: 'Copied!',
    importPaste: 'Paste a link to load a layout…',
    importBtn: 'Load',
    importBad: 'Invalid link.',
    loadedFromLink: 'Layout loaded from link.',
  },
  ru: {
    subtitle: 'Решатель сдвижных замков — поставь каждую пластину в центр (позиция 4)',
    cfg: 'Настройка',
    plateCount: 'Количество пластин',
    range: 'от 3 до 6',
    initPos: 'Начальные позиции',
    plate: 'Пластина',
    deps: 'Зависимости',
    depHint:
      'Когда двигаешь главную пластину, зависимая сдвигается вместе с ней — в ту же или в противоположную сторону. Зависимости направленные: можно задать, что сдвиг пластины 1 двигает 2, а сдвиг пластины 2 двигает 1 и 3 — просто добавь отдельное правило для каждой. Одна пластина может тянуть несколько других.',
    depMove: 'Сдвиг',
    depMoves: 'двигает',
    dirSame: 'та же',
    dirOpp: 'противоп.',
    addDep: '+ Добавить зависимость',
    depEmpty: 'Нет зависимостей — каждая пластина двигается сама по себе.',
    depInvalid: 'Пластина не может двигать саму себя.',
    solve: 'Решить замок',
    controls: 'Управление',
    invertLabel: 'Клавиша против движения (как в игре)',
    invertHint: 'В игре, чтобы толкнуть пластину вправо, жми стрелку влево. Показываем клавишу для нажатия.',
    lock: 'Замок',
    leftToRight: 'Пластины пронумерованы слева направо.',
    moveOf: 'Ход {x} из {y}',
    opened: 'Замок открыт',
    right: 'вправо',
    left: 'влево',
    press: 'нажми',
    youMove: 'двигаешь эту',
    solution: 'Решение',
    idle: 'Настрой замок слева и нажми «Решить», чтобы увидеть порядок ходов.',
    noSolution: 'Нет решения',
    noSolutionHint:
      'При таких зависимостях невозможно поставить все пластины в позицию 4. Проверь направления зависимостей или начальные позиции — иногда две пластины блокируют друг друга у краёв.',
    alreadySolved: 'Уже собрано!',
    solHead: 'Выполни ходы в таком порядке:',
    also: 'тянет:',
    legendPrimary: 'пластина, которую двигаешь',
    legendFollower: 'тянется вместе',
    share: 'Поделиться раскладкой',
    shareHint: 'Скопируй ссылку — кто её откроет, получит ту же раскладку, готовую к решению.',
    copyLink: 'Копировать ссылку',
    copied: 'Скопировано!',
    importPaste: 'Вставь ссылку, чтобы загрузить раскладку…',
    importBtn: 'Загрузить',
    importBad: 'Неверная ссылка.',
    loadedFromLink: 'Раскладка загружена из ссылки.',
  },
}

export const LANGS: { code: Lang; label: string }[] = [
  { code: 'pl', label: 'PL' },
  { code: 'en', label: 'EN' },
  { code: 'ru', label: 'RU' },
]

export function makeT(lang: Lang): TFunc {
  const dict = I18N[lang] || I18N.pl
  return function t(key, vars) {
    let s = dict[key] != null ? dict[key] : I18N.pl[key] != null ? I18N.pl[key] : key
    if (vars) for (const k in vars) s = s.replace('{' + k + '}', String(vars[k]))
    return s
  }
}

// pluralisation of the word "move(s)"
export function movesWord(n: number, lang: Lang): string {
  if (lang === 'en') return n === 1 ? 'move' : 'moves'
  if (lang === 'ru') {
    const l = n % 10
    const l2 = n % 100
    if (l === 1 && l2 !== 11) return 'ход'
    if (l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14)) return 'хода'
    return 'ходов'
  }
  // pl
  if (n === 1) return 'ruch'
  const l = n % 10
  const l2 = n % 100
  if (l >= 2 && l <= 4 && !(l2 >= 12 && l2 <= 14)) return 'ruchy'
  return 'ruchów'
}

export const LangCtx = createContext<{ lang: Lang; t: TFunc }>({
  lang: 'pl',
  t: (k: string) => k,
})

export const useT = () => useContext(LangCtx)

export { I18N }
