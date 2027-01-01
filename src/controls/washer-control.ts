/**
 * `control: washer`: a front-load washing machine that shows its phase, made
 * like the vacuum of Home Assistant (`ha-state-control-vacuum-status`): one
 * drawing of 240x240 at 200px, in the color of the state, with every part in
 * it and CSS that shows and moves the ones of the phase.
 */
import { css, html, LitElement, svg } from "lit";
import { property } from "lit/decorators.js";
import { styleMap } from "lit/directives/style-map.js";
import type { WasherPhase } from "./washer";

export const WASHER_CONTROL_TAG = "more-info-popup-washer-control";

/** Clothes, resting on the bottom of the drum. */
const CLOTHES = [
  "M97 156q-2-13 9-14 11-2 14 8 2 9-5 14-16 2-18-8z",
  "M117 158q0-14 12-15 12 0 13 11 0 9-8 13-15 2-17-9z",
  "M107 149q3-11 13-10 11 1 11 11-3 8-12 8-11-1-12-9z",
];

/** Surface of the water: waves of 32, to move by one without a jump. */
const WATER = "M80 140q8-5 16 0t16 0 16 0 16 0 16 0 16 0 16 0";

/** A thread of steam, from under the drum to over it: waves of 26. */
const STEAM = "q-9-6.500 0-13t0-13".repeat(4);

/**
 * Colors that CSS can change from outside (a theme, UIX): the one of a phase,
 * `--appliance-drying-color`, or the one of all of them,
 * `--appliance-accent-color`, which like `color` leaves out the errors.
 */
const phaseColor = (phase: WasherPhase, color: string): string => {
  const shared = ["off", "ready"].includes(phase)
    ? `var(--appliance-base-color, ${color})`
    : phase === "error"
      ? color
      : `var(--appliance-accent-color, ${color})`;
  return `var(--appliance-${phase}-color, ${shared})`;
};

const delay = (seconds: number) => `animation-delay: ${-seconds}s`;

const turned = (count: number, d: string) =>
  Array.from(
    { length: count },
    (_, i) =>
      svg`<path transform="rotate(${(i * 360) / count} 120 134)" d=${d} />`,
  );

const snowflake = (x: number, y: number) =>
  `M${x - 2.5} ${y}h5M${x - 1.2} ${y - 2.2}l2.4 4.4M${x + 1.2} ${y - 2.2}l-2.4 4.4`;

/** What is seen through the glass of the door. */
const DRUM = svg`
  <g class="drum">
    <circle class="line thin" cx="120" cy="134" r="27" />
    <g class="fill" opacity="0.22">
      <circle cx="120" cy="118" r="1.4" />
      <circle cx="134" cy="126" r="1.4" />
      <circle cx="134" cy="142" r="1.4" />
      <circle cx="120" cy="150" r="1.4" />
      <circle cx="106" cy="142" r="1.4" />
      <circle cx="106" cy="126" r="1.4" />
    </g>
    <path class="line" opacity="0.4" d="M120 101v8M148.600 150.500l-7-4M91.400 150.500l7-4" />
  </g>
  <circle class="line part spun" cx="120" cy="134" r="27" stroke-dasharray="34 9 22 7 40 11 20 8.300" />
  <g class="clothes">
    ${CLOTHES.map(
      (d) =>
        svg`<path class="body" stroke-linejoin="round" d=${d} /><path class="fill" opacity="0.14" d=${d} />`,
    )}
  </g>
  <g class="part water">
    <g class="level">
      <g class="wave">
        <path class="fill" opacity="0.2" d="${WATER}v60H80z" />
        <path class="line" style="stroke-width: 1.6" d=${WATER} />
      </g>
    </g>
  </g>
  <g class="part bubbles line" style="stroke-width: 1.2">
    <circle cx="106" cy="138" r="2.6" />
    <circle style=${delay(0.9)} cx="121" cy="136" r="3.4" />
    <circle style=${delay(1.7)} cx="134" cy="139" r="2.2" />
  </g>
  <g class="part drops fill">
    <path d="M108 104q4 6 0 8-4-2 0-8z" />
    <path style=${delay(0.45)} d="M121 102q4 6 0 8-4-2 0-8z" />
    <path style=${delay(0.9)} d="M133 105q4 6 0 8-4-2 0-8z" />
  </g>
  <g class="part sun">
    <g class="rays line" style="stroke-width: 2.6">${turned(8, "M120 118.500v-7")}</g>
    <circle class="core fill" cx="120" cy="134" r="10.5" />
    <circle class="line" cx="120" cy="134" r="10.5" />
  </g>
  <g class="part steam">
    ${[
      [106, 152, 0],
      [134, 154, 1],
      [120, 156, 2],
      [112, 150, 3],
      [130, 150, 3.6],
    ].map(
      ([x, y, s]) =>
        svg`<circle class="fog" style=${delay(s!)} cx=${x!} cy=${y!} r="15" fill="url(#fog)" />`,
    )}
    <g mask="url(#rising)">
      <g class="threads line" style="stroke-width: 3.4">
        ${[105, 120, 135].map((x) => svg`<path d="M${x} 194${STEAM}" />`)}
      </g>
    </g>
  </g>
  <g class="part cool line">
    <g class="flake">${turned(6, "M120 134v-18M116 119.500l4 4 4-4")}</g>
    <g class="snow" style="stroke-width: 1.4">
      <path d=${snowflake(97, 124)} />
      <path style=${delay(2)} d=${snowflake(143, 126)} />
      <path style=${delay(2.7)} d=${snowflake(95, 122)} />
      <path style=${delay(0.7)} d=${snowflake(145, 124)} />
    </g>
  </g>
`;

const MACHINE = svg`
  <defs>
    <clipPath id="glass"><circle cx="120" cy="134" r="33" /></clipPath>
    <radialGradient id="fog">
      <stop offset="0" stop-color="var(--washer-color)" stop-opacity="0.55" />
      <stop offset="1" stop-color="var(--washer-color)" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="fade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0.08" stop-color="#fff" stop-opacity="0" />
      <stop offset="0.45" stop-color="#fff" />
      <stop offset="0.72" stop-color="#fff" />
      <stop offset="0.95" stop-color="#fff" stop-opacity="0" />
    </linearGradient>
    <!-- It stays still: the threads move under it. -->
    <mask id="rising" maskUnits="userSpaceOnUse" x="80" y="100" width="80" height="68">
      <rect x="80" y="100" width="80" height="68" fill="url(#fade)" />
    </mask>
  </defs>
  <circle class="glow fill" cx="120" cy="120" r="110" />
  <path
    class="part shake line"
    d="M49 92q-5 8 0 16M191 92q5 8 0 16M49 150q-5 8 0 16M191 150q5 8 0 16"
  />
  <g class="machine">
    <path class="body" d="M74 192v6h14v-6M152 192v6h14v-6" />
    <rect class="body" x="60" y="44" width="120" height="149" rx="10" />
    <path class="line" style="stroke-width: 1" opacity="0.35" d="M60 74h120" />
    <rect class="line" style="stroke-width: 1.4" opacity="0.6" x="69" y="53" width="31" height="12" rx="3" />
    <circle class="body" cx="120" cy="59" r="7" />
    <path class="line" d="M120 55v3" />
    <rect class="fill" opacity="0.14" x="140" y="53" width="31" height="12" rx="3" />
    <circle class="led fill" cx="165" cy="59" r="2.2" />
    <circle class="body" cx="120" cy="134" r="47" />
    <circle class="line thin" cx="120" cy="134" r="41" />
    <path class="line" style="stroke-width: 3" d="M162.500 124a43.700 43.700 0 0 1 0 20" />
    <circle class="body" cx="120" cy="134" r="34" />
    <g clip-path="url(#glass)">${DRUM}</g>
    <path
      class="part scan line"
      style="stroke-width: 3.5"
      d="M120 93.500a40.500 40.500 0 0 1 35 20.200"
    />
    <g class="part clock line">
      <circle cx="120" cy="134" r="18" />
      <path d="M120 134l7 5" />
      <path class="hand" d="M120 134v-12" />
    </g>
    <path class="part pause line" style="stroke-width: 6" d="M112 124v20M128 124v20" />
    <path class="part check line" style="stroke-width: 4.5" d="M105 135l10 10 20-21" />
    <g class="part alert">
      <path class="line" style="stroke-width: 5" d="M120 117v20" />
      <circle class="fill" cx="120" cy="149" r="3.2" />
    </g>
  </g>
`;

export class MoreInfoPopupWasherControl extends LitElement {
  @property() accessor phase: WasherPhase = "ready";

  /** Color of the phase. */
  @property() accessor color = "";

  /**
   * Color of the machine, to leave the one of the phase to what moves behind
   * the glass. Without it the whole drawing has the color of the phase.
   */
  @property() accessor baseColor: string | undefined;

  /** What the drawing shows, for a screen reader. */
  @property() accessor label = "";

  protected override render() {
    const accent = phaseColor(this.phase, this.color);
    return html`
      <svg
        class=${this.phase}
        style=${styleMap({
          "--washer-accent": accent,
          "--washer-base": this.baseColor
            ? `var(--appliance-base-color, ${this.baseColor})`
            : accent,
        })}
        viewBox="0 0 240 240"
        role="img"
        aria-label=${this.label}
      >
        ${MACHINE}
      </svg>
    `;
  }

  static override styles = css`
    :host {
      display: flex;
      align-items: center;
      justify-content: center;
    }
    svg {
      --washer-color: var(--washer-base);
      width: 200px;
      height: 200px;
      max-width: 100%;
      overflow: visible;
    }

    /* What tells the phase; the machine and the clothes keep the base color. */
    #fog,
    .led,
    .spun,
    .water,
    .bubbles,
    .drops,
    .sun,
    .steam,
    .cool,
    .scan,
    .clock,
    .pause,
    .check,
    .alert,
    .error .glow {
      --washer-color: var(--washer-accent);
    }

    .line {
      fill: none;
      stroke: var(--washer-color);
      stroke-width: 2;
      stroke-linecap: round;
      stroke-linejoin: round;
    }
    .body {
      fill: var(--appliance-body-color, var(--card-background-color, #fff));
      stroke: var(--washer-color);
      stroke-width: 2;
    }
    .fill {
      fill: var(--washer-color);
    }
    .thin {
      stroke-width: 0.8;
      opacity: 0.25;
    }
    .glow {
      opacity: 0.06;
    }
    .clothes .body {
      stroke-width: 1.6;
    }
    .spun {
      stroke-width: 9;
      stroke-linecap: butt;
    }
    .core {
      opacity: 0.2;
    }
    /* All of these turn around the center of the door. */
    .drum,
    .clothes,
    .spun,
    .scan,
    .hand,
    .rays,
    .flake {
      transform-origin: 120px 134px;
    }

    /* Each phase shows its parts. */
    .part,
    .clothes {
      opacity: 0;
      transition: opacity 400ms ease;
    }
    .level {
      transition: transform 800ms ease-in-out;
    }
    .delayed .clock,
    .detecting :is(.scan, .clothes),
    .washing :is(.water, .bubbles, .clothes),
    .rinsing :is(.water, .drops, .clothes),
    .spinning .shake,
    .drying .sun,
    .steaming .steam,
    .cooling .cool,
    .paused .pause,
    .done .check,
    .error .alert {
      opacity: 1;
    }
    .spinning .spun {
      opacity: 0.28;
    }
    .paused .clothes {
      opacity: 0.35;
    }
    :is(.drying, .steaming, .cooling) .drum {
      opacity: 0.45;
    }
    .off .machine {
      opacity: 0.6;
    }
    .off .led {
      opacity: 0;
    }
    .rinsing .level {
      transform: translateY(-13px);
    }

    /* And moves them. */
    .ready .led,
    .paused .pause,
    .drying .core {
      animation: blink 2.5s ease-in-out infinite;
    }
    :is(.ready, .done) .glow {
      animation: glow 4s ease-in-out infinite;
    }
    .error .glow {
      animation: error-glow 1.8s ease-in-out infinite;
    }
    .delayed .hand {
      animation: turn 8s linear infinite;
    }
    .detecting .scan {
      animation: turn 2.2s linear infinite;
    }
    .detecting .clothes {
      animation: rock 3.2s ease-in-out infinite;
    }
    .washing .drum {
      animation: wash 7s ease-in-out infinite;
    }
    .washing .clothes {
      animation: rock 2.4s ease-in-out infinite;
    }
    :is(.washing, .rinsing) .wave {
      animation: wave 2s linear infinite;
    }
    .washing .bubbles circle {
      animation: bubble 2.6s ease-in infinite;
    }
    .rinsing .drum {
      animation: wash 10s ease-in-out infinite;
    }
    .rinsing .clothes {
      animation: rock 4s ease-in-out infinite;
    }
    .rinsing .drops path {
      animation: drop 1.3s ease-in infinite;
    }
    .spinning :is(.drum, .spun) {
      animation: turn 0.7s linear infinite;
    }
    .spinning .machine {
      animation: vibrate 0.18s linear infinite;
    }
    .spinning .shake {
      animation: blink 0.5s ease-in-out infinite;
    }
    .drying .drum {
      animation: turn 9s linear infinite;
    }
    .drying .rays {
      animation: turn 16s linear infinite;
    }
    .steaming .threads {
      animation: rise 2.6s linear infinite;
    }
    .steaming .fog {
      transform-box: fill-box;
      transform-origin: center;
      animation: fog 4.2s ease-out infinite;
    }
    .cooling .flake {
      animation: turn 18s linear infinite;
    }
    .cooling .snow path {
      animation: snow 4s linear infinite;
    }

    @keyframes turn {
      to {
        transform: rotate(360deg);
      }
    }
    @keyframes rock {
      0%,
      100% {
        transform: rotate(-24deg);
      }
      50% {
        transform: rotate(24deg);
      }
    }
    @keyframes wash {
      0%,
      92%,
      100% {
        transform: rotate(0);
      }
      42%,
      50% {
        transform: rotate(300deg);
      }
    }
    @keyframes wave {
      to {
        transform: translateX(-32px);
      }
    }
    @keyframes bubble {
      0% {
        transform: translateY(0);
        opacity: 0;
      }
      25% {
        opacity: 0.7;
      }
      100% {
        transform: translateY(-22px);
        opacity: 0;
      }
    }
    @keyframes drop {
      0% {
        transform: translateY(-6px);
        opacity: 0;
      }
      25%,
      80% {
        opacity: 0.9;
      }
      100% {
        transform: translateY(22px);
        opacity: 0;
      }
    }
    @keyframes vibrate {
      0%,
      100% {
        transform: translate(0, 0);
      }
      25% {
        transform: translate(0.7px, -0.4px);
      }
      75% {
        transform: translate(-0.7px, 0.4px);
      }
    }
    @keyframes rise {
      to {
        transform: translateY(-26px);
      }
    }
    @keyframes fog {
      0% {
        transform: translateY(8px) scale(0.45);
        opacity: 0;
      }
      30% {
        opacity: 0.55;
      }
      100% {
        transform: translateY(-34px) scale(1.5);
        opacity: 0;
      }
    }
    @keyframes snow {
      0% {
        transform: translateY(-10px);
        opacity: 0;
      }
      30%,
      70% {
        opacity: 0.9;
      }
      100% {
        transform: translateY(26px);
        opacity: 0;
      }
    }
    @keyframes blink {
      0%,
      100% {
        opacity: 0.3;
      }
      50% {
        opacity: 1;
      }
    }
    @keyframes glow {
      0%,
      100% {
        opacity: 0.06;
      }
      50% {
        opacity: 0.14;
      }
    }
    @keyframes error-glow {
      0%,
      100% {
        opacity: 0.08;
      }
      50% {
        opacity: 0.35;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      svg * {
        animation: none !important;
        transition: none !important;
      }
    }
  `;
}

if (!customElements.get(WASHER_CONTROL_TAG)) {
  customElements.define(WASHER_CONTROL_TAG, MoreInfoPopupWasherControl);
}
