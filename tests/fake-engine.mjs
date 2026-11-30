export const clock = { t: 100 }, played = [];
export const audioNow = () => clock.t, audioLatency = () => 0;
export const playString = (id, v, when) => played.push({ id, when });
export const cancelPending = () => {};
