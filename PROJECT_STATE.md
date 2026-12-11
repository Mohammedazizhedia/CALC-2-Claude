# CALC Project State

## Canonical development baseline
- Primary repository: `Mohammedazizhedia/CALC-2-Claude`
- Baseline branch: `main`
- Active development branch: `feature/smart-tools-foundation`
- Product direction: Arabic-first, bilingual (Arabic/English), offline-capable smart calculator.
- Existing delivery target: Android debug APK through GitHub Actions / Capacitor.

## Baseline capabilities observed
- Standard and scientific calculator modes.
- Expression parser implemented in JavaScript without `eval`.
- Arabic/English voice-command path and text-to-speech-independent browser speech recognition.
- Unit converter: length, weight, temperature, speed, area, volume, time, and data.
- Theme, accent color, font, and language preferences persisted in localStorage.
- Capacitor Android build workflow and speech-recognition plugin installation.

## Known correctness and engineering risks
- Expression parser does not consistently reject unmatched parentheses.
- Percentage handling is incomplete: the current parser's relative-percent branch does not match the way the percent token is consumed.
- The strict expression engine now has regression tests for precedence, right-associative powers, unary minus, relative percentages, malformed decimals/parentheses, implicit multiplication, division by zero, and scientific functions.
- A separate offline Smart Tools engine now exists in `smart-tools.js`, with Node regression tests in `tests/smart-tools.test.js`.
- GitHub Actions test step completed successfully on the foundation commit; Android packaging of the newly integrated Smart Tools screen is still being verified.
- The workflow downloads font assets at build time and performs repository mutation during a build; this reduces reproducibility and should be removed in a later build-pipeline pass.
- Converter values and labels need test coverage, especially temperature offsets and Egyptian feddan conversion.

## Working rules
1. Preserve existing functionality while making changes in small, reviewable batches.
2. Keep the current `main` branch unchanged during the foundation phase.
3. Do not delete the other CALC repositories until the consolidated app is verified.
4. Do not add network-dependent behavior to core calculator operations.
5. Treat financial outputs as estimates with clearly visible assumptions; never imply that an installment calculation is a bank quote.
6. Validate parser and converter logic before UI integration.
