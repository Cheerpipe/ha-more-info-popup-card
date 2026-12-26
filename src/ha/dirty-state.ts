/**
 * Unsaved changes of the native settings view. Since Home Assistant 2026.12
 * its forms push their values to the dialog around them and enable their
 * Update button with what it answers (`DirtyStateProviderMixin`): without
 * that answer the button never turns on. This is the provider side of that
 * Lit context, whose key is the string itself (`data/context/dirty-state.ts`).
 */
const DIRTY_STATE_CONTEXT = "dirtyState";

interface DirtyStateValue {
  isDirty: boolean;
  isEffectiveDirty: boolean;
  /** The first value of a key is what the next ones are compared with. */
  setState: (state: unknown, key: string) => void;
  /** Saved: the current values are the new ones to compare with. */
  markClean: () => void;
}

type Callback = (value: DirtyStateValue, unsubscribe?: () => void) => void;

/** `context-request` of the context protocol (`ContextEvent` in Lit). */
type ContextRequest = Event & {
  context?: unknown;
  callback?: Callback;
  subscribe?: boolean;
};

/** Same values, whatever the order of the keys (plain data only). */
export const sameData = (a: unknown, b: unknown): boolean => {
  if (Object.is(a, b)) return true;
  if (!a || !b || typeof a !== "object" || typeof b !== "object") return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  const keys = Object.keys(a);
  return (
    keys.length === Object.keys(b).length &&
    keys.every(
      (key) =>
        Object.hasOwn(b, key) &&
        sameData(
          (a as Record<string, unknown>)[key],
          (b as Record<string, unknown>)[key],
        ),
    )
  );
};

export class DirtyStateProvider {
  private readonly _slices = new Map<
    string,
    { initial: unknown; current: unknown }
  >();

  /** With the function each one was given: consumers compare it. */
  private readonly _subscribers = new Map<Callback, () => void>();

  private _value = this._build();

  public constructor(
    host: HTMLElement,
    private readonly _onChange: () => void,
  ) {
    host.addEventListener("context-request", this._request as EventListener);
  }

  public get isDirty(): boolean {
    return this._value.isDirty;
  }

  /** Other settings are shown: their first values are the saved ones. */
  public reset(): void {
    if (!this._slices.size) return;
    this._slices.clear();
    this._publish();
  }

  private _request = (ev: ContextRequest) => {
    const { callback } = ev;
    if (ev.context !== DIRTY_STATE_CONTEXT || !callback) return;
    ev.stopPropagation();
    if (!ev.subscribe) {
      callback(this._value);
      return;
    }
    let unsubscribe = this._subscribers.get(callback);
    if (!unsubscribe) {
      unsubscribe = () => this._subscribers.delete(callback);
      this._subscribers.set(callback, unsubscribe);
    }
    callback(this._value, unsubscribe);
  };

  private _build(): DirtyStateValue {
    const isDirty = [...this._slices.values()].some(
      ({ initial, current }) => !sameData(initial, current),
    );
    return {
      isDirty,
      isEffectiveDirty: isDirty,
      setState: (state, key) => this._setState(state, key),
      markClean: () => this._markClean(),
    };
  }

  private _setState(state: unknown, key: string) {
    const slice = this._slices.get(key);
    if (!slice) {
      this._slices.set(key, {
        initial: structuredClone(state),
        current: state,
      });
    } else if (sameData(slice.current, state)) {
      return;
    } else {
      slice.current = state;
    }
    this._publish();
  }

  private _markClean() {
    for (const slice of this._slices.values()) {
      slice.initial = structuredClone(slice.current);
    }
    this._publish();
  }

  private _publish() {
    this._value = this._build();
    for (const [callback, unsubscribe] of [...this._subscribers]) {
      callback(this._value, unsubscribe);
    }
    this._onChange();
  }
}
