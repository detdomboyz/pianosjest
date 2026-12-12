import {Sticker} from '../src/Sticker';

export default function Home() {
  return (
    <main id="main" className="home">
      <h1>С нотного листа — к клавишам</h1>
      <p className="intro">Научись находить три ноты знакомой позиции в скрипичном и басовом ключах. Сначала разбери открытый образец, затем прочитай другую короткую запись.</p>
      <nav className="clef-choices" aria-label="Выбрать ключ">
        <a href="/reading/treble/"><strong className="with-sticker"><Sticker name="music" badge />Скрипичный ключ</strong><span>Правая рука. До, ре и ми первой октавы.</span></a>
        <a href="/reading/bass/"><strong className="with-sticker"><Sticker name="music" badge />Басовый ключ</strong><span>Левая рука. До, ре и ми малой октавы.</span></a>
      </nav>
      <p className="scope-note">Проверяется только порядок высот. Пальцы, ритм и художественное качество оценивай отдельно. Для записи ответа на настоящем инструменте подключи MIDI; экранные клавиши остаются практикой.</p>
    </main>
  );
}
