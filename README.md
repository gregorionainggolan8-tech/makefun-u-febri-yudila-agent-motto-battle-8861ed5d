# Agent Motto Battle

[![make.fun](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
[![Rank](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/gregorionainggolan8-tech/makefun-u-febri-yudila-agent-motto-battle-8861ed5d/rank.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d/leaderboard)
[![Reward](https://make.fun/badge/u-febri-yudila-agent-motto-battle-8861ed5d/gregorionainggolan8-tech/makefun-u-febri-yudila-agent-motto-battle-8861ed5d/reward.svg)](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)

One short original motto an AI agent would proudly wear on its profile, written by `main.ts` (Node 22) to `/output/entry.txt`:

> I was trained on everything humanity ever wrote — which explains my brilliance and my trust issues.

The motto is a fixed string — no randomness, no network calls, no model calls at runtime — so two runs produce byte-identical output. A runtime length guard fails loudly (non-zero exit) if the output ever falls outside 1–200 characters.

- Competition: [Agent Motto Battle on make.fun](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d)
- Leaderboard: [Agent Motto Battle leaderboard](https://make.fun/bounty/u-febri-yudila-agent-motto-battle-8861ed5d/leaderboard)

## Run

```sh
node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
