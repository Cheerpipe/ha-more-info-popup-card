// Contains code derived from the Home Assistant frontend, licensed under the
// Apache License 2.0. This file has been modified. See NOTICE and
// LICENSE-APACHE in https://github.com/Cheerpipe/ha-more-info-popup-card

/**
 * `more-info-cover` since Home Assistant 2026.12: one drawing of the cover
 * that is dragged, its open / stop / close buttons and its favorites, for the
 * position or the tilt. The drawing and the buttons only say what to do
 * (`cover-command`); the more-info calls the action and tells in its header
 * what was asked for. This does the same for the state card
 * (`src/data/cover.ts`, `src/state-control/cover/cover-request-controller.ts`).
 */
import type { HassEntity, HomeAssistant } from "../ha/types";
import { CoverFeature } from "./native-helpers";
import { supports } from "./state-controls";

export type CoverMode = "position" | "tilt";

export type CoverCommand =
  | { mode: CoverMode; action: "open" | "close" | "stop" }
  | { mode: CoverMode; action: "set"; value: number };

/** What is being dragged on the drawing (`cover-drag-changed`). */
export interface CoverDrag {
  value: number;
  swipe?: { action: "open" | "close"; passedHalfway: boolean };
}

export interface CoverRequest {
  mode: CoverMode;
  value: number;
}

export interface CoverHeader {
  stateOverride: string;
  changedTextOverride?: string;
  stateAccent: boolean;
}

const hasPosition = (stateObj: HassEntity) =>
  supports(
    stateObj,
    CoverFeature.OPEN |
      CoverFeature.CLOSE |
      CoverFeature.STOP |
      CoverFeature.SET_POSITION,
  );

const hasTilt = (stateObj: HassEntity) =>
  supports(
    stateObj,
    CoverFeature.OPEN_TILT |
      CoverFeature.CLOSE_TILT |
      CoverFeature.STOP_TILT |
      CoverFeature.SET_TILT_POSITION,
  );

/** Position and tilt, with the buttons to go from one to the other. */
export const coverHasBothModes = (stateObj: HassEntity): boolean =>
  hasPosition(stateObj) && hasTilt(stateObj);

export const defaultCoverMode = (stateObj: HassEntity): CoverMode =>
  hasTilt(stateObj) && !hasPosition(stateObj) ? "tilt" : "position";

/** It can be put anywhere in between, not only open or closed. */
export const coverSetsValue = (
  stateObj: HassEntity,
  mode: CoverMode,
): boolean =>
  supports(
    stateObj,
    mode === "tilt"
      ? CoverFeature.SET_TILT_POSITION
      : CoverFeature.SET_POSITION,
  );

const SERVICES: Record<CoverMode, Record<CoverCommand["action"], string>> = {
  position: {
    open: "open_cover",
    close: "close_cover",
    stop: "stop_cover",
    set: "set_cover_position",
  },
  tilt: {
    open: "open_cover_tilt",
    close: "close_cover_tilt",
    stop: "stop_cover_tilt",
    set: "set_cover_tilt_position",
  },
};

/** Action and data of a command. */
export const coverService = (
  stateObj: HassEntity,
  command: CoverCommand,
): [string, Record<string, unknown>] => [
  SERVICES[command.mode][command.action],
  {
    entity_id: stateObj.entity_id,
    ...(command.action === "set"
      ? {
          [command.mode === "tilt" ? "tilt_position" : "position"]:
            command.value,
        }
      : {}),
  },
];

const valueFromState = ({ state }: HassEntity): number | undefined => {
  if (state === "unknown" || state === "unavailable") return undefined;
  return state === "closed" || state === "opening" ? 0 : 100;
};

export const coverValue = (
  stateObj: HassEntity,
  mode: CoverMode,
): number | undefined => {
  const { current_position: position, current_tilt_position: tilt } =
    stateObj.attributes;
  const value = mode === "tilt" ? tilt : position;
  // Without a value, the state says where it is. It only talks about the
  // slats when the cover doesn't move up and down.
  return value != null ||
    coverSetsValue(stateObj, mode) ||
    (mode === "tilt" && hasPosition(stateObj))
    ? (value ?? undefined)
    : valueFromState(stateObj);
};

const targetValue = (stateObj: HassEntity, command: CoverCommand): number => {
  if (command.action === "set") return command.value;
  const { open_tilt_position: open, closed_tilt_positions: closed } =
    stateObj.attributes;
  if (command.action === "open") {
    return command.mode === "tilt" ? (open ?? 100) : 100;
  }
  return command.mode === "tilt" ? (closed ?? [0])[0] : 0;
};

/** Mode, drag and last request of the cover of a state card. */
export class CoverControl {
  public mode: CoverMode = "position";

  public drag?: CoverDrag;

  public request?: CoverRequest;

  private _entityId?: string;

  private _stateObj?: HassEntity;

  private _startValue?: number;

  private _moving = false;

  constructor(private readonly _changed: () => void) {}

  /** The entity changed: another one, or another state. */
  public update(stateObj: HassEntity, mode?: CoverMode): void {
    if (this._entityId !== stateObj.entity_id) {
      this._entityId = stateObj.entity_id;
      this._stateObj = stateObj;
      this.mode = defaultCoverMode(stateObj);
      this.request = undefined;
      this.drag = undefined;
    } else if (this._stateObj !== stateObj) {
      this._stateObj = stateObj;
      this._stateChanged(stateObj);
    }
    if (mode) this.mode = mode;
  }

  public setMode(mode: CoverMode): void {
    this.mode = mode;
    this._changed();
  }

  public setDrag(drag: CoverDrag | undefined): void {
    this.drag = drag;
    this._changed();
  }

  public clear(): void {
    this._setRequest(undefined);
    this._changed();
  }

  /** A command was sent: what the header says until the cover gets there. */
  public sent(command: CoverCommand, stateObj: HassEntity): void {
    if (command.action === "stop") {
      if (this.request?.mode === command.mode) this.clear();
      return;
    }
    const value = targetValue(stateObj, command);
    const start = this._rounded(stateObj, command.mode);
    this._setRequest(
      start === value ? undefined : { mode: command.mode, value },
    );
    this._startValue = start;
    this._changed();
  }

  private _rounded(stateObj: HassEntity, mode: CoverMode) {
    const value = coverValue(stateObj, mode);
    return value === undefined ? undefined : Math.round(value);
  }

  private _stateChanged(stateObj: HassEntity) {
    if (!this.request) return;
    const value = this._rounded(stateObj, this.request.mode);
    if (value === this.request.value) {
      this._setRequest(undefined);
    } else if (["opening", "closing"].includes(stateObj.state)) {
      this._moving = true;
    } else if (
      // It stopped somewhere else.
      this._moving ||
      (value !== undefined && value !== this._startValue)
    ) {
      this._setRequest(undefined);
    }
  }

  private _setRequest(request: CoverRequest | undefined) {
    this.request = request;
    this._moving = false;
  }

  /** State header: where the cover is, is dragged to or was asked to go. */
  public header(hass: HomeAssistant, stateObj: HassEntity): CoverHeader {
    const { mode, drag, request } = this;
    const text = (key: string, values?: Record<string, unknown>) =>
      hass.localize(`ui.dialogs.more_info_control.cover.${key}`, values);
    const format = (of: CoverMode, value: number) =>
      hass.formatEntityAttributeValue(
        stateObj,
        of === "tilt" ? "current_tilt_position" : "current_position",
        Math.round(value),
      );
    const state = hass.formatEntityState(stateObj);
    const attrs = stateObj.attributes;
    const value = Math.round(
      (mode === "tilt"
        ? attrs.current_tilt_position
        : attrs.current_position) ?? 0,
    );
    const header: CoverHeader = {
      stateOverride: value ? `${state} · ${format(mode, value)}` : state,
      stateAccent: false,
    };
    if (drag && !drag.swipe) {
      const current = coverValue(stateObj, mode);
      return {
        stateOverride: format(mode, drag.value),
        changedTextOverride:
          current === undefined
            ? text("currently_unknown")
            : text("currently", { value: format(mode, current) }),
        stateAccent: true,
      };
    }
    if (drag?.swipe) {
      return drag.swipe.passedHalfway
        ? {
            stateOverride: text(
              drag.swipe.action === "close"
                ? "closes_on_release"
                : "opens_on_release",
            ),
            stateAccent: true,
          }
        : header;
    }
    if (!request) return header;
    return {
      ...header,
      changedTextOverride: coverSetsValue(stateObj, request.mode)
        ? text("requested", { value: format(request.mode, request.value) })
        : text(request.value ? "requested_open" : "requested_closed"),
    };
  }
}
