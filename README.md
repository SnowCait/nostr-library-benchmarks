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
CPU | AMD EPYC 7763 64-Core Processor
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        135.5 ns |     7,382,000 | (124.5 ns … 478.5 ns) | 130.1 ns | 299.2 ns | 381.1 ns |
| JSON.parse   |         85.1 ns |    11,750,000 | ( 82.5 ns … 124.2 ns) |  85.2 ns | 101.2 ns | 108.7 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        152.2 µs |         6,570 | (127.3 µs … 825.2 µs) | 146.2 µs | 355.4 µs | 380.3 µs |
| new NDKPrivateKeySigner        |        135.7 µs |         7,369 | (127.0 µs … 332.2 µs) | 131.4 µs | 283.2 µs | 302.5 µs |
| sign                           |          1.5 ms |         684.8 | (  1.2 ms …   2.9 ms) |   1.5 ms |   2.5 ms |   2.6 ms |
| verifySignature                |          1.1 ms |         893.0 | (858.7 µs …   2.1 ms) |   1.2 ms |   1.9 ms |   2.1 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.5 µs |       393,200 | (  2.3 µs …   2.8 µs) |   2.6 µs |   2.8 µs |   2.8 µs |
| getPublicKey        |        147.1 µs |         6,799 | (124.6 µs … 648.2 µs) | 143.7 µs | 318.0 µs | 359.8 µs |
| getEventHash        |          6.2 µs |       160,400 | (  4.4 µs …  73.0 µs) |   5.8 µs |  20.4 µs |  27.6 µs |
| finalizeEvent       |          1.4 ms |         728.2 | (  1.2 ms …   2.6 ms) |   1.4 ms |   2.4 ms |   2.6 ms |
| verifyEvent         |        867.6 µs |         1,153 | (783.5 µs …   1.2 ms) | 876.5 µs |   1.1 ms |   1.2 ms |
| serializeEvent      |          1.4 µs |       700,800 | (  1.1 µs …  25.5 µs) |   1.4 µs |   3.8 µs |   4.8 µs |
| JSON.stringify      |          2.8 µs |       359,300 | (  1.9 µs …  15.1 µs) |   3.1 µs |   5.6 µs |  14.5 µs |
| JSON.parse          |          2.7 µs |       366,400 | (  2.0 µs …  44.1 µs) |   2.8 µs |   4.1 µs |   5.6 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          3.8 ms |         265.7 | (  3.2 ms …  12.3 ms) |   3.6 ms |  11.1 ms |  12.3 ms |
| generateSecretKey   |          4.5 µs |       223,800 | (  3.7 µs …  25.5 µs) |   4.4 µs |   9.3 µs |  25.5 µs |
| getPublicKey        |        264.4 µs |         3,782 | (245.3 µs … 636.9 µs) | 273.8 µs | 622.0 µs | 636.9 µs |
| finalizeEvent       |        529.6 µs |         1,888 | (499.3 µs … 675.9 µs) | 538.7 µs | 632.0 µs | 675.9 µs |
| verifyEvent         |        429.3 µs |         2,329 | (389.2 µs … 901.9 µs) | 432.6 µs | 752.3 µs | 901.9 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |          1.3 µs |       787,800 | (229.0 ns …   2.0 µs) |   1.9 µs |   2.0 µs |   2.0 µs |
| getPublicKey   |        149.5 µs |         6,688 | (124.9 µs … 968.4 µs) | 142.9 µs | 351.4 µs | 386.6 µs |
| signEvent      |          1.4 ms |         737.9 | (  1.2 ms …   2.7 ms) |   1.4 ms |   2.0 ms |   2.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         59.0 ns |    16,950,000 | ( 49.0 ns …  41.4 µs) |  60.0 ns |  80.0 ns | 100.0 ns |
| loadWasmAsync          |        112.7 ns |     8,871,000 | ( 99.0 ns …   2.3 µs) | 105.4 ns | 262.0 ns | 266.6 ns |
| generate               |        142.9 µs |         6,998 | (135.8 µs …   3.8 ms) | 139.4 µs | 260.8 µs | 271.1 µs |
| SecretKey.generate     |        137.8 µs |         7,255 | (135.1 µs … 277.8 µs) | 136.9 µs | 158.1 µs | 163.1 µs |
| new Keys               |        141.2 µs |         7,084 | (135.4 µs … 320.9 µs) | 137.6 µs | 259.1 µs | 269.7 µs |
| signWithKeys           |        295.4 µs |         3,385 | (282.2 µs …   1.0 ms) | 293.9 µs | 570.2 µs | 615.5 µs |
| verify                 |        309.8 µs |         3,228 | (289.3 µs … 555.1 µs) | 309.8 µs | 515.1 µs | 541.2 µs |
| verify with fromJson   |        341.5 µs |         2,928 | (313.7 µs … 647.2 µs) | 339.0 µs | 609.7 µs | 620.3 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        157.5 µs |         6,351 | (136.0 µs … 745.2 µs) | 155.6 µs | 316.0 µs | 355.7 µs |
| getEventHash                |          6.6 µs |       151,100 | (  4.7 µs …  83.2 µs) |   6.6 µs |  22.8 µs |  29.0 µs |
| getSignature                |          1.3 ms |         767.8 | (  1.2 ms …   2.2 ms) |   1.3 ms |   2.0 ms |   2.1 ms |
| seckeySigner                |        148.0 µs |         6,757 | (135.4 µs … 364.6 µs) | 143.0 µs | 270.1 µs | 280.7 µs |
| seckeySigner.getPublicKey   |        602.0 ns |     1,661,000 | (320.0 ns … 102.0 µs) | 581.0 ns |   2.1 µs |   2.6 µs |
| seckeySigner.signEvent      |          1.3 ms |         782.1 | (  1.2 ms …   2.3 ms) |   1.3 ms |   1.9 ms |   2.0 ms |
| verify                      |        974.0 µs |         1,027 | (848.6 µs …   1.8 ms) | 979.3 µs |   1.7 ms |   1.7 ms |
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
cpu: AMD EPYC 7763 64-Core Processor                
BenchmarkGenerate-4          	   25813	     45976 ns/op
BenchmarkPublic-4            	   35173	     33845 ns/op
BenchmarkSign-4              	   10000	    107205 ns/op
BenchmarkVerifySignature-4   	    6748	    177258 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.653s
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
AMD EPYC 7763 3.24GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v3
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v3


```

| Method           |       Mean |     Error |    StdDev |
| ---------------- | ---------: | --------: | --------: |
| GenerateNew      |   4.982 μs | 0.0557 μs | 0.0521 μs |
| DerivePublicKey  | 227.386 μs | 0.3415 μs | 0.3195 μs |
| Sign             | 658.905 μs | 2.2574 μs | 2.1115 μs |
| IsSignatureValid | 266.923 μs | 0.4055 μs | 0.3594 μs |

<!--- @@inject-end: csharp/BenchmarkDotNet.Artifacts/results/NostrClient-report-github.md --->

<!--- @@inject: csharp/BenchmarkDotNet.Artifacts/results/NNostrClient-report-github.md --->

```

BenchmarkDotNet v0.15.8, Linux Ubuntu 26.04.1 LTS (Resolute Raccoon)
AMD EPYC 7763 3.24GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v3
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v3


```

| Method                |       Mean |     Error |    StdDev |
| --------------------- | ---------: | --------: | --------: |
| Create                |   2.672 μs | 0.0098 μs | 0.0087 μs |
| CreateXOnlyPubKey     | 204.212 μs | 0.0979 μs | 0.0868 μs |
| ComputeIdAndSignAsync | 638.408 μs | 1.6684 μs | 1.3932 μs |
| Verify                | 265.649 μs | 0.1795 μs | 0.1402 μs |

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
test tests::bench_finalize            ... bench:      73,942.00 ns/iter (+/- 798.49)
test tests::bench_generate            ... bench:      24,102.58 ns/iter (+/- 345.85)
test tests::bench_keys_new            ... bench:      24,005.89 ns/iter (+/- 267.54)
test tests::bench_secret_key_generate ... bench:         116.51 ns/iter (+/- 0.65)
test tests::bench_verify              ... bench:      45,706.07 ns/iter (+/- 8,799.27)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 2.63s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
