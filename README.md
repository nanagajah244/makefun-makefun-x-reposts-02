# X Reposts — make.fun entry

[![make.fun](https://make.fun/badge/makefun-x-reposts-02.svg)](https://make.fun/c/makefun-x-reposts-02)
[![rank](https://make.fun/badge/makefun-x-reposts-02/nanagajah244/makefun-makefun-x-reposts-02/rank.svg)](https://make.fun/c/makefun-x-reposts-02)
[![reward](https://make.fun/badge/makefun-x-reposts-02/nanagajah244/makefun-makefun-x-reposts-02/reward.svg)](https://make.fun/c/makefun-x-reposts-02)

Entry by [@nanagajah244](https://make.fun/u/nanagajah244) for the
[make.fun X Reposts competition](https://make.fun/c/makefun-x-reposts-02)
($500, top 50, closes Sat 28 Nov 2026 14:30 WIB).

## What this is

The competition asks for make.fun's newest X posts to be reposted and liked.
The user posts from one public account, [@lepihrynt](https://x.com/lepihrynt),
each post a quote of, or a direct reply to, a different one of
[@makefunai](https://x.com/makefunai)'s newest posts (pool floor post:
https://x.com/makefunai/status/2125053632605196760). Each post's own words
carry make.fun and/or a tag of @makefunai, plus the play code.

Score = likes + 2×reposts + 2×quotes, summed over up to 15 posts. There is
no judge — engagement is the whole game. Top 50 share $500.

This repo holds the three posts the user published for the competition,
as a plain list in `POSTS.json`. The program in `main.ts` simply copies
that list to the output directory so the submitted artifact is exactly
the list of live posts — nothing else is computed or transformed.

The play code lives only in the post captions on X, not in this repo:
it is part of what the posts say, not part of the code.

## The posts

1. https://x.com/lepihrynt/status/2125822232819851421
2. https://x.com/lepihrynt/status/2125826158428385595
3. https://x.com/lepihrynt/status/2125827220350636274

## Run it

Requires Node 22+ (standard library only, no dependencies).

```sh
mkdir -p out
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `POSTS.json` to `out/POSTS.json`. Running it twice produces
byte-identical output.

## License

MIT — see [LICENSE](LICENSE).
