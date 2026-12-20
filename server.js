const http = require("http");
const crypto = require("crypto");

const PORT = process.env.PORT || 3000;
const rooms = new Map();

const token = () => crypto.randomBytes(24).toString("hex");

function roomCode() {
  let code;
  do {
    code = String(crypto.randomInt(100000, 1000000));
  } while (rooms.has(code));
  return code;
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = crypto.randomInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Вопросыыы

const questions = [
  ["💘 Романтика", "Где проведём идеальное свидание?",
    "🌊 У моря", "🌃 В городе", "🌲 В лесу", "🏠 Дома"],

  ["💘 Романтика", "Что сделаем первым делом при встрече?",
    "🫂 Обнимемся", "💋 Поцелуемся", "😂 Засмеёмся", "🥹 Будем смотреть друг на друга"],

  ["💘 Романтика", "Что лучше делать дождливым вечером?",
    "🎬 Смотреть кино", "🫂 Обниматься", "☕ Пить чай", "😴 Спать вместе"],

  ["💘 Романтика", "Куда отправимся в первое большое путешествие?",
    "🇮🇹 Италия", "🇯🇵 Япония", "🏝️ Мальдивы", "🇫🇷 Франция"],

  ["💘 Романтика", "Какой подарок приятнее?",
    "💌 Письмо", "💐 Цветы", "🎁 Сюрприз", "✈️ Путешествие"],

  ["💘 Романтика", "Какой будет наша идеальная ночь?",
    "🌌 Под звёздами", "🔥 У костра", "🛋️ Под пледом", "🚗 В дороге"],

  ["💘 Романтика", "Что будем готовить вместе?",
    "🍕 Пиццу", "🍣 Суши", "🍝 Пасту", "🍰 Тортик"],

  ["💘 Романтика", "Кого заведём в будущем?",
    "🐈 Котика", "🐕 Собаку", "🐇 Кролика", "🐈🐕 Всех сразу"],

  ["💘 Романтика", "Где лучше встретить рассвет?",
    "🌊 На пляже", "🏔️ В горах", "🌃 На крыше", "🛏️ В кровати"],

  ["💘 Романтика", "Какой фильм посмотрим вместе?",
    "👻 Ужасы", "😂 Комедию", "💕 Романтику", "🚀 Фантастику"],

  ["💘 Романтика", "Каким должен быть наш будущий дом?",
    "🏡 Загородным", "🏙️ В центре города", "🌊 У моря", "🌲 Среди деревьев"],

  ["💘 Романтика", "Что важнее всего в отношениях?",
    "🤍 Доверие", "❤️ Любовь", "😂 Юмор", "🫂 Забота"],

  ["💘 Романтика", "Как проведём свободное воскресенье?",
    "😴 Выспимся", "🚶 Погуляем", "🎮 Поиграем", "🍿 Устроим киномарафон"],

  ["💘 Романтика", "Какую совместную фотографию сделаем?",
    "💋 С поцелуем", "😂 Смешную", "🫂 В обнимку", "🪞 В зеркале"],

  ["💘 Романтика", "Какой сюрприз устроим друг другу?",
    "💐 Цветы", "🚪 Неожиданный приезд", "💌 Послание", "🍽️ Ужин"],

  ["😏 Флирт", "Куда хочется поцеловать партнёра?",
    "💋 В губы", "🤭 В щёку", "🥰 В лоб", "❤️ В шею"],

  ["😏 Флирт", "Что сильнее всего притягивает?",
    "👀 Взгляд", "🎙️ Голос", "😊 Улыбка", "🫂 Прикосновения"],

  ["😏 Флирт", "Какой поцелуй лучше?",
    "🥰 Нежный", "🔥 Страстный", "🤭 Неожиданный", "💞 Долгий"],

  ["😏 Флирт", "Что выберем прямо сейчас?",
    "💋 Поцелуй", "🫂 Объятия", "💌 Признание", "👀 Взгляд в глаза"],

  ["😏 Флирт", "Где будет самый красивый поцелуй?",
    "🌧️ Под дождём", "🌊 У моря", "🚗 В машине", "🌙 Под луной"],

  ["😏 Флирт", "Как лучше засыпать вместе?",
    "🫂 В обнимку", "🤝 За руки", "🥰 На плече", "😴 Каждый на своей подушке"],

  ["😏 Флирт", "Какой комплимент приятнее услышать?",
    "😍 О внешности", "🧠 О характере", "💞 О чувствах", "🔥 О привлекательности"],

  ["😏 Флирт", "Что способно заставить покраснеть?",
    "👀 Долгий взгляд", "💌 Сообщение", "💋 Поцелуй", "🎙️ Шёпот"],

  ["😏 Флирт", "Если бы сейчас оказались рядом на 10 минут?",
    "💋 Целовались бы", "🫂 Обнимались бы", "🥹 Рассматривали бы друг друга", "💬 Разговаривали бы"],

  ["😏 Флирт", "Какое сообщение хочется получить ночью?",
    "❤️ Я люблю тебя", "🥺 Я скучаю", "😏 Ты мне снишься", "🚪 Я у твоей двери"],

  ["😏 Флирт", "Что романтичнее?",
    "💃 Медленный танец", "🌙 Ночная прогулка", "🍓 Завтрак в постель", "🕯️ Ужин при свечах"],

  ["😏 Флирт", "Как лучше проявлять нежность?",
    "💋 Поцелуями", "🫂 Объятиями", "💬 Словами", "🎁 Поступками"],

  ["👀 Кто из нас", "Кто чаще ревнует?", "$A", "$B"],
  ["👀 Кто из нас", "Кто чаще скучает?", "$A", "$B"],
  ["👀 Кто из нас", "Кто больше любит обниматься?", "$A", "$B"],
  ["👀 Кто из нас", "Кто романтичнее?", "$A", "$B"],
  ["👀 Кто из нас", "Кто чаще смеётся?", "$A", "$B"],
  ["👀 Кто из нас", "Кто быстрее обижается?", "$A", "$B"],
  ["👀 Кто из нас", "Кто хитрее?", "$A", "$B"],
  ["👀 Кто из нас", "Кто любит поспать подольше?", "$A", "$B"],
  ["👀 Кто из нас", "Кто первым захочет поцеловаться?", "$A", "$B"],
  ["👀 Кто из нас", "Кто чаще думает о будущем?", "$A", "$B"],
  ["👀 Кто из нас", "Кто больше любит сюрпризы?", "$A", "$B"],
  ["👀 Кто из нас", "Кто первым напишет после ссоры?", "$A", "$B"],
  ["👀 Кто из нас", "Кто быстрее потратит миллион?", "$A", "$B"],
  ["👀 Кто из нас", "Кто чаще пересматривает фотографии?", "$A", "$B"],
  ["👀 Кто из нас", "Кто сильнее смущается?", "$A", "$B"],

  ["⚡ Быстрый выбор", "День или ночь?", "☀️ День", "🌙 Ночь"],
  ["⚡ Быстрый выбор", "Море или горы?", "🌊 Море", "🏔️ Горы"],
  ["⚡ Быстрый выбор", "Кошки или собаки?", "🐈 Кошки", "🐕 Собаки"],
  ["⚡ Быстрый выбор", "Нежность или страсть?", "🥰 Нежность", "🔥 Страсть"],
  ["⚡ Быстрый выбор", "Объятия или поцелуи?", "🫂 Объятия", "💋 Поцелуи"],
  ["⚡ Быстрый выбор", "Сладкое или солёное?", "🍫 Сладкое", "🍟 Солёное"],
  ["⚡ Быстрый выбор", "Рассвет или закат?", "🌅 Рассвет", "🌇 Закат"],
  ["⚡ Быстрый выбор", "Кино или прогулка?", "🎬 Кино", "🚶 Прогулка"],
  ["⚡ Быстрый выбор", "Пицца или суши?", "🍕 Пицца", "🍣 Суши"],
  ["⚡ Быстрый выбор", "Лето или зима?", "🏖️ Лето", "❄️ Зима"],
  ["⚡ Быстрый выбор", "Переписка или звонок?", "💌 Переписка", "📞 Звонок"],
  ["⚡ Быстрый выбор", "Планировать или импровизировать?", "📋 Планировать", "🎲 Импровизировать"],

  ["🧠 Интуиция", "Просто выберите одинаковый символ", "🌙", "🔥", "🦋", "🌹"],
  ["🧠 Интуиция", "Выберите один цвет", "🔴", "🔵", "🟣", "🟢"],
  ["🧠 Интуиция", "Какая дверь наша?", "🚪 1", "🚪 2", "🚪 3", "🚪 4"],
  ["🧠 Интуиция", "Выберите число, не думая", "1", "3", "7", "9"],
  ["🧠 Интуиция", "Выберите одно сердечко", "❤️", "💜", "💙", "🖤"],
  ["🧠 Интуиция", "Какая карта наша?", "♠️", "♥️", "♦️", "♣️"],
  ["🧠 Интуиция", "Выберите одну стихию", "🔥", "🌊", "🌪️", "🌱"],
  ["🧠 Интуиция", "Почувствуйте мысли друг друга", "🐱", "🐼", "🐧", "🦊"],

  ["😂 Смешное", "Если начнётся зомби-апокалипсис, куда побежим?",
    "🏠 Домой", "🏪 В магазин", "🌲 В лес", "🚗 За город"],

  ["😂 Смешное", "Какое животное описывает наши отношения?",
    "🐈 Котики", "🐒 Обезьянки", "🐧 Пингвины", "🦦 Выдры"],

  ["😂 Смешное", "На что потратим выигранный миллион?",
    "✈️ Путешествия", "🏠 Жильё", "🍕 Еду", "🚗 Машину"],

  ["😂 Смешное", "Какую суперспособность выберем?",
    "🧠 Читать мысли", "✈️ Летать", "🌀 Телепортироваться", "⏳ Останавливать время"],

  ["😂 Смешное", "Что возьмём на необитаемый остров?",
    "📱 Телефон", "🍕 Еду", "🔪 Нож", "🛏️ Кровать"],

  ["😂 Смешное", "Какими персонажами мы были бы в кино?",
    "🕵️ Детективами", "🦸 Героями", "😂 Комиками", "😈 Злодеями"]
];

function makeGame(r) {
  r.deck = shuffle(questions).slice(0, r.length);
  r.index = 0;
  r.matches = 0;
  r.played = 0;
  r.streak = 0;
  r.best = 0;
  r.hearts = 0;
  r.risk = false;
  r.offer = false;
  r.started = Date.now();
  r.stats = {};
  nextQuestion(r);
}

function nextQuestion(r) {
  r.answers = [null, null];
  r.ready = [false, false];
  r.votes = [null, null];
  r.offer = false;
  r.reward = 0;

  if (r.index >= r.deck.length) {
    r.phase = "finish";
    r.ended = Date.now();
    return;
  }

  r.phase = "question";
}

function reveal(r) {
  r.phase = "result";
  r.played++;

  const category = r.deck[r.index][0];

  if (!r.stats[category]) {
    r.stats[category] = [0, 0];
  }

  r.stats[category][1]++;

  const same = r.answers[0] === r.answers[1];

  if (same) {
    r.matches++;
    r.stats[category][0]++;
    r.streak++;
    r.best = Math.max(r.best, r.streak);

    r.reward = r.risk ? 40 : 10;
    r.hearts += r.reward;

    if (
      r.streak % 3 === 0 &&
      r.index + 1 < r.deck.length
    ) {
      r.offer = true;
    }
  } else {
    r.streak = 0;

    if (r.risk) {
      r.reward = -Math.min(20, r.hearts);
      r.hearts += r.reward;
    }
  }

  r.risk = false;
}

function requireCondition(ok, message) {
  if (!ok) throw new Error(message);
}

function getState(r, p) {
  const question = r.deck?.[r.index];
  const result = r.phase === "result";

  return {
    code: r.code,
    me: p,
    names: r.players.map(x => x.name),
    phase: r.phase,
    length: r.length,
    index: r.index || 0,

    question: question ? {
      category: question[0],
      text: question[1],
      options: question.slice(2).map(v =>
        v === "$A" ? "🦆 " + r.players[0].name :
        v === "$B" ? "🐖 " + r.players[1].name : v
      )
    } : null,

    answered: r.answers?.map(a => a !== null),
    mine: r.answers?.[p],
    answers: result ? r.answers : null,

    ready: r.ready,
    matches: r.matches || 0,
    played: r.played || 0,
    streak: r.streak || 0,
    best: r.best || 0,
    hearts: r.hearts || 0,
    offer: r.offer || false,
    risk: r.risk || false,
    voted: r.votes?.[p] !== null,
    reward: r.reward || 0,

    stats: r.stats || {},
    seconds: r.ended && r.phase === "finish"
      ? Math.floor((r.ended - r.started) / 1000)
      : 0,

    revision: r.revision
  };
}

function api(d) {
  const name = String(d.name || "").trim().slice(0, 18);

  if (d.action === "create") {
    requireCondition(name, "Введи своё имя сука тварь");
    requireCondition(rooms.size < 500, "Сервер временно занят");

    const code = roomCode();
    const key = token();

    const r = {
      code,
      phase: "lobby",
      players: [{ name, key }],
      length: [10, 20, 30, 50].includes(d.length)
        ? d.length : 20,
      updated: Date.now(),
      revision: 0
    };

    rooms.set(code, r);

    return { code, key, state: getState(r, 0) };
  }

  const r = rooms.get(String(d.code));

  requireCondition(r, "Комната не найдена или уже закрыта");

  if (d.action === "join") {
    requireCondition(name, "Введи своё имя сука тварь");
    requireCondition(r.players.length === 1, "Комната уже заполнена");
    requireCondition(r.phase === "lobby", "Игра уже началась");

    const key = token();

    r.players.push({ name, key });
    r.updated = Date.now();
    r.revision++;

    return {
      code: r.code,
      key,
      state: getState(r, 1)
    };
  }

  const p = r.players.findIndex(x => x.key === d.key);
  requireCondition(p !== -1, "Неверный ключ игрока");

  if (d.action === "state") return getState(r, p);

  if (d.action === "start") {
    requireCondition(p === 0, "Ожидаем создателя комнаты");
    requireCondition(r.players.length === 2, "Ждём второго игрока");
    requireCondition(
      r.phase === "lobby" || r.phase === "finish",
      "Игра уже идёт"
    );

    makeGame(r);

  } else {
    requireCondition(d.index === r.index, "Вопрос уже сменился");

    if (d.action === "answer") {
      requireCondition(r.phase === "question", "Ответы уже раскрыты");
      requireCondition(r.answers[p] === null, "Ты уже ответил тупой");

      const count = r.deck[r.index].length - 2;

      requireCondition(
        Number.isInteger(d.value) &&
        d.value >= 0 &&
        d.value < count,
        "Неверный ответ"
      );

      r.answers[p] = d.value;

      if (r.answers.every(x => x !== null)) reveal(r);

    } else if (d.action === "skip") {
      requireCondition(r.phase === "question", "Вопрос уже завершён");

      r.risk = false;
      r.index++;
      nextQuestion(r);

    } else if (d.action === "vote") {
      requireCondition(r.phase === "result" && r.offer, "Нет предложения");
      requireCondition(r.votes[p] === null, "Ты уже выбрал");

      r.votes[p] = d.value === true;

      if (r.votes.every(x => x !== null)) {
        r.risk = r.votes.every(Boolean);
        r.offer = false;
      }

    } else if (d.action === "next") {
      requireCondition(
        r.phase === "result" && !r.offer,
        "Подождите завершения раунда сука"
      );

      r.ready[p] = true;

      if (r.ready.every(Boolean)) {
        r.index++;
        nextQuestion(r);
      }

    } else {
      throw new Error("Неизвестное действие");
    }
  }

  r.updated = Date.now();
  r.revision++;

  return getState(r, p);
}

// Удаление комнат после 6 часов без игровых действий

setInterval(() => {
  for (const [code, r] of rooms) {
    if (Date.now() - r.updated > 6 * 60 * 60 * 1000) {
      rooms.delete(code);
    }
  }
}, 60000);

const html = `<!DOCTYPE html>
<html lang="ru">
<head>
<meta charset="UTF-8">
<meta name="viewport"
content="width=device-width,initial-scale=1,viewport-fit=cover">

<meta name="theme-color" content="#100b20">
<title>проверка — на нашу тупость</title>

<style>

* {
  box-sizing: border-box;
  -webkit-tap-highlight-color: transparent;
}

body {
  margin: 0;
  background: #0c091a;
  color: #fff;
  font-family: -apple-system, BlinkMacSystemFont,
    "Segoe UI", Arial, sans-serif;
  min-height: 100vh;
  min-height: 100dvh;
}

body:before {
  content: "";
  position: fixed;
  inset: 0;
  background:
    radial-gradient(ellipse at 15% 10%, #6622ae55, transparent 55%),
    radial-gradient(ellipse at 95% 75%, #bb26753b, transparent 55%),
    radial-gradient(ellipse at 50% 100%, #351a6444, transparent 45%);
  pointer-events: none;
}

main {
  width: min(100%, 490px);
  margin: auto;
  padding: 24px 19px 44px;
  position: relative;
  z-index: 2;
  text-align: center;
}

h1, h2, h3, p {
  margin: 0;
}

h1 {
  font-size: clamp(32px, 10vw, 43px);
  letter-spacing: 3px;
  font-weight: 900;
  background: linear-gradient(110deg,#d3b4ff,#ff8cc8);
  color: transparent;
  background-clip: text;
  -webkit-background-clip: text;
}

h2 {
  font-size: 24px;
  line-height: 1.35;
}

h3 {
  font-size: 18px;
  margin-bottom: 12px;
}

p {
  color: #bdb2d2;
  font-size: 14px;
  line-height: 1.6;
}

button, input, select {
  font: inherit;
  border: 0;
  outline: none;
  width: 100%;
  border-radius: 18px;
  padding: 17px;
}

button {
  background: linear-gradient(120deg,#8039ec,#c3339b);
  color: white;
  font-weight: 700;
  cursor: pointer;
  margin-top: 12px;
  transition: transform .18s, opacity .2s;
  box-shadow: 0 8px 25px #a141bd28;
}

button:active {
  transform: scale(.96);
}

button:disabled {
  opacity: .5;
  cursor: default;
}

button:focus-visible, input:focus, select:focus {
  outline: 2px solid #d79aff;
}

input, select {
  color: white;
  background: #ffffff0b;
  border: 1px solid #ffffff20;
  margin-bottom: 12px;
}

option {
  background: #1b112d;
}

input::placeholder {
  color: #9586ad;
}

.card {
  padding: 21px;
  background: linear-gradient(145deg,#ffffff0e,#ffffff06);
  border: 1px solid #ffffff16;
  border-radius: 27px;
  margin-top: 18px;
  backdrop-filter: blur(18px);
  box-shadow: 0 12px 38px #00000025;
}

.secondary {
  background: #ffffff0c;
  border: 1px solid #ffffff20;
  box-shadow: none;
}

.small {
  font-size: 12px;
  color: #a496bb;
  margin-top: 15px;
}

.hero {
  font-size: 80px;
  margin: 38px 0 16px;
  filter: drop-shadow(0 0 25px #da57e680);
  animation: float 3s ease-in-out infinite;
}

@keyframes float {
  50% { transform: translateY(-10px) rotate(4deg); }
}

@keyframes appear {
  from {opacity:0; transform:translateY(12px)}
  to {opacity:1; transform:translateY(0)}
}

.enter {
  animation: appear .35s ease-out;
}

.brand {
  color: #caaaf5;
  font-weight: 800;
  font-size: 13px;
  letter-spacing: 3px;
}

.top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  margin-bottom: 24px;
}

.icon {
  padding: 9px;
  width: 42px;
  margin: 0;
  border-radius: 14px;
}

.players {
  display: grid;
  grid-template-columns: 1fr 50px 1fr;
  align-items: center;
  gap: 7px;
  margin: 22px 0;
}

.avatar {
  margin: 0 auto 8px;
  width: 65px;
  height: 65px;
  border-radius: 50%;
  background: linear-gradient(145deg,#713be0,#c052bd);
  display: grid;
  place-items: center;
  font-weight: 800;
  font-size: 27px;
  box-shadow: 0 0 28px #a749d442;
}

.avatar.pink {
  background: linear-gradient(145deg,#f35e9c,#9839b6);
}

.name {
  font-size: 15px;
  font-weight: 700;
  overflow-wrap: anywhere;
}

.status {
  font-size: 12px;
  margin-top: 5px;
  color: #c8b3eb;
}

.pill {
  background: #ffffff0a;
  border: 1px solid #ffffff14;
  border-radius: 50px;
  padding: 10px 15px;
  font-size: 13px;
  font-weight: 600;
}

.bar {
  width: 100%;
  height: 7px;
  position: relative;
  margin: 12px 0;
  background: #ffffff12;
  border-radius: 15px;
  overflow: hidden;
}

.fill {
  height: 100%;
  background: linear-gradient(90deg,#914bff,#ff64ac);
  border-radius: 15px;
  transition: width .4s;
}

.row {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 8px;
  flex-wrap: wrap;
}

.category {
  color: #e2b7ff;
  font-size: 14px;
  font-weight: 700;
  margin-bottom: 16px;
}

.options {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-top: 20px;
}

.answer {
  background: linear-gradient(150deg,#aa65ff1c,#ff89d00a);
  border: 1px solid #ffffff24;
  padding: 20px 9px;
  min-height: 115px;
  margin: 0;
  box-shadow: none;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  font-size: 15px;
  line-height: 1.35;
  overflow-wrap: anywhere;
}

.answer .emoji {
  font-size: 33px;
}

.answer.selected {
  background: #a452e54a;
  border-color: #db91ff;
  opacity: 1;
  box-shadow: 0 0 22px #a342df35;
}

.code {
  font-size: 37px;
  font-weight: 850;
  letter-spacing: 6px;
  color: #e3baff;
  margin: 14px 0;
}

.big {
  font-size: 54px;
  margin: 15px 0;
  font-weight: 900;
  color: #efacff;
}

.result {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  margin: 22px 0;
}

.reveal {
  background: #ffffff09;
  border: 1px solid #ffffff19;
  border-radius: 20px;
  padding: 19px 8px;
  overflow-wrap: anywhere;
  animation: flip .55s ease-out;
}

@keyframes flip {
  from {transform: perspective(500px) rotateY(90deg)}
  to {transform: perspective(500px) rotateY(0)}
}

.reveal strong {
  display: block;
  margin-top: 12px;
  line-height: 1.5;
}

.matched {
  color: #80edc4;
}

.reward {
  color: #ff95ce;
  font-size: 21px;
  font-weight: 800;
  margin: 14px 0;
}

.line {
  height: 1px;
  background: #ffffff12;
  margin: 22px 0;
}

.stat {
  display: flex;
  justify-content: space-between;
  gap: 10px;
  font-size: 14px;
  text-align: left;
  margin: 16px 0;
}

#toast {
  position: fixed;
  bottom: 25px;
  left: 50%;
  transform: translateX(-50%);
  width: max-content;
  max-width: 88%;
  padding: 13px 19px;
  background: #39234f;
  border: 1px solid #9b60bf;
  border-radius: 16px;
  z-index: 30;
  display: none;
  font-size: 14px;
}

.spark {
  position: fixed;
  pointer-events: none;
  z-index: 20;
  animation: fly 1.7s ease-out forwards;
}

@keyframes fly {
  from { opacity:1; transform:translate(0,0) scale(.5); }
  to { opacity:0; transform:translate(var(--x),-55vh) scale(1.4); }
}

.star {
  position: fixed;
  width: 3px;
  height: 3px;
  background: white;
  border-radius: 50%;
  pointer-events: none;
  animation: twinkle 4s infinite alternate;
}

@keyframes twinkle {
  from { opacity:.05 }
  to { opacity:.45 }
}

@media (prefers-reduced-motion: reduce) {
  *, *:before {
    animation: none !important;
    transition: none !important;
  }
  .spark { display:none }
}

@media (max-width:360px) {
  main {padding:16px 12px}
  .card {padding:15px}
  h2 {font-size:21px}
  .answer {min-height:98px}
}

</style>
</head>

<body>

<main id="app"></main>
<div id="toast" role="status"></div>

<script>

const app = document.getElementById("app");

let room = localStorage.getItem("tp-room") || "";
let key = localStorage.getItem("tp-key") || "";
let state = null;
let busy = false;
let polling = false;
let sound = true;
let audio = null;
let toastTimer;
let lastRevision = -1;
let lastResult = "";

const invitation =
  new URLSearchParams(location.search).get("room") || "";

function esc(value) {
  return String(value)
    .replaceAll("&","&amp;")
    .replaceAll("<","&lt;")
    .replaceAll(">","&gt;")
    .replaceAll('"',"&quot;")
    .replaceAll("'","&#39;");
}

function toast(text) {
  const el = document.getElementById("toast");
  el.textContent = text;
  el.style.display = "block";
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    el.style.display = "none";
  }, 2800);
}

for (let i = 0; i < 35; i++) {
  const s = document.createElement("div");
  s.className = "star";
  s.style.top = Math.random()*100+"vh";
  s.style.left = Math.random()*100+"vw";
  s.style.animationDelay = -Math.random()*5+"s";
  document.body.appendChild(s);
}

function unlockAudio() {
  try {
    if (!audio) {
      audio = new (window.AudioContext || window.webkitAudioContext)();
    }
    if (audio.state === "suspended") audio.resume();
  } catch {}
}

document.addEventListener("pointerdown", unlockAudio);

function beep(freq = 500, delay = 0) {
  if (!audio || !sound) return;

  try {
    const osc = audio.createOscillator();
    const gain = audio.createGain();
    osc.connect(gain);
    gain.connect(audio.destination);
    const start = audio.currentTime + delay;
    osc.frequency.value = freq;
    gain.gain.setValueAtTime(.075, start);
    gain.gain.exponentialRampToValueAtTime(.001,start+.3);
    osc.start(start);
    osc.stop(start+.32);
  } catch {}
}

function celebrate() {
  beep(523);
  beep(659,.12);
  beep(784,.24);

  if (navigator.vibrate) navigator.vibrate([50,35,70]);

  for (let i=0;i<24;i++) {
    const el = document.createElement("div");
    el.className = "spark";

    el.textContent =
      ["💜","💖","✨","❤️","💕"][Math.floor(Math.random()*5)];

    el.style.left = Math.random()*100+"vw";
    el.style.top = 50+Math.random()*40+"vh";
    el.style.fontSize = 15+Math.random()*20+"px";

    el.style.setProperty("--x",Math.random()*180-90+"px");

    document.body.appendChild(el);
    setTimeout(() => el.remove(),1800);
  }
}

function topbar() {
  return '<div class="top">'+
    '<button class="icon secondary" onclick="leave()">←</button>'+
    '<div class="brand">TELEPATHY</div>'+
    '<button class="icon secondary" onclick="toggleSound()">'+
    (sound?"🔊":"🔇")+'</button></div>';
}

function toggleSound() {
  sound = !sound;
  if (sound) beep();
  render();
}

function home() {
  app.innerHTML =
    '<div class="enter">'+
    '<div class="hero">💞</div>'+
    '<h1jпроверка бляд</h1>'+
    '<p>Два сердца.два дибила.</p>'+
    '<div class="card">'+
    '<h3>Начнём наше свидание?сучара</h3>'+
    '<input id="name" maxlength="18" placeholder="Твоё имя" autocomplete="off">'+
    '<select id="length">'+
    '<option value="10">10 вопросов · Разминка б</option>'+
    '<option value="20" selected>20 вопросов · Свидание</option>'+
    '<option value="30">30 вопросов · ждут тебя разьебать</option>'+
    '<option value="50">50 вопросов · 50 вопрсов ада</option>'+
    '</select>'+
    '<button onclick="connect(1)">💜 Создать комнату бляд</button>'+
    '<div class="line"></div>'+
    '<input id="code" inputmode="numeric" maxlength="6" '+
    'placeholder="Код комнаты веди лох" value="'+
    esc(/^\\d{6}$/.test(invitation)?invitation:"")+'">'+
    '<button class="secondary" onclick="connect(0)">Войти в комнату →</button>'+
    '</div>'+
    '<p class="small">Для двоих · Онлайн · Без денег фрии как скачать секс 18+поорно</p>'+
    '</div>';

  document.getElementById("name").value =
    localStorage.getItem("tp-name") || "";
}

async function request(data) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(),10000);

  try {
    const response = await fetch("/api", {
      method:"POST",
      headers:{"Content-Type":"application/json"},
      body:JSON.stringify(data),
      signal:controller.signal
    });

    const result = await response.json();

    if (result.error) throw new Error(result.error);

    return result;
  } finally {
    clearTimeout(timer);
  }
}

async function connect(create) {
  if (busy) return;
  busy = true;

  try {
    const name = document.getElementById("name").value.trim();
    const code = document.getElementById("code").value.trim();
    const length = Number(document.getElementById("length").value);

    const result = await request({
      action:create?"create":"join",
      name, code, length
    });

    room = result.code;
    key = result.key;

    localStorage.setItem("tp-name",name);
    localStorage.setItem("tp-room",room);
    localStorage.setItem("tp-key",key);

    history.replaceState({}, "", location.pathname);

    lastRevision = -1;
    update(result.state);

    beep();
  } catch(e) {
    toast(e.message);
  } finally {
    busy = false;
  }
}

async function action(actionName,value) {
  if (busy || !state) return;

  busy = true;

  try {
    const currentRoom = room;

    const result = await request({
      action:actionName,
      value,
      code:room,
      key,
      index:state.index
    });

    if (room === currentRoom) update(result);

  } catch(e) {
    toast(e.message);
  } finally {
    busy = false;
  }
}

async function poll() {
  if (!room || !key || polling || busy) return;

  polling = true;
  const savedRoom = room;

  try {
    const result = await request({
      action:"state",code:room,key
    });

    if (room === savedRoom) update(result);

  } catch(e) {
    if (
      e.message.includes("Комната не найдена") ||
      e.message.includes("Неверный ключ")
    ) {
      clearSession();
      home();
      toast(e.message);
    }
  } finally {
    polling = false;
  }
}

function clearSession() {
  localStorage.removeItem("tp-room");
  localStorage.removeItem("tp-key");

  room = "";
  key = "";
  state = null;
  lastRevision = -1;
  lastResult = "";
}

function leave() {
  if (confirm("Выйти из комнаты? Вернуться с этим же местом игрока после выхода не получится.")) {
    clearSession();
    home();
  }
}

function update(s) {
  if (s.revision <= lastRevision) return;

  lastRevision = s.revision;
  state = s;

  if (s.phase === "question") lastResult = "";

  render();
}

function players(s) {
  function player(i) {
    const name = s.names[i];

    let status = name?"В игре":"Ожидание";

    if (s.phase === "question") {
      status = s.answered[i]?"✅ Ответил":"💭 Думает";
    }

    return '<div>'+
      '<div class="avatar '+(i?"pink":"")+'">'+
      (name?esc(Array.from(name)[0].toUpperCase()):"?")+
      '</div>'+
      '<div class="name">'+
      (name?esc(name):"Партнёр")+
      (s.me === i?" · ты":"")+
      '</div>'+
      '<div class="status">'+status+'</div>'+
      '</div>';
  }

  return '<div class="players">'+
    player(0)+'<div style="font-size:26px">💞</div>'+
    player(1)+'</div>';
}

function lobby(s) {
  return topbar()+
    '<div class="enter">'+
    '<div class="hero" style="font-size:58px;margin-top:15px">💌</div>'+
    '<h2>Ваша комната</h2>'+
    players(s)+
    '<div class="card">'+
    '<p>Код приглашения</p>'+
    '<div class="code">'+s.code+'</div>'+
    '<p>'+s.length+' вопросов для вас двоих</p>'+
    '<button class="secondary" onclick="share()">🔗 Пригласить партнёра блять</button>'+
    '</div>'+
    (s.names.length === 2?
      (s.me === 0?
        '<button onclick="action(\\'start\\')">Начать ебаную игру 💜</button>':
        '<div class="card">Ждём, пока партнёр нажмет на ебаную кнопку…</div>'):
      '<div class="card">💭 Ждём подключения второго отбитого дибила</div>')+
    '<p class="small">Совет: пойти нахуй</p>'+
    '</div>';
}

async function share() {
  const url = location.origin+location.pathname+"?room="+room;

  try {
    if (navigator.share) {
      await navigator.share({
        title:"проверка на дибилзм 💞",
        text:"Давай проверим на сколько мы тупие бляди? ❤️",
        url
      });
    } else {
      await navigator.clipboard.writeText(url);
      toast("Ссылка скопирована ебалн 💜");
    }
  } catch(e) {
    if (e.name !== "AbortError") prompt("Скопируй ссылку",url);
  }
}

function percent(s) {
  return s.played?Math.round(s.matches/s.played*100):0;
}

function header(s) {
  return topbar()+
    '<div class="row">'+
    '<div class="pill">❤️ '+s.hearts+'</div>'+
    '<div class="pill">'+(s.index+1)+' / '+s.length+'</div>'+
    '<div class="pill">🔥 '+s.streak+'</div>'+
    '</div>'+
    '<div class="bar"><div class="fill" style="width:'+
    ((s.index+1)/s.length*100)+'%"></div></div>'+
    '<p>Совпадения: '+percent(s)+'%</p>';
}

function formatAnswer(text) {
  const parts = text.split(" ");

  if (parts.length === 1) {
    return '<span class="emoji">'+esc(text)+'</span>';
  }

  return '<span class="emoji">'+esc(parts[0])+'</span>'+
    '<span>'+esc(parts.slice(1).join(" "))+'</span>';
}

function choose(i) {
  beep(460);
  if (navigator.vibrate) navigator.vibrate(25);
  action("answer",i);
}

function question(s) {
  const q = s.question;

  let answers = "";

  q.options.forEach((v,i) => {
    answers +=
      '<button class="answer '+(s.mine===i?"selected":"")+'" '+
      (s.mine!==null?"disabled":"")+
      ' onclick="choose('+i+')">'+formatAnswer(v)+'</button>';
  });

  return header(s)+
    players(s)+
    (s.risk?
      '<div class="pill">🎰 Риск: +40 ❤️ или −20 ❤️</div>':"")+
    '<div class="card enter">'+
    '<div class="category">'+esc(q.category)+'</div>'+
    '<h2>'+esc(q.text)+'</h2>'+
    '<div class="options">'+answers+'</div>'+
    '</div>'+
    (s.mine !== null?
      '<div class="card">💭 Ждём ответ партнёра…</div>':
      '<p class="small">Выбери то, что подсказывает сердце</p>')+
    '<button class="secondary" onclick="action(\\'skip\\')">Пропустить вопрос ⏭</button>';
}

function result(s) {
  const q = s.question;
  const same = s.answers[0] === s.answers[1];

  const id = room+":"+s.index;

  if (lastResult !== id) {
    lastResult = id;
    if (same) celebrate();
    else beep(280);
  }

  let cards = "";

  for(let i=0;i<2;i++) {
    cards += '<div class="reveal">'+
      '<p>'+esc(s.names[i])+'</p>'+
      '<strong>'+esc(q.options[s.answers[i]])+'</strong>'+
      '</div>';
  }

  let controls = "";

  if (s.offer) {
    controls =
      '<div class="card">'+
      '<h3>🎰 Рискнёте?</h3>'+
      '<p>При следующем совпадении получите 40 ❤️. '+
      'При несовпадении потеряете 20 ❤️. '+
      'Для риска нужно согласие обоих.</p>'+
      (s.voted?
        '<p class="small">Ждём решение партнёра…</p>':
        '<button onclick="action(\\'vote\\',true)">🔥 Рискнуть</button>'+
        '<button class="secondary" onclick="action(\\'vote\\',false)">Играть спокойно</button>')+
      '</div>';
  } else {
    controls =
      (s.risk?'<p class="small">🎰 Следующий вопрос с риском!</p>':"")+
      '<button onclick="action(\\'next\\')" '+
      (s.ready[s.me]?"disabled":"")+'>'+
      (s.ready[s.me]?
        "Ждём партнёра…":
        s.index+1 === s.length?"Посмотреть результаты 💞":"Дальше →")+
      '</button>';
  }

  return header(s)+
    '<div class="card enter">'+
    '<div class="big">'+(same?"💞":"🤭")+'</div>'+
    '<h2 class="'+(same?"matched":"")+'">'+
    (same?"мысли совпали мы крутые!":"Разные мысли блять тупорылая ты!")+
    '</h2>'+
    '<p style="margin-top:12px">'+esc(q.text)+'</p>'+
    '<div class="result">'+cards+'</div>'+
    (s.reward !== 0?
      '<div class="reward">'+
      (s.reward>0?"+":"")+s.reward+' ❤️</div>':"")+
    '<p>'+(same?
      (s.streak>=3?"🔥 Вы просто читаете мысли!":"Вы на одной волне туц туц туц музыка где!") :
      "Расскажите друг другу, почему выбрали именно это")+
    '</p></div>'+controls;
}

function finish(s) {
  const score = percent(s);

  const title = !s.played?"До следующего свидания":
    score>=90?"Настоящая телепатия!":
    score>=75?"На одной волне!":
    score>=50?"Отличная команда!":
    "Вам есть чем удивить друг друга!";

  let stats = "";

  for (const [category, data] of Object.entries(s.stats)) {
    const n = Math.round(data[0]/data[1]*100);

    stats +=
      '<div class="stat"><span>'+esc(category)+'</span>'+
      '<strong>'+n+'%</strong></div>'+
      '<div class="bar"><div class="fill" style="width:'+n+'%"></div></div>';
  }

  return topbar()+
    '<div class="enter">'+
    '<div class="hero" style="font-size:60px;margin:14px">💞</div>'+
    '<h2>'+esc(s.names[0])+' & '+esc(s.names[1])+'</h2>'+
    '<div class="big">'+score+'%</div>'+
    '<h2>'+title+'</h2>'+
    '<div class="card">'+
    '<div class="stat">💜 Совпадения <b>'+s.matches+' / '+s.played+'</b></div>'+
    '<div class="stat">🔥 Лучшая серия <b>'+s.best+'</b></div>'+
    '<div class="stat">❤️ Сердечки <b>'+s.hearts+'</b></div>'+
    '<div class="stat">⏭️ Пропущено <b>'+(s.length-s.played)+'</b></div>'+
    '<div class="stat">⏱ Время <b>'+
    Math.floor(s.seconds/60)+':'+
    String(s.seconds%60).padStart(2,"0")+'</b></div>'+
    '<div class="line"></div>'+
    stats+
    '</div>'+
    (s.me===0?
      '<button onclick="action(\\'start\\')">Сыграть ещё раз 💘</button>':
      '<p class="small">Создатель комнаты может начать новую игру</p>')+
    '<p class="small">Это процент совпадений в игре, а не оценка ваших чувств ❤️</p>'+
    '</div>';
}

function render() {
  if (!state) return;

  const views = {
    lobby,
    question,
    result,
    finish
  };

  app.innerHTML = views[state.phase](state);
}

if (room && key && (!invitation || invitation === room)) {
  app.innerHTML =
    '<div class="hero">💜</div><p>Возвращаемся в вашу комнату…</p>'+
    '<button class="secondary" onclick="clearSession();home()">Главное меню</button>';

  poll();
} else {
  if (invitation && invitation !== room) clearSession();
  home();
}

setInterval(poll,900);

document.addEventListener("visibilitychange",() => {
  if (!document.hidden) poll();
});

</script>
</body>
</html>`;

const rateLimits = new Map();

setInterval(() => rateLimits.clear(), 60000);

const server = http.createServer((req, res) => {
  res.setHeader("Cache-Control", "no-store");
  res.setHeader("X-Content-Type-Options", "nosniff");

  if (req.method === "GET" && req.url.split("?")[0] === "/") {
    res.writeHead(200, {
      "Content-Type": "text/html; charset=utf-8"
    });

    return res.end(html);
  }

  if (req.method === "POST" && req.url === "/api") {
    res.setHeader("Content-Type", "application/json; charset=utf-8");

    if (!req.headers["content-type"]?.startsWith("application/json")) {
      res.statusCode = 415;
      return res.end(JSON.stringify({error:"Неверный формат"}));
    }

    let body = "";
    let tooLarge = false;

    req.on("data", chunk => {
      if (body.length + chunk.length > 5000) {
        tooLarge = true;
        return;
      }
      body += chunk;
    });

    req.on("end", () => {
      try {
        requireCondition(!tooLarge, "Слишком большой запрос");

        const data = JSON.parse(body);

        if (data.action === "create" || data.action === "join") {
          const ip = req.socket.remoteAddress;
          const attempts = (rateLimits.get(ip) || 0) + 1;

          rateLimits.set(ip, attempts);
          requireCondition(attempts <= 30, "Попробуй через минуту");
        }

        res.end(JSON.stringify(api(data)));
      } catch (e) {
        res.statusCode = 400;
        res.end(JSON.stringify({ error:e.message }));
      }
    });

    return;
  }

  res.writeHead(404);
  res.end("Not found");
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("Telepathy запущена: http://localhost:" + PORT);
});
