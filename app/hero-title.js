import { Fragment } from 'react';

const titleLines = ['Thoughtful', 'on the surface.', 'Solid underneath.'];

export default function HeroTitle() {
  let characterIndex = 0;

  return (
    <h1 aria-label={titleLines.join(' ')}>
      <span aria-hidden="true">
        {titleLines.map((line, lineIndex) => (
          <Fragment key={line}>
            {lineIndex > 0 && <br />}
            <span className={lineIndex === 2 ? 's-title-accent' : undefined}>
              {line.split(' ').map((word, wordIndex) => (
                <Fragment key={word}>
                  {wordIndex > 0 && ' '}
                  <span className="s-title-mask">
                    <span className="s-title-word">
                      {Array.from(word, (character, index) => (
                        <span className="s-title-char" style={{ '--character': characterIndex++ }} key={index}>
                          {character}
                        </span>
                      ))}
                    </span>
                  </span>
                </Fragment>
              ))}
            </span>
          </Fragment>
        ))}
      </span>
    </h1>
  );
}
