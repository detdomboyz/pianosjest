type StickerName = 'back' | 'book' | 'check' | 'close' | 'download' | 'midi' | 'music' | 'play' | 'repeat' | 'save' | 'upload';

export function Sticker({name, badge = false}: {name: StickerName; badge?: boolean}) {
  return (
    <svg className={badge ? 'sticker sticker-badge' : 'sticker'} width="24" height="24" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <use href={`/stickers.svg#${name}`} />
    </svg>
  );
}
