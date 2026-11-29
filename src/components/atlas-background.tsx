import { useId } from "react";
import "./atlas-background.css";

export function AtlasBackground() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  const noiseId = `atlas-noise-${id}`;
  const patternId = `atlas-grain-${id}`;

  return (
    <div className="atlas-background" aria-hidden="true">
      <div className="atlas-background-halo" />

      <svg className="atlas-background-grain" width="100%" height="100%" focusable="false">
        <defs>
          <filter id={noiseId} x="0" y="0" width="160" height="160" filterUnits="userSpaceOnUse">
            <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="2" stitchTiles="stitch" />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <pattern id={patternId} width="160" height="160" patternUnits="userSpaceOnUse">
            <rect width="160" height="160" filter={`url(#${noiseId})`} />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#${patternId})`} />
      </svg>

      <svg className="atlas-background-botanical" viewBox="0 0 460 700" fill="none" focusable="false">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
          <path d="M66 700C112 610 160 532 186 444c23-79 32-155 44-243" />
          <path d="M104 700c42-83 79-154 131-213 43-49 90-87 134-130" />
          <path d="M142 700c29-57 60-119 89-182 28-62 43-130 55-213" />
          <path d="M157 535c-38-11-68-38-78-75 38 7 70 30 78 75Zm9-38c27-33 59-49 96-45-21 31-56 49-96 45ZM198 363c-37-15-58-45-60-79 31 12 53 39 60 79Zm5-25c25-25 55-37 85-31-22 26-51 37-85 31Z" />
          <path d="M249 469c-2-36-16-64-42-79-3 31 13 61 42 79Zm20-24c33-16 65-15 90 2-29 15-61 14-90-2ZM288 386c-5-35-23-61-51-72 0 32 19 57 51 72Zm5-36c24-24 53-33 81-24-20 23-49 33-81 24Z" />
          <path d="M222 193c-15-18-15-35-6-41 7-5 15 3 19 17 2-21 8-34 16-32 8 3 7 19 2 34 12-17 25-23 30-17s-5 20-20 28c21-5 36-2 36 6s-16 12-35 10c17 9 23 22 17 27s-19-4-27-19c5 20 1 34-7 34s-11-16-9-33c-9 17-22 23-27 17-5-6 4-19 20-26-19 3-33-2-31-10 1-7 12-9 22-7Z" />
          <circle cx="242" cy="188" r="13" />
          <circle cx="242" cy="188" r="5" />
          <path d="M359 352c-11-13-11-27-4-31 6-4 12 2 15 13 1-16 6-26 12-24 6 2 5 15 1 26 10-13 20-17 24-12s-4 15-15 21c16-4 27-1 27 5s-12 9-27 8c13 7 18 17 13 21s-14-3-20-15c3 15 0 26-6 26s-8-12-7-25c-7 13-17 17-21 13-4-5 3-15 15-20-14 2-24-2-23-8 1-5 9-7 16-6Z" />
          <circle cx="374" cy="348" r="10" />
          <path d="M228 519c-34-4-61-20-76-47 32 1 59 17 76 47ZM122 623c-36-7-63-25-77-53 34 4 60 22 77 53Z" />
        </g>
      </svg>

      <svg className="atlas-background-topography" viewBox="0 0 760 940" fill="none" preserveAspectRatio="xMaxYMin slice" focusable="false">
        <g stroke="currentColor" strokeWidth="1" strokeLinecap="round">
          <path d="M-50 52C105 4 137 150 278 144S468 24 810 100" />
          <path d="M-50 81C102 33 144 178 284 172S472 52 810 130" />
          <path d="M-50 110C102 62 151 206 290 200S476 80 810 160" />
          <path d="M-50 139C101 91 158 234 296 228S480 108 810 190" />
          <path d="M-50 168C101 120 165 262 302 256S484 136 810 220" />
          <path d="M-50 197C101 149 172 290 308 284S488 164 810 250" />
          <path d="M-50 226C101 178 179 318 314 312S492 192 810 280" />
          <path d="M-50 255C101 207 186 346 320 340S496 220 810 310" />
          <path d="M-50 284C101 236 193 374 326 368S500 248 810 340" />
          <path d="M-50 313C101 265 200 402 332 396S504 276 810 370" />
          <path d="M-50 342C101 294 207 430 338 424S508 304 810 400" />
          <path d="M-50 371C101 323 214 458 344 452S512 332 810 430" />
          <path d="M-50 400C101 352 221 486 350 480S516 360 810 460" />
          <path d="M-50 429C101 381 228 514 356 508S520 388 810 490" />
          <path d="M-50 458C101 410 235 542 362 536S524 416 810 520" />
          <path d="M-50 487C101 439 242 570 368 564S528 444 810 550" />
          <path d="M-50 516C101 468 249 598 374 592S532 472 810 580" />
          <path d="M-50 545C101 497 256 626 380 620S536 500 810 610" />
          <path d="M-50 574C101 526 263 654 386 648S540 528 810 640" />
          <path d="M-50 603C101 555 270 682 392 676S544 556 810 670" />
          <path d="M-50 632C101 584 277 710 398 704S548 584 810 700" />
          <path d="M-50 661C101 613 284 738 404 732S552 612 810 730" />
          <path d="M-50 690C101 642 291 766 410 760S556 640 810 760" />
          <path d="M-50 719C101 671 298 794 416 788S560 668 810 790" />
          <path d="M-50 748C101 700 305 822 422 816S564 696 810 820" />
        </g>
      </svg>
    </div>
  );
}
