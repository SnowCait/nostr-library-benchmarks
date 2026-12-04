# Nostr library benchmarks

Benchmark Nostr libraries' functions.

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
CPU | AMD EPYC 9V74 80-Core Processor
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        107.8 ns |     9,278,000 | (104.4 ns … 275.0 ns) | 108.9 ns | 134.7 ns | 138.9 ns |
| JSON.parse   |         68.3 ns |    14,650,000 | ( 65.9 ns … 113.6 ns) |  67.8 ns |  80.3 ns | 106.7 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark         | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ----------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| sign              |          1.2 ms |         857.7 | (922.4 µs …   7.1 ms) |   1.3 ms |   2.2 ms |   2.4 ms |
| verifySignature   |        767.0 µs |         1,304 | (613.0 µs …   1.6 ms) | 828.5 µs |   1.5 ms |   1.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.1 µs |       473,500 | (  2.0 µs …   2.4 µs) |   2.2 µs |   2.4 µs |   2.4 µs |
| getPublicKey        |        109.9 µs |         9,101 | ( 90.3 µs … 724.1 µs) | 103.8 µs | 254.2 µs | 270.3 µs |
| getEventHash        |          4.2 µs |       237,300 | (  3.0 µs … 187.9 µs) |   3.8 µs |  14.1 µs |  19.4 µs |
| finalizeEvent       |          1.1 ms |         939.1 | (878.1 µs …   3.6 ms) |   1.1 ms |   2.7 ms |   2.9 ms |
| verifyEvent         |        667.9 µs |         1,497 | (558.1 µs …   1.2 ms) | 658.9 µs |   1.1 ms |   1.1 ms |
| serializeEvent      |          1.0 µs |       974,700 | (731.0 ns …  24.0 µs) | 971.0 ns |   2.9 µs |   3.4 µs |
| JSON.stringify      |          2.1 µs |       471,700 | (  1.1 µs …  16.1 µs) |   2.3 µs |   5.3 µs |   9.8 µs |
| JSON.parse          |          2.1 µs |       484,000 | (  1.0 µs …  14.6 µs) |   2.3 µs |   4.1 µs |   4.2 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          2.9 ms |         343.3 | (  2.5 ms …  11.1 ms) |   2.9 ms |   9.4 ms |  11.1 ms |
| generateSecretKey   |          5.1 µs |       194,600 | (  3.2 µs …  21.2 µs) |   5.7 µs |  13.1 µs |  21.2 µs |
| getPublicKey        |        213.3 µs |         4,689 | (199.4 µs … 372.6 µs) | 213.7 µs | 339.7 µs | 372.6 µs |
| finalizeEvent       |        443.8 µs |         2,253 | (416.8 µs … 813.2 µs) | 450.5 µs | 533.8 µs | 813.2 µs |
| verifyEvent         |        363.0 µs |         2,755 | (321.7 µs … 867.8 µs) | 363.2 µs | 754.4 µs | 867.8 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |          1.2 µs |       843,100 | (161.8 ns …   2.3 µs) |   1.8 µs |   2.3 µs |   2.3 µs |
| getPublicKey   |        110.1 µs |         9,082 | ( 92.6 µs …   1.2 ms) | 104.7 µs | 308.6 µs | 378.9 µs |
| signEvent      |          1.0 ms |         993.4 | (890.4 µs …   1.6 ms) |   1.0 ms |   1.5 ms |   1.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         46.0 ns |    21,740,000 | ( 40.0 ns … 102.9 µs) |  50.0 ns |  70.0 ns |  80.0 ns |
| loadWasmAsync          |         91.9 ns |    10,880,000 | ( 83.4 ns …   1.6 µs) |  89.7 ns | 126.6 ns | 134.9 ns |
| generate               |        118.2 µs |         8,457 | (111.7 µs …   2.8 ms) | 114.3 µs | 205.6 µs | 212.2 µs |
| signWithKeys           |        244.1 µs |         4,097 | (232.9 µs … 956.6 µs) | 242.6 µs | 418.0 µs | 441.5 µs |
| verify                 |        255.4 µs |         3,916 | (241.8 µs … 406.7 µs) | 258.2 µs | 286.5 µs | 301.5 µs |
| verify with fromJson   |        282.4 µs |         3,541 | (258.7 µs … 491.2 µs) | 283.8 µs | 456.3 µs | 481.1 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        115.9 µs |         8,628 | (100.9 µs … 437.5 µs) | 114.8 µs | 234.6 µs | 256.6 µs |
| getEventHash                |          4.3 µs |       233,600 | (  3.2 µs …  87.4 µs) |   3.9 µs |  13.8 µs |  19.5 µs |
| getSignature                |        973.9 µs |         1,027 | (828.1 µs …   2.0 ms) | 992.8 µs |   1.7 ms |   1.7 ms |
| seckeySigner                |        114.8 µs |         8,710 | ( 98.9 µs … 728.1 µs) | 106.0 µs | 331.4 µs | 370.3 µs |
| seckeySigner.getPublicKey   |        373.0 ns |     2,681,000 | (200.0 ns …  16.3 µs) | 351.0 ns |   1.5 µs |   1.7 µs |
| seckeySigner.signEvent      |        930.3 µs |         1,075 | (838.1 µs …   1.8 ms) | 961.2 µs |   1.5 ms |   1.7 ms |
| verify                      |        677.8 µs |         1,475 | (587.2 µs … 895.2 µs) | 687.9 µs | 812.9 µs | 846.2 µs |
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
cpu: AMD EPYC 9V74 80-Core Processor                
BenchmarkGenerate-4          	   28782	     41262 ns/op
BenchmarkPublic-4            	   39638	     30291 ns/op
BenchmarkSign-4              	   12902	     92971 ns/op
BenchmarkVerifySignature-4   	    7686	    156466 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.797s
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
AMD EPYC 9V74 3.69GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method           |       Mean |     Error |    StdDev |
| ---------------- | ---------: | --------: | --------: |
| GenerateNew      |   4.617 μs | 0.0286 μs | 0.0253 μs |
| Sign             | 586.137 μs | 0.7146 μs | 0.6335 μs |
| IsSignatureValid | 220.250 μs | 0.4956 μs | 0.3869 μs |

<!--- @@inject-end: csharp/BenchmarkDotNet.Artifacts/results/NostrClient-report-github.md --->

<!--- @@inject: csharp/BenchmarkDotNet.Artifacts/results/NNostrClient-report-github.md --->

```

BenchmarkDotNet v0.15.8, Linux Ubuntu 26.04.1 LTS (Resolute Raccoon)
AMD EPYC 9V74 3.69GHz, 1 CPU, 4 logical and 2 physical cores
.NET SDK 11.0.100
  [Host]     : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4
  DefaultJob : .NET 8.0.34 (8.0.34, 8.0.3426.52217), X64 RyuJIT x86-64-v4


```

| Method                |       Mean |     Error |    StdDev |
| --------------------- | ---------: | --------: | --------: |
| Create                |   2.261 μs | 0.0127 μs | 0.0113 μs |
| ComputeIdAndSignAsync | 568.913 μs | 1.0935 μs | 0.9131 μs |
| Verify                | 222.110 μs | 0.1868 μs | 0.1560 μs |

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
running 3 tests
test tests::bench_finalize ... bench:      65,056.43 ns/iter (+/- 701.74)
test tests::bench_generate ... bench:      20,555.41 ns/iter (+/- 223.93)
test tests::bench_verify   ... bench:      41,345.72 ns/iter (+/- 392.61)

test result: ok. 0 passed; 0 failed; 0 ignored; 3 measured; 0 filtered out; finished in 0.99s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
