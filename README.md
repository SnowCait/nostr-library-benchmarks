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
deno bench -P
```

The `-P` flag grants the benchmark process file read access using
`typescript/deno.json` so nostr-verify can load its WASM file.

If you want to run the NDK benchmark, add the `--allow-env` flag at your own risk.

<!--- @@inject: typescript/benchmark-results.txt --->

```
CPU | Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/applesauce-signers.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new PrivateKeySigner   |          2.7 µs |       365,300 | (  2.5 µs …   3.2 µs) |   2.9 µs |   3.2 µs |   3.2 µs |
| getPublicKey           |        134.8 µs |         7,419 | (116.5 µs …   1.1 ms) | 132.7 µs | 330.9 µs | 343.8 µs |
| signEvent              |          1.3 ms |         782.3 | (  1.1 ms …   2.7 ms) |   1.3 ms |   2.2 ms |   2.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/innis-nostr-core.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey      |          2.7 µs |       368,400 | (  2.3 µs …   3.2 µs) |   2.8 µs |   3.2 µs |   3.2 µs |
| createLocalSigner      |        208.2 µs |         4,803 | (184.3 µs … 560.2 µs) | 205.1 µs | 417.5 µs | 500.4 µs |
| signEvent              |          1.2 ms |         829.2 | (  1.1 ms …   2.5 ms) |   1.2 ms |   2.1 ms |   2.4 ms |
| verifyEventSignature   |        696.4 µs |         1,436 | (656.5 µs …   1.3 ms) | 695.2 µs | 839.1 µs | 986.0 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        138.8 ns |     7,204,000 | (131.5 ns … 604.7 ns) | 138.3 ns | 276.5 ns | 315.9 ns |
| JSON.parse   |         75.2 ns |    13,310,000 | ( 71.3 ns … 153.6 ns) |  75.2 ns |  91.3 ns | 123.8 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        140.2 µs |         7,133 | (118.4 µs … 920.1 µs) | 139.2 µs | 328.9 µs | 373.6 µs |
| new NDKPrivateKeySigner        |        130.2 µs |         7,681 | (116.4 µs … 513.1 µs) | 125.4 µs | 316.7 µs | 332.9 µs |
| sign                           |          1.4 ms |         694.0 | (  1.2 ms …   3.1 ms) |   1.4 ms |   2.7 ms |   2.9 ms |
| verifySignature                |          1.0 ms |         970.4 | (809.5 µs …   2.0 ms) |   1.1 ms |   1.8 ms |   1.9 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-core.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey      |          3.1 µs |       324,200 | (  2.1 µs …   4.3 µs) |   3.5 µs |   4.3 µs |   4.3 µs |
| getPublicKey           |        131.7 µs |         7,595 | (116.8 µs … 581.2 µs) | 132.3 µs | 334.3 µs | 401.0 µs |
| finalizeEvent          |          1.3 ms |         783.2 | (  1.2 ms …   2.6 ms) |   1.3 ms |   1.8 ms |   2.1 ms |
| verifyEventSignature   |        796.9 µs |         1,255 | (748.9 µs …   1.5 ms) | 790.8 µs |   1.1 ms |   1.1 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.8 µs |       359,100 | (  2.5 µs …   3.0 µs) |   2.9 µs |   3.0 µs |   3.0 µs |
| getPublicKey        |        136.0 µs |         7,353 | (114.3 µs … 740.7 µs) | 132.9 µs | 311.2 µs | 329.5 µs |
| getEventHash        |          6.4 µs |       155,100 | (  4.6 µs … 750.5 µs) |   5.6 µs |  20.4 µs |  28.3 µs |
| finalizeEvent       |          1.3 ms |         794.6 | (  1.1 ms …   2.4 ms) |   1.3 ms |   1.7 ms |   2.0 ms |
| verifyEvent         |        809.5 µs |         1,235 | (727.4 µs …   1.4 ms) | 807.8 µs |   1.3 ms |   1.4 ms |
| serializeEvent      |          1.4 µs |       704,200 | (  1.0 µs …  25.1 µs) |   1.4 µs |   4.0 µs |   4.7 µs |
| JSON.stringify      |          3.3 µs |       303,400 | (  2.4 µs …  20.7 µs) |   3.6 µs |   6.2 µs |   9.6 µs |
| JSON.parse          |          3.3 µs |       299,000 | (  2.2 µs …  23.3 µs) |   3.6 µs |  14.4 µs |  18.0 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-verify.bench.ts

| benchmark   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ----------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| init        |        130.3 ns |     7,676,000 | (115.1 ns … 233.3 ns) | 130.2 ns | 191.9 ns | 225.7 ns |
| initSync    |          4.6 ns |   215,200,000 | (  4.6 ns …  13.1 ns) |   4.6 ns |   6.0 ns |   6.3 ns |
| verify      |        326.6 µs |         3,062 | (288.3 µs … 793.9 µs) | 324.7 µs | 655.6 µs | 701.1 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          3.7 ms |         273.8 | (  3.2 ms …   9.5 ms) |   3.7 ms |   7.8 ms |   9.5 ms |
| generateSecretKey   |          4.5 µs |       221,700 | (  3.5 µs …  12.9 µs) |   4.6 µs |  10.3 µs |  12.9 µs |
| getPublicKey        |        284.0 µs |         3,521 | (263.8 µs … 374.6 µs) | 293.2 µs | 311.4 µs | 374.6 µs |
| finalizeEvent       |        581.6 µs |         1,719 | (538.7 µs … 738.6 µs) | 592.5 µs | 736.0 µs | 738.6 µs |
| verifyEvent         |        464.4 µs |         2,153 | (404.9 µs …   1.3 ms) | 460.4 µs | 972.5 µs |   1.3 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |        876.6 ns |     1,141,000 | (278.7 ns …   1.5 µs) |   1.1 µs |   1.5 µs |   1.5 µs |
| getPublicKey   |        136.6 µs |         7,319 | (114.7 µs …   1.1 ms) | 135.8 µs | 355.4 µs | 386.9 µs |
| signEvent      |          1.3 ms |         785.5 | (  1.1 ms …   2.0 ms) |   1.3 ms |   1.8 ms |   1.8 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         54.0 ns |    18,520,000 | ( 47.0 ns …  43.0 µs) |  53.0 ns |  88.0 ns | 127.0 ns |
| loadWasmAsync          |        112.4 ns |     8,896,000 | ( 99.3 ns … 715.2 ns) | 106.2 ns | 285.0 ns | 318.1 ns |
| generate               |        152.4 µs |         6,561 | (144.5 µs … 861.9 µs) | 148.8 µs | 290.1 µs | 312.6 µs |
| SecretKey.generate     |        147.6 µs |         6,775 | (143.6 µs … 273.6 µs) | 146.6 µs | 182.5 µs | 192.4 µs |
| new Keys               |        149.9 µs |         6,673 | (144.1 µs … 365.1 µs) | 147.9 µs | 256.9 µs | 286.3 µs |
| signWithKeys           |        317.7 µs |         3,147 | (301.5 µs …   1.1 ms) | 311.7 µs | 634.4 µs | 679.7 µs |
| verify                 |        324.0 µs |         3,086 | (301.6 µs … 701.1 µs) | 321.4 µs | 589.7 µs | 667.4 µs |
| verify with fromJson   |        362.3 µs |         2,760 | (332.1 µs … 729.0 µs) | 359.9 µs | 706.5 µs | 714.4 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        147.7 µs |         6,773 | (126.8 µs … 839.1 µs) | 148.3 µs | 298.4 µs | 325.8 µs |
| getEventHash                |          6.4 µs |       156,900 | (  4.6 µs …  98.1 µs) |   6.0 µs |  22.2 µs |  31.5 µs |
| getSignature                |          1.2 ms |         828.9 | (  1.1 ms …   2.4 ms) |   1.2 ms |   1.8 ms |   2.3 ms |
| seckeySigner                |        137.8 µs |         7,259 | (127.0 µs … 378.6 µs) | 134.6 µs | 226.7 µs | 237.6 µs |
| seckeySigner.getPublicKey   |        544.0 ns |     1,838,000 | (381.0 ns …  20.4 µs) | 512.0 ns |   1.7 µs |   2.0 µs |
| seckeySigner.signEvent      |          1.2 ms |         829.6 | (  1.1 ms …   2.5 ms) |   1.2 ms |   2.2 ms |   2.3 ms |
| verify                      |        889.6 µs |         1,124 | (800.1 µs …   1.3 ms) | 901.3 µs |   1.2 ms |   1.3 ms |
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
cpu: Intel(R) Xeon(R) Platinum 8370C CPU @ 2.80GHz
BenchmarkGenerate-4          	   22526	     52914 ns/op
BenchmarkPublic-4            	   31214	     38437 ns/op
BenchmarkSign-4              	   10000	    117926 ns/op
BenchmarkVerifySignature-4   	    6141	    193736 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.768s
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
Intel Xeon Platinum 8370C CPU 2.80GHz (Max: 3.43GHz), 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method           |       Mean |     Error |    StdDev |
| ---------------- | ---------: | --------: | --------: |
| GenerateNew      |   5.534 μs | 0.0384 μs | 0.0359 μs |
| DerivePublicKey  | 192.113 μs | 0.4486 μs | 0.4196 μs |
| Sign             | 566.281 μs | 2.1551 μs | 1.9105 μs |
| IsSignatureValid | 217.686 μs | 0.3772 μs | 0.3528 μs |

<!--- @@inject-end: csharp/BenchmarkDotNet.Artifacts/results/NostrClient-report-github.md --->

<!--- @@inject: csharp/BenchmarkDotNet.Artifacts/results/NNostrClient-report-github.md --->

```

BenchmarkDotNet v0.15.8, Linux Ubuntu 26.04.1 LTS (Resolute Raccoon)
Intel Xeon Platinum 8370C CPU 2.80GHz (Max: 3.43GHz), 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method                |       Mean |     Error |    StdDev |
| --------------------- | ---------: | --------: | --------: |
| Create                |   2.319 μs | 0.0102 μs | 0.0090 μs |
| CreateXOnlyPubKey     | 180.262 μs | 0.5211 μs | 0.4874 μs |
| ComputeIdAndSignAsync | 545.023 μs | 1.2821 μs | 1.1993 μs |
| Verify                | 206.799 μs | 0.1626 μs | 0.1357 μs |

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
test tests::bench_finalize            ... bench:      67,970.09 ns/iter (+/- 4,413.27)
test tests::bench_generate            ... bench:      22,254.58 ns/iter (+/- 238.12)
test tests::bench_keys_new            ... bench:      22,151.92 ns/iter (+/- 412.93)
test tests::bench_secret_key_generate ... bench:         101.35 ns/iter (+/- 0.72)
test tests::bench_verify              ... bench:      41,588.46 ns/iter (+/- 2,497.51)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 2.21s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
