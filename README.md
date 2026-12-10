![Qevane Lens](assets/banner.svg)

# Qevane Verifier

Standalone Node.js content integrity verifier for Lens and Protocol capsules.

## Usage

`npm install --ignore-scripts` then `npm test`.

`node src/cli.js capsule.json [trustedDigest]` reports basic envelope structure, canonical digest match and optional independently supplied digest match. It deliberately never claims chain authentication. A digest supplied with the capsule is not a trust anchor. Rust and full chain witness verification are future directions.

## Ecosystem

[lens](https://github.com/tryqevanedevs/qevane-lens) · [core](https://github.com/tryqevanedevs/Qevane-core) · [protocol](https://github.com/tryqevanedevs/Qevane-protocol) · [verifier](https://github.com/tryqevanedevs/Qevane-verifier) · [indexer](https://github.com/tryqevanedevs/Qevane-indexer) · [sdk](https://github.com/tryqevanedevs/Qevane-sdk) · [archive](https://github.com/tryqevanedevs/Qevane-archive) · [contracts](https://github.com/tryqevanedevs/Qevane-contracts) · [docs](https://github.com/tryqevanedevs/Qevane-docs)

Engineering baseline, not a production deployment.

Official project domain: [qevane.com](https://qevane.com).

[Developer portal source](https://github.com/tryqevanedevs/Qevane-docs) · Intended hostname: `docs.qevane.com` (activation pending).
