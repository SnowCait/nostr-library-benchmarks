# Nostr library benchmarks

These benchmarks measure the performance of Nostr libraries using their public APIs.

The primary benchmark operations are secret key generation, public key derivation, event signing, and event verification.

The measured operations may differ between libraries depending on their public APIs. Additional benchmarks measure the performance of individual APIs.

Standard JavaScript APIs are also benchmarked as a reference for understanding the relative cost of Nostr-related operations.

## Benchamarks

Full log is
[here](https://github.com/SnowCait/nostr-library-benchmarks/actions/workflows/benchmark.yml).

### TypeScript (JavaScript)

Install [Deno](https://deno.com/).

```
cd typescript
deno bench
```

If you want to run NDK benchmark, add `--allow-env` flag at your own risk.

<!--- @@inject: typescript/benchmark-results.txt --->

```
CPU | AMD EPYC 9V45 96-Core Processor
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/applesauce-signers.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new PrivateKeySigner   |          1.8 µs |       556,000 | (  1.7 µs …   2.0 µs) |   1.8 µs |   2.0 µs |   2.0 µs |
| getPublicKey           |         76.2 µs |        13,120 | ( 65.1 µs … 527.9 µs) |  70.5 µs | 175.0 µs | 202.7 µs |
| signEvent              |        696.3 µs |         1,436 | (610.2 µs …   1.4 ms) | 709.1 µs |   1.2 ms |   1.3 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |         77.4 ns |    12,910,000 | ( 64.1 ns … 269.7 ns) |  71.3 ns | 200.6 ns | 213.9 ns |
| JSON.parse   |         52.5 ns |    19,040,000 | ( 44.5 ns …  89.9 ns) |  55.4 ns |  59.7 ns |  77.5 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        100.1 µs |         9,988 | ( 84.2 µs … 850.6 µs) |  97.3 µs | 216.1 µs | 251.2 µs |
| new NDKPrivateKeySigner        |         89.8 µs |        11,140 | ( 74.1 µs … 476.2 µs) |  87.6 µs | 204.6 µs | 235.6 µs |
| sign                           |        861.5 µs |         1,161 | (657.8 µs …   1.8 ms) | 875.1 µs |   1.6 ms |   1.6 ms |
| verifySignature                |        588.2 µs |         1,700 | (441.0 µs …   1.6 ms) | 601.5 µs |   1.2 ms |   1.3 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.2 µs |       449,900 | (  1.9 µs …   2.7 µs) |   2.4 µs |   2.7 µs |   2.7 µs |
| getPublicKey        |         87.3 µs |        11,460 | ( 67.1 µs … 464.3 µs) |  84.6 µs | 200.5 µs | 216.8 µs |
| getEventHash        |          3.4 µs |       296,900 | (  2.5 µs …  44.3 µs) |   3.2 µs |  11.5 µs |  16.1 µs |
| finalizeEvent       |        795.5 µs |         1,257 | (694.8 µs …   1.5 ms) | 806.1 µs |   1.3 ms |   1.4 ms |
| verifyEvent         |        528.5 µs |         1,892 | (442.4 µs …   1.5 ms) | 528.0 µs |   1.0 ms |   1.2 ms |
| serializeEvent      |        904.0 ns |     1,106,000 | (671.0 ns …  30.1 µs) | 881.0 ns |   2.0 µs |   2.9 µs |
| JSON.stringify      |          1.0 µs |       987,200 | (511.0 ns …  77.2 µs) | 862.0 ns |   3.1 µs |   4.3 µs |
| JSON.parse          |        855.0 ns |     1,170,000 | (501.0 ns …  27.9 µs) | 782.0 ns |   2.8 µs |   3.4 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          2.4 ms |         420.7 | (  1.9 ms …  10.0 ms) |   2.4 ms |   8.7 ms |   9.6 ms |
| generateSecretKey   |          3.3 µs |       300,600 | (  1.6 µs …  19.7 µs) |   3.8 µs |  11.0 µs |  18.1 µs |
| getPublicKey        |        241.5 µs |         4,141 | (220.9 µs … 349.8 µs) | 246.0 µs | 341.8 µs | 349.8 µs |
| finalizeEvent       |        475.1 µs |         2,105 | (432.7 µs … 634.7 µs) | 485.7 µs | 586.9 µs | 634.7 µs |
| verifyEvent         |        359.8 µs |         2,779 | (285.3 µs … 849.1 µs) | 377.6 µs | 776.4 µs | 849.1 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |        967.0 ns |     1,034,000 | (169.4 ns …   1.3 µs) |   1.1 µs |   1.3 µs |   1.3 µs |
| getPublicKey   |         90.2 µs |        11,080 | ( 73.9 µs …   1.0 ms) |  86.9 µs | 244.2 µs | 266.3 µs |
| signEvent      |        753.8 µs |         1,327 | (655.4 µs …   1.5 ms) | 782.6 µs |   1.2 ms |   1.4 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         40.0 ns |    25,000,000 | ( 30.0 ns …  82.0 µs) |  40.0 ns |  50.0 ns |  50.0 ns |
| loadWasmAsync          |         63.4 ns |    15,770,000 | ( 56.1 ns … 292.2 ns) |  63.5 ns | 127.4 ns | 130.1 ns |
| generate               |         88.6 µs |        11,290 | ( 86.2 µs … 696.3 µs) |  88.1 µs | 102.2 µs | 107.7 µs |
| SecretKey.generate     |         89.0 µs |        11,230 | ( 85.6 µs … 215.6 µs) |  88.5 µs | 112.5 µs | 119.2 µs |
| new Keys               |         88.9 µs |        11,250 | ( 86.5 µs … 290.7 µs) |  88.7 µs | 104.7 µs | 113.3 µs |
| signWithKeys           |        185.1 µs |         5,401 | (179.5 µs … 811.6 µs) | 186.0 µs | 219.9 µs | 249.4 µs |
| verify                 |        199.2 µs |         5,020 | (187.0 µs … 290.2 µs) | 201.4 µs | 220.2 µs | 231.1 µs |
| verify with fromJson   |        215.9 µs |         4,633 | (196.1 µs … 330.9 µs) | 219.0 µs | 299.8 µs | 301.9 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |         78.3 µs |        12,780 | ( 68.6 µs … 580.8 µs) |  74.4 µs | 157.7 µs | 182.4 µs |
| getEventHash                |          3.0 µs |       328,400 | (  2.5 µs …  98.1 µs) |   2.8 µs |   8.4 µs |  11.9 µs |
| getSignature                |        659.8 µs |         1,516 | (579.0 µs …   1.2 ms) | 677.1 µs |   1.1 ms |   1.1 ms |
| seckeySigner                |         76.9 µs |        13,010 | ( 67.4 µs … 794.6 µs) |  72.8 µs | 151.4 µs | 204.2 µs |
| seckeySigner.getPublicKey   |        199.0 ns |     5,025,000 | (140.0 ns …  21.4 µs) | 200.0 ns | 491.0 ns | 621.0 ns |
| seckeySigner.signEvent      |        637.4 µs |         1,569 | (567.8 µs …   1.1 ms) | 644.5 µs | 977.0 µs |   1.0 ms |
| verify                      |        471.4 µs |         2,121 | (420.4 µs … 872.2 µs) | 479.0 µs | 575.1 µs | 611.4 µs |
```

<!--- @@inject-end: typescript/benchmark-results.txt --->

### Go

Install [Go](https://go.dev/).

```
cd go
go test -bench .
```

<!--- @@inject: go/benchmark-results.txt --->

```
goos: linux
goarch: amd64
pkg: github.com/SnowCait/nostr-library-benchmarks
cpu: AMD EPYC 9V45 96-Core Processor                
BenchmarkGenerate-4          	   28478	     40382 ns/op
BenchmarkPublic-4            	   41883	     29300 ns/op
BenchmarkSign-4              	   10000	    104341 ns/op
BenchmarkVerifySignature-4   	    7618	    155112 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.610s
```

<!--- @@inject-end: go/benchmark-results.txt --->

### C#

Install [.NET SDK](https://dotnet.microsoft.com/).

```
cd csharp
dotnet run --configuration Release
```

<!--- @@inject: csharp/BenchmarkDotNet.Artifacts/results/NostrClient-report-github.md --->

```

BenchmarkDotNet v0.15.8, Linux Ubuntu 26.04.1 LTS (Resolute Raccoon)
AMD EPYC 9V45 4.51GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method           |       Mean |     Error |    StdDev |
| ---------------- | ---------: | --------: | --------: |
| GenerateNew      |   3.650 μs | 0.0430 μs | 0.0402 μs |
| DerivePublicKey  |  99.818 μs | 1.9271 μs | 1.8026 μs |
| Sign             | 292.709 μs | 4.7808 μs | 4.4720 μs |
| IsSignatureValid |  84.408 μs | 0.5030 μs | 0.4459 μs |

<!--- @@inject-end: csharp/BenchmarkDotNet.Artifacts/results/NostrClient-report-github.md --->

<!--- @@inject: csharp/BenchmarkDotNet.Artifacts/results/NNostrClient-report-github.md --->

```

BenchmarkDotNet v0.15.8, Linux Ubuntu 26.04.1 LTS (Resolute Raccoon)
AMD EPYC 9V45 4.51GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method                |       Mean |     Error |    StdDev |
| --------------------- | ---------: | --------: | --------: |
| Create                |   1.640 μs | 0.0102 μs | 0.0085 μs |
| CreateXOnlyPubKey     |  88.054 μs | 0.3791 μs | 0.3166 μs |
| ComputeIdAndSignAsync | 267.960 μs | 1.3671 μs | 1.2119 μs |
| Verify                |  88.492 μs | 0.3539 μs | 0.2955 μs |

<!--- @@inject-end: csharp/BenchmarkDotNet.Artifacts/results/NNostrClient-report-github.md --->

### Rust

Install [Rust](https://www.rust-lang.org/) and
[Build Tools](https://visualstudio.microsoft.com/ja/visual-cpp-build-tools/).

Add PATH of clang if needed.

```
rustup install nightly
```

```
cd rust
cargo +nightly bench
```

<!--- @@inject: rust/benchmark-results.txt --->

```
running 5 tests
test tests::bench_finalize            ... bench:      41,519.96 ns/iter (+/- 273.92)
test tests::bench_generate            ... bench:      12,952.10 ns/iter (+/- 87.44)
test tests::bench_keys_new            ... bench:      12,829.13 ns/iter (+/- 86.54)
test tests::bench_secret_key_generate ... bench:         112.31 ns/iter (+/- 1.08)
test tests::bench_verify              ... bench:      26,645.08 ns/iter (+/- 199.81)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 1.92s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
