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

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/applesauce-signers.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new PrivateKeySigner   |          2.6 µs |       392,000 | (  2.4 µs …   2.9 µs) |   2.6 µs |   2.9 µs |   2.9 µs |
| getPublicKey           |        149.4 µs |         6,693 | (127.9 µs …   1.2 ms) | 143.7 µs | 369.9 µs | 402.7 µs |
| signEvent              |          1.4 ms |         694.3 | (  1.2 ms …   2.9 ms) |   1.5 ms |   2.7 ms |   2.7 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        149.4 ns |     6,691,000 | (143.6 ns … 350.1 ns) | 149.8 ns | 308.2 ns | 327.9 ns |
| JSON.parse   |         84.3 ns |    11,860,000 | ( 80.8 ns … 114.8 ns) |  83.9 ns |  99.8 ns | 104.0 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        157.7 µs |         6,341 | (132.1 µs … 823.7 µs) | 153.8 µs | 389.3 µs | 417.6 µs |
| new NDKPrivateKeySigner        |        139.1 µs |         7,191 | (128.4 µs … 439.3 µs) | 133.4 µs | 361.3 µs | 386.8 µs |
| sign                           |          1.5 ms |         657.9 | (  1.3 ms …   2.7 ms) |   1.5 ms |   2.4 ms |   2.5 ms |
| verifySignature                |          1.1 ms |         872.8 | (872.6 µs …   1.9 ms) |   1.2 ms |   1.9 ms |   1.9 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-core.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey      |          2.7 µs |       376,000 | (  2.0 µs …   4.1 µs) |   2.8 µs |   4.1 µs |   4.1 µs |
| getPublicKey           |        158.5 µs |         6,308 | (129.9 µs … 653.0 µs) | 159.8 µs | 430.8 µs | 508.3 µs |
| finalizeEvent          |          1.4 ms |         704.3 | (  1.2 ms …   2.3 ms) |   1.5 ms |   2.3 ms |   2.3 ms |
| verifyEventSignature   |        887.2 µs |         1,127 | (841.4 µs …   1.6 ms) | 875.6 µs |   1.2 ms |   1.3 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.7 µs |       372,000 | (  2.5 µs …   2.9 µs) |   2.7 µs |   2.9 µs |   2.9 µs |
| getPublicKey        |        157.1 µs |         6,365 | (129.5 µs … 908.3 µs) | 152.3 µs | 354.4 µs | 377.9 µs |
| getEventHash        |          6.9 µs |       145,200 | (  4.6 µs …  63.5 µs) |   6.7 µs |  27.3 µs |  32.8 µs |
| finalizeEvent       |          1.4 ms |         713.0 | (  1.2 ms …   2.4 ms) |   1.4 ms |   2.2 ms |   2.4 ms |
| verifyEvent         |        881.8 µs |         1,134 | (773.7 µs …   1.5 ms) | 881.4 µs |   1.3 ms |   1.4 ms |
| serializeEvent      |          1.7 µs |       600,200 | (  1.2 µs …  31.6 µs) |   1.6 µs |   5.3 µs |   9.3 µs |
| JSON.stringify      |          3.2 µs |       313,400 | (  2.0 µs …   7.4 µs) |   3.7 µs |   6.6 µs |   6.9 µs |
| JSON.parse          |          3.0 µs |       330,300 | (  1.9 µs …  19.5 µs) |   3.4 µs |   7.6 µs |  14.7 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          3.8 ms |         264.0 | (  3.3 ms …  12.0 ms) |   3.8 ms |   5.3 ms |  12.0 ms |
| generateSecretKey   |          7.1 µs |       141,400 | (  4.7 µs …  38.7 µs) |   7.3 µs |  15.8 µs |  38.7 µs |
| getPublicKey        |        270.1 µs |         3,702 | (250.1 µs … 464.6 µs) | 283.1 µs | 442.8 µs | 464.6 µs |
| finalizeEvent       |        545.9 µs |         1,832 | (510.4 µs … 723.8 µs) | 559.7 µs | 674.5 µs | 723.8 µs |
| verifyEvent         |        468.3 µs |         2,136 | (407.2 µs …   1.0 ms) | 460.0 µs | 976.6 µs |   1.0 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |          1.2 µs |       810,700 | (238.6 ns …   1.9 µs) |   1.7 µs |   1.9 µs |   1.9 µs |
| getPublicKey   |        157.7 µs |         6,343 | (130.6 µs …   1.5 ms) | 152.7 µs | 430.3 µs | 496.3 µs |
| signEvent      |          1.4 ms |         704.0 | (  1.2 ms …   3.1 ms) |   1.5 ms |   2.1 ms |   2.7 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         59.0 ns |    16,950,000 | ( 49.0 ns …  33.2 µs) |  60.0 ns |  61.0 ns |  90.0 ns |
| loadWasmAsync          |        113.5 ns |     8,810,000 | (101.2 ns … 589.6 ns) | 109.8 ns | 262.0 ns | 263.5 ns |
| generate               |        140.8 µs |         7,101 | (135.8 µs … 940.8 µs) | 139.4 µs | 188.9 µs | 263.2 µs |
| SecretKey.generate     |        139.1 µs |         7,191 | (135.5 µs … 278.1 µs) | 137.2 µs | 182.8 µs | 189.9 µs |
| new Keys               |        138.9 µs |         7,201 | (135.5 µs … 367.3 µs) | 137.4 µs | 163.7 µs | 176.9 µs |
| signWithKeys           |        299.0 µs |         3,345 | (282.6 µs …   1.2 ms) | 297.0 µs | 568.3 µs | 608.8 µs |
| verify                 |        316.2 µs |         3,163 | (290.1 µs … 598.8 µs) | 315.1 µs | 484.8 µs | 524.1 µs |
| verify with fromJson   |        351.1 µs |         2,848 | (313.4 µs … 629.1 µs) | 354.0 µs | 547.5 µs | 565.8 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        164.0 µs |         6,097 | (139.9 µs … 818.7 µs) | 163.7 µs | 345.4 µs | 391.6 µs |
| getEventHash                |          7.0 µs |       142,400 | (  4.7 µs … 151.6 µs) |   7.2 µs |  24.3 µs |  35.2 µs |
| getSignature                |          1.3 ms |         757.2 | (  1.2 ms …   1.7 ms) |   1.4 ms |   1.5 ms |   1.6 ms |
| seckeySigner                |        155.2 µs |         6,442 | (139.0 µs … 425.7 µs) | 149.5 µs | 295.5 µs | 302.4 µs |
| seckeySigner.getPublicKey   |        578.0 ns |     1,730,000 | (321.0 ns …  27.6 µs) | 581.0 ns |   2.2 µs |   2.6 µs |
| seckeySigner.signEvent      |          1.3 ms |         764.5 | (  1.2 ms …   2.2 ms) |   1.4 ms |   1.5 ms |   2.0 ms |
| verify                      |        982.3 µs |         1,018 | (860.8 µs …   1.7 ms) |   1.0 ms |   1.6 ms |   1.6 ms |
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
BenchmarkGenerate-4          	   25149	     47251 ns/op
BenchmarkPublic-4            	   34666	     34509 ns/op
BenchmarkSign-4              	   10000	    107217 ns/op
BenchmarkVerifySignature-4   	    6747	    176235 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.655s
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
| GenerateNew      |   5.253 μs | 0.0347 μs | 0.0307 μs |
| DerivePublicKey  | 220.109 μs | 0.3533 μs | 0.3131 μs |
| Sign             | 677.688 μs | 1.2736 μs | 1.1913 μs |
| IsSignatureValid | 266.247 μs | 0.7802 μs | 0.7298 μs |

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
| Create                |   2.743 μs | 0.0092 μs | 0.0077 μs |
| CreateXOnlyPubKey     | 208.537 μs | 0.2102 μs | 0.1755 μs |
| ComputeIdAndSignAsync | 645.057 μs | 1.0792 μs | 0.9012 μs |
| Verify                | 269.059 μs | 1.1714 μs | 0.9782 μs |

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
test tests::bench_finalize            ... bench:      75,509.50 ns/iter (+/- 2,124.90)
test tests::bench_generate            ... bench:      24,113.68 ns/iter (+/- 340.64)
test tests::bench_keys_new            ... bench:      23,985.58 ns/iter (+/- 240.15)
test tests::bench_secret_key_generate ... bench:         116.34 ns/iter (+/- 1.07)
test tests::bench_verify              ... bench:      45,924.74 ns/iter (+/- 334.20)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 1.80s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
