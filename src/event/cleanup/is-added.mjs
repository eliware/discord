const isEventListenerAdded = (name, listener, existing) => !existing.get(name)?.includes(listener);

export default isEventListenerAdded;
