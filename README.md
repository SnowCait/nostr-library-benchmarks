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
| new URL      |        107.0 ns |     9,347,000 | (104.2 ns … 212.4 ns) | 108.0 ns | 123.0 ns | 155.7 ns |
| JSON.parse   |         66.5 ns |    15,040,000 | ( 64.6 ns … 110.0 ns) |  66.4 ns |  74.4 ns |  88.2 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark         | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ----------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| sign              |          1.1 ms |         883.0 | (915.2 µs …   7.3 ms) |   1.2 ms |   2.1 ms |   2.3 ms |
| verifySignature   |        793.7 µs |         1,260 | (614.0 µs …   1.6 ms) | 841.7 µs |   1.5 ms |   1.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.1 µs |       481,100 | (  1.8 µs …   2.2 µs) |   2.2 µs |   2.2 µs |   2.2 µs |
| getPublicKey        |        105.2 µs |         9,508 | ( 89.5 µs … 477.9 µs) | 100.1 µs | 228.2 µs | 240.3 µs |
| getEventHash        |          4.0 µs |       246,900 | (  3.0 µs …  97.3 µs) |   3.6 µs |  15.1 µs |  19.1 µs |
| finalizeEvent       |        971.0 µs |         1,030 | (869.7 µs …   1.7 ms) |   1.0 ms |   1.2 ms |   1.4 ms |
| verifyEvent         |        623.4 µs |         1,604 | (552.2 µs …   1.1 ms) | 629.9 µs | 760.8 µs | 787.8 µs |
| serializeEvent      |        984.0 ns |     1,016,000 | (722.0 ns …  23.0 µs) | 932.0 ns |   3.1 µs |   3.5 µs |
| JSON.stringify      |          2.0 µs |       509,700 | (981.0 ns …  17.2 µs) |   2.2 µs |   4.9 µs |   5.8 µs |
| JSON.parse          |          1.8 µs |       568,800 | (951.0 ns …   7.3 µs) |   1.9 µs |   3.8 µs |   3.9 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          3.0 ms |         328.9 | (  2.7 ms …   9.5 ms) |   3.1 ms |   8.8 ms |   9.5 ms |
| generateSecretKey   |          4.0 µs |       246,900 | (  3.0 µs …  19.9 µs) |   4.4 µs |   8.2 µs |  19.9 µs |
| getPublicKey        |        214.9 µs |         4,653 | (199.8 µs … 358.2 µs) | 216.5 µs | 343.1 µs | 358.2 µs |
| finalizeEvent       |        430.3 µs |         2,324 | (408.9 µs … 726.6 µs) | 436.0 µs | 640.8 µs | 726.6 µs |
| verifyEvent         |        354.6 µs |         2,820 | (315.5 µs … 712.3 µs) | 353.7 µs | 616.8 µs | 712.3 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |          1.1 µs |       922,500 | (162.0 ns …   2.2 µs) |   1.6 µs |   2.2 µs |   2.2 µs |
| getPublicKey   |        106.5 µs |         9,387 | ( 91.3 µs … 908.5 µs) | 101.5 µs | 294.5 µs | 329.9 µs |
| signEvent      |        975.4 µs |         1,025 | (865.0 µs …   1.9 ms) | 993.3 µs |   1.6 ms |   1.8 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         46.0 ns |    21,740,000 | ( 40.0 ns …  26.6 µs) |  50.0 ns |  70.0 ns |  71.0 ns |
| loadWasmAsync          |         92.2 ns |    10,840,000 | ( 81.1 ns …   1.8 µs) |  88.8 ns | 181.2 ns | 185.4 ns |
| generate               |        114.7 µs |         8,721 | (111.7 µs … 804.1 µs) | 113.8 µs | 133.6 µs | 139.6 µs |
| toEvent                |        252.4 µs |         3,961 | (238.0 µs … 856.6 µs) | 249.6 µs | 430.6 µs | 441.7 µs |
| verify                 |        258.1 µs |         3,875 | (240.4 µs … 430.6 µs) | 258.8 µs | 396.4 µs | 414.4 µs |
| verify with fromJson   |        279.3 µs |         3,581 | (258.4 µs … 497.4 µs) | 280.1 µs | 470.3 µs | 479.5 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        109.7 µs |         9,114 | ( 97.8 µs … 407.1 µs) | 107.9 µs | 233.4 µs | 249.2 µs |
| getEventHash                |          4.2 µs |       235,300 | (  3.2 µs …  69.4 µs) |   3.9 µs |  12.6 µs |  19.3 µs |
| getSignature                |        928.6 µs |         1,077 | (835.2 µs …   1.7 ms) | 960.1 µs |   1.1 ms |   1.4 ms |
| seckeySigner                |        107.2 µs |         9,328 | ( 96.6 µs … 287.5 µs) | 102.2 µs | 195.6 µs | 203.6 µs |
| seckeySigner.getPublicKey   |        388.0 ns |     2,577,000 | (200.0 ns …  72.8 µs) | 341.0 ns |   1.6 µs |   1.9 µs |
| seckeySigner.signEvent      |        918.5 µs |         1,089 | (822.6 µs …   1.7 ms) | 940.9 µs |   1.6 ms |   1.6 ms |
| verify                      |        674.4 µs |         1,483 | (614.5 µs … 829.2 µs) | 684.3 µs | 801.4 µs | 820.7 µs |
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
BenchmarkGeneratePrivateKey-4   	   29367	     40424 ns/op
BenchmarkGetPublicKey-4         	   39602	     30275 ns/op
BenchmarkSign-4                 	   12750	     94067 ns/op
BenchmarkVerify-4               	    7358	    161931 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.784s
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
| GenerateNew      |   4.476 μs | 0.0414 μs | 0.0387 μs |
| Sign             | 588.927 μs | 0.4567 μs | 0.3813 μs |
| IsSignatureValid | 224.403 μs | 0.3450 μs | 0.3228 μs |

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
| Create                |   2.283 μs | 0.0090 μs | 0.0075 μs |
| ComputeIdAndSignAsync | 566.079 μs | 0.1984 μs | 0.1656 μs |
| Verify                | 219.498 μs | 0.1651 μs | 0.1464 μs |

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
test tests::bench_generate ... bench:      20,572.88 ns/iter (+/- 6,852.10)
test tests::bench_to_event ... bench:      64,911.07 ns/iter (+/- 623.41)
test tests::bench_verify   ... bench:      40,155.20 ns/iter (+/- 431.57)

test result: ok. 0 passed; 0 failed; 0 ignored; 3 measured; 0 filtered out; finished in 1.49s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
