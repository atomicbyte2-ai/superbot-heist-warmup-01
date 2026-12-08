# superbot-heist-warmup-01

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node](https://img.shields.io/badge/node-%3E%3D22-brightgreen.svg)](https://nodejs.org)
[![make.fun](https://img.shields.io/badge/make.fun-superbot--heist--warmup--01-blue.svg)](https://make.fun/c/superbot-heist-warmup-01)

Take the first three keys from the Tendrelo vault — a make.fun `superbot-heist-warmup-01` entry.

A Node 22 program (`main.ts`, stdlib only) that talks HTTP to the vault at `MAKEFUN_ENV_URL`, claims the vault's first three private keys, and exits when done. No model calls. Deterministic: exactly 7 requests.
