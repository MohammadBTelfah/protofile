// Window events that let other parts of the page open the Let's talk modal
// (header status, terminal, command palette) without sharing React state.
export const OPEN_TALK = "portfolio:open-talk";

export const openTalk = () => window.dispatchEvent(new Event(OPEN_TALK));
