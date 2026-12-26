import React, { useEffect } from 'react';
import { STORY } from '../data/storyContent';
import { StoryPositionContext, StoryScrollContext, useStoryPositionSource } from './storyPosition';
import StorySky from './StorySky';
import { useRestOfStory } from './useRestOfStory';
import ChapterLight from './ChapterLight';
import ChapterCant from './ChapterCant';
import ChapterHand from './ChapterHand';
import ChapterClimb from './ChapterClimb';
import ChapterSunrise from './ChapterSunrise';
import ChapterBaseCamp from './ChapterBaseCamp';
import './story.css';
import './scene/scene.css';

/**
 * "A hand held out": one page, night to sunrise, from "I can't" to
 * "I understand". `ready` turns true once the language page and maths
 * question are done, so the first chapter's entrance is seen. `children` (the
 * footer) come after the last chapter; `onBuilt` is called once all are there.
 */
export default function StoryPage({ lang, ready, onBuilt, children }) {
  const { position, scroll } = useStoryPositionSource();
  const t = STORY[lang];
  const isSi = lang === 'si';
  const rest = useRestOfStory();
  useEffect(() => {
    if (rest) onBuilt?.();
  }, [rest]);

  return (
    <StoryPositionContext.Provider value={position}>
      <StoryScrollContext.Provider value={scroll}>
        <StorySky />
        <main>
          <ChapterLight t={t.light} isSi={isSi} ready={ready} />
          {rest && (
            <>
              <ChapterCant t={t.cant} isSi={isSi} />
              <ChapterHand t={t.hand} isSi={isSi} />
              <ChapterClimb t={t.climb} isSi={isSi} />
              <ChapterSunrise t={t.sunrise} isSi={isSi} name={t.light.name} />
              <ChapterBaseCamp t={t.baseCamp} lang={lang} isSi={isSi} join={t.light} />
            </>
          )}
        </main>
        {rest && children}
      </StoryScrollContext.Provider>
    </StoryPositionContext.Provider>
  );
}
