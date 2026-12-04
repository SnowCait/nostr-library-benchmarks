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
CPU | AMD EPYC 9V74 80-Core Processor
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        108.2 ns |     9,243,000 | (104.4 ns … 281.5 ns) | 108.2 ns | 143.8 ns | 217.2 ns |
| JSON.parse   |         68.8 ns |    14,530,000 | ( 66.9 ns …  90.3 ns) |  68.7 ns |  79.3 ns |  86.3 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        104.7 µs |         9,551 | ( 91.1 µs … 604.3 µs) |  99.7 µs | 237.5 µs | 261.4 µs |
| new NDKPrivateKeySigner        |         94.6 µs |        10,570 | ( 86.7 µs … 318.1 µs) |  89.7 µs | 207.2 µs | 225.8 µs |
| sign                           |          1.1 ms |         946.7 | (899.7 µs …   2.1 ms) |   1.1 ms |   1.7 ms |   1.7 ms |
| verifySignature                |        770.1 µs |         1,299 | (608.0 µs …   1.6 ms) | 818.9 µs |   1.5 ms |   1.6 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.0 µs |       491,700 | (  1.8 µs …   2.6 µs) |   2.2 µs |   2.6 µs |   2.6 µs |
| getPublicKey        |        108.1 µs |         9,251 | ( 89.6 µs … 543.3 µs) | 101.4 µs | 238.4 µs | 257.8 µs |
| getEventHash        |          4.0 µs |       251,200 | (  2.9 µs … 100.2 µs) |   3.5 µs |  14.7 µs |  19.8 µs |
| finalizeEvent       |        951.9 µs |         1,051 | (833.1 µs …   1.8 ms) | 983.4 µs |   1.5 ms |   1.7 ms |
| verifyEvent         |        612.2 µs |         1,633 | (538.1 µs …   1.1 ms) | 617.9 µs | 744.6 µs | 759.5 µs |
| serializeEvent      |        982.0 ns |     1,018,000 | (741.0 ns …  20.9 µs) | 922.0 ns |   2.7 µs |   3.4 µs |
| JSON.stringify      |          1.7 µs |       605,000 | (912.0 ns …   7.0 µs) |   1.8 µs |   3.5 µs |   4.0 µs |
| JSON.parse          |          1.9 µs |       527,100 | (991.0 ns …  17.8 µs) |   2.0 µs |   4.1 µs |  14.3 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          2.9 ms |         340.8 | (  2.5 ms …   9.7 ms) |   2.9 ms |   9.1 ms |   9.7 ms |
| generateSecretKey   |          3.9 µs |       259,000 | (  2.9 µs …  21.3 µs) |   4.1 µs |   8.4 µs |  21.3 µs |
| getPublicKey        |        214.5 µs |         4,662 | (197.9 µs … 804.1 µs) | 210.4 µs | 368.8 µs | 804.1 µs |
| finalizeEvent       |        430.7 µs |         2,322 | (411.3 µs … 700.6 µs) | 438.0 µs | 562.7 µs | 700.6 µs |
| verifyEvent         |        359.6 µs |         2,781 | (314.8 µs … 667.1 µs) | 353.8 µs | 587.4 µs | 667.1 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |        961.8 ns |     1,040,000 | (162.6 ns …   2.0 µs) |   1.4 µs |   2.0 µs |   2.0 µs |
| getPublicKey   |        104.3 µs |         9,591 | ( 89.4 µs … 882.3 µs) |  99.0 µs | 257.9 µs | 295.3 µs |
| signEvent      |        954.4 µs |         1,048 | (860.8 µs …   1.6 ms) | 979.7 µs |   1.3 ms |   1.4 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         46.0 ns |    21,740,000 | ( 40.0 ns …  66.7 µs) |  50.0 ns |  51.0 ns |  60.0 ns |
| loadWasmAsync          |         92.2 ns |    10,850,000 | ( 83.8 ns …   1.6 µs) |  90.7 ns | 123.1 ns | 137.4 ns |
| generate               |        116.5 µs |         8,580 | (111.8 µs … 814.1 µs) | 114.2 µs | 201.3 µs | 209.2 µs |
| SecretKey.generate     |        113.7 µs |         8,795 | (111.3 µs … 269.4 µs) | 112.7 µs | 131.9 µs | 150.5 µs |
| new Keys               |        114.3 µs |         8,752 | (111.5 µs … 360.8 µs) | 113.1 µs | 135.6 µs | 143.1 µs |
| signWithKeys           |        240.4 µs |         4,160 | (232.1 µs … 920.4 µs) | 242.0 µs | 282.3 µs | 298.1 µs |
| verify                 |        256.1 µs |         3,904 | (240.6 µs … 423.7 µs) | 258.2 µs | 317.4 µs | 388.0 µs |
| verify with fromJson   |        284.1 µs |         3,520 | (256.5 µs … 499.9 µs) | 281.2 µs | 489.8 µs | 494.2 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        111.3 µs |         8,989 | ( 98.1 µs … 570.9 µs) | 109.2 µs | 214.7 µs | 239.4 µs |
| getEventHash                |          4.1 µs |       241,400 | (  3.2 µs …  58.5 µs) |   3.8 µs |  12.5 µs |  16.8 µs |
| getSignature                |        931.0 µs |         1,074 | (822.6 µs …   1.7 ms) | 960.0 µs |   1.3 ms |   1.4 ms |
| seckeySigner                |        107.2 µs |         9,327 | ( 97.2 µs … 276.5 µs) | 103.3 µs | 195.5 µs | 204.6 µs |
| seckeySigner.getPublicKey   |        355.0 ns |     2,817,000 | (190.0 ns …  11.6 µs) | 340.0 ns |   1.4 µs |   1.6 µs |
| seckeySigner.signEvent      |        900.2 µs |         1,111 | (817.1 µs …   1.6 ms) | 918.5 µs |   1.0 ms |   1.1 ms |
| verify                      |        666.6 µs |         1,500 | (597.0 µs … 811.2 µs) | 680.4 µs | 774.1 µs | 795.2 µs |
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
BenchmarkGenerate-4          	   29257	     40464 ns/op
BenchmarkPublic-4            	   39627	     30284 ns/op
BenchmarkSign-4              	   12732	     94269 ns/op
BenchmarkVerifySignature-4   	    7671	    157577 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.800s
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
| GenerateNew      |   4.315 μs | 0.0807 μs | 0.0715 μs |
| DerivePublicKey  | 199.583 μs | 0.5139 μs | 0.4291 μs |
| Sign             | 597.593 μs | 1.1382 μs | 0.9505 μs |
| IsSignatureValid | 214.130 μs | 0.6295 μs | 0.5257 μs |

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
| Create                |   2.248 μs | 0.0113 μs | 0.0106 μs |
| CreateXOnlyPubKey     | 184.577 μs | 0.3688 μs | 0.3080 μs |
| ComputeIdAndSignAsync | 565.928 μs | 0.9833 μs | 0.8211 μs |
| Verify                | 219.243 μs | 0.2407 μs | 0.2134 μs |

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
test tests::bench_finalize            ... bench:      64,714.70 ns/iter (+/- 647.69)
test tests::bench_generate            ... bench:      20,494.69 ns/iter (+/- 127.26)
test tests::bench_keys_new            ... bench:      20,407.84 ns/iter (+/- 198.16)
test tests::bench_secret_key_generate ... bench:          87.61 ns/iter (+/- 1.70)
test tests::bench_verify              ... bench:      40,145.46 ns/iter (+/- 475.45)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 2.19s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
