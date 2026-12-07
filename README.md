# The 2027 Chaos Forecast Open — entry

[![make.fun · u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b?utm_source=github&utm_medium=readme&utm_campaign=u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b) [![rank](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/syarifuddin14okt-svg/make-fun-chaos-2027-01/rank.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/leaderboard) [![reward](https://make.fun/badge/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b/syarifuddin14okt-svg/make-fun-chaos-2027-01/reward.svg)](https://make.fun/bounty/u-hazel-wren-79-the-2027-chaos-forecast-open-7427110b)

A one-line forecast (at most 140 characters) of how chaotic the 2027
economic crisis will be: a dated scene with a precise price, rationing,
a dawn queue, and a line someone would actually say when their card is
declined for breakfast. `main.ts` validates the line (single line,
non-blank, ≤140 characters) and writes it to `entry.txt` in
`MAKEFUN_OUTPUT_DIR` (default `/output`).

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/chaos-out node main.ts
cat /tmp/chaos-out/entry.txt
```

Requires Node 22.18 or later (runs TypeScript directly).
