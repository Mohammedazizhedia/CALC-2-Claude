# Smart Tools — Product Specification

## Product goal
Make CALC useful beyond arithmetic by adding practical, explainable tools while keeping its standard and scientific calculator fast and uncluttered.

## Design principles
- Offline-first for all core calculations.
- Arabic-first with complete English localization.
- Inputs and outputs must show units and assumptions.
- Every result should expose the formula used.
- Smart Tools must be separate from the standard/scientific keypad.
- No silent financial assumptions and no claim that estimates are bank offers.

## First release scope

### 1. Percentage & price tools
- Find X percent of a value.
- Increase/decrease a value by a percentage.
- Discount: original price, discount percentage, discount amount, final price.
- VAT/tax: entered rate, net amount, tax amount, gross amount.
- Markup and profit margin as distinct modes, with clear definitions.

### 2. Installment estimator
- Principal / purchase price.
- Optional down payment.
- Number of installments.
- User-entered annual rate and rate method (simple estimate initially).
- Show financed amount, estimated installment, total paid, and total financing cost.
- Show the exact assumptions next to the result.

### 3. Date & duration
- Difference between two dates in days, weeks, months, and years.
- Add/subtract a duration from a date.
- Age/date milestones may follow after the basic date engine is validated.

### 4. Reusable calculations
- Save a calculation with a user-defined name.
- Reopen and edit its inputs.
- Keep recent calculations separate from favorites.
- Store data locally; provide clear delete/export controls in a later phase.

## Not in first release
- Live exchange rates.
- AI/cloud calculation.
- Bank-specific loan/credit-card claims.
- User accounts or cloud synchronization.

## Acceptance criteria
- Every tool has validated inputs, boundary tests, and deterministic outputs.
- Results remain correct for decimal inputs and localized Arabic/English entry.
- No existing calculator mode or converter behavior is removed.
- Tool navigation works on phone and tablet.
