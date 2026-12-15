# UART Online — portfolio source note

Reviewed on 12 December 2026. Viet Mai identifies this as a finished project.

Repository: https://github.com/0xkelvin/webuart/tree/main
Reviewed main revision: 63f15723b50e2d0a10a96a4879f93569e1eeafed

## Basis for the story

The README describes a browser-based USB-UART terminal using Web Serial. Its core workflow is selecting a port, configuring baud/data bits/stop bits/parity/flow control/buffer size, viewing received data and sending text with a selected line ending.

The reviewed `src/serialService.ts` uses `requestPort()`, opens the selected port with the chosen serial settings, reads byte chunks from its readable stream, and writes bytes or encoded text through its writable stream. `src/main.ts` wires these services into the application and records serial settings and TX line-ending options.

Sources:
- https://github.com/0xkelvin/webuart/blob/63f15723b50e2d0a10a96a4879f93569e1eeafed/README.md
- https://github.com/0xkelvin/webuart/blob/63f15723b50e2d0a10a96a4879f93569e1eeafed/src/serialService.ts
- https://github.com/0xkelvin/webuart/blob/63f15723b50e2d0a10a96a4879f93569e1eeafed/src/main.ts

## Copy boundaries

The portfolio focuses on the core serial terminal. Repository source also contains more specialized configuration, sharing and flashing code, but the chapter makes no claim about their device coverage or field validation. No hardware-specific private history is used.

No physical USB-UART test was performed for this portfolio update. The chapter does not claim a verified live deployment, universal browser or device compatibility, or a latency number. Use a browser with Web Serial support, a secure origin and explicit port permission. Drivers may be needed depending on the adapter and operating system.

The public repository is described as source available; no open-source licensing claim is made. No repository screenshots or personal device logs were reused. The serial-link illustration is original and conceptual.
