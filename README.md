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

The `-P` flag grants the benchmark process file read and environment variable
access using `typescript/deno.json`. These permissions let nostr-verify load its
WASM file and let NDK access environment variables. Run this command only if you
trust the benchmarks and their dependencies.

<!--- @@inject: typescript/benchmark-results.txt --->

```
CPU | AMD EPYC 7763 64-Core Processor
Runtime | Deno 2.9.8 (x86_64-unknown-linux-gnu)

file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/applesauce-signers.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new PrivateKeySigner   |          2.6 µs |       387,500 | (  2.3 µs …   3.0 µs) |   2.7 µs |   3.0 µs |   3.0 µs |
| getPublicKey           |        146.5 µs |         6,824 | (125.2 µs … 925.5 µs) | 141.9 µs | 343.0 µs | 370.4 µs |
| signEvent              |          1.4 ms |         734.5 | (  1.2 ms …   2.5 ms) |   1.4 ms |   2.1 ms |   2.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/innis-nostr-core.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey      |          2.6 µs |       380,900 | (  2.2 µs …   4.3 µs) |   2.7 µs |   4.3 µs |   4.3 µs |
| createLocalSigner      |        220.7 µs |         4,530 | (198.4 µs … 542.5 µs) | 217.2 µs | 415.3 µs | 478.1 µs |
| signEvent              |          1.3 ms |         758.2 | (  1.2 ms …   2.6 ms) |   1.3 ms |   2.3 ms |   2.4 ms |
| verifyEventSignature   |        747.9 µs |         1,337 | (698.1 µs …   1.4 ms) | 743.3 µs |   1.1 ms |   1.2 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/javascript-api.bench.ts

| benchmark    | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| new URL      |        129.5 ns |     7,724,000 | (124.3 ns … 458.6 ns) | 128.7 ns | 280.5 ns | 323.0 ns |
| JSON.parse   |         83.5 ns |    11,970,000 | ( 80.8 ns … 151.4 ns) |  82.9 ns | 101.4 ns | 146.7 ns |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/ndk.bench.ts

| benchmark                      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------------------ | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NDKPrivateKeySigner.generate   |        149.8 µs |         6,675 | (126.3 µs … 757.2 µs) | 144.6 µs | 356.1 µs | 388.8 µs |
| new NDKPrivateKeySigner        |        134.3 µs |         7,444 | (124.4 µs … 382.2 µs) | 129.1 µs | 282.0 µs | 305.1 µs |
| sign                           |          1.5 ms |         678.2 | (  1.3 ms …   3.0 ms) |   1.5 ms |   2.6 ms |   2.6 ms |
| verifySignature                |          1.1 ms |         902.7 | (842.8 µs …   2.0 ms) |   1.2 ms |   1.8 ms |   2.0 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-core.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey      |          2.4 µs |       411,600 | (  1.9 µs …   3.5 µs) |   2.5 µs |   3.5 µs |   3.5 µs |
| getPublicKey           |        141.5 µs |         7,069 | (125.4 µs … 567.5 µs) | 139.4 µs | 331.8 µs | 356.3 µs |
| finalizeEvent          |          1.3 ms |         753.9 | (  1.2 ms …   2.3 ms) |   1.4 ms |   1.8 ms |   2.2 ms |
| verifyEventSignature   |        851.4 µs |         1,175 | (812.2 µs …   1.6 ms) | 842.7 µs |   1.1 ms |   1.3 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-tools.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| generateSecretKey   |          2.6 µs |       388,100 | (  2.4 µs …   2.9 µs) |   2.6 µs |   2.9 µs |   2.9 µs |
| getPublicKey        |        149.9 µs |         6,672 | (123.9 µs … 848.9 µs) | 144.9 µs | 345.3 µs | 371.4 µs |
| getEventHash        |          6.6 µs |       151,700 | (  4.5 µs … 136.6 µs) |   5.8 µs |  25.2 µs |  31.7 µs |
| finalizeEvent       |          1.3 ms |         741.8 | (  1.2 ms …   2.4 ms) |   1.4 ms |   1.9 ms |   2.2 ms |
| verifyEvent         |        862.3 µs |         1,160 | (780.3 µs …   1.6 ms) | 864.1 µs |   1.5 ms |   1.5 ms |
| serializeEvent      |          1.5 µs |       677,000 | (  1.1 µs … 116.1 µs) |   1.4 µs |   4.7 µs |   6.7 µs |
| JSON.stringify      |          2.6 µs |       384,900 | (  1.8 µs …  19.0 µs) |   2.7 µs |   4.8 µs |   8.3 µs |
| JSON.parse          |          2.9 µs |       339,400 | (  2.1 µs …  21.7 µs) |   3.1 µs |   7.6 µs |   9.2 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostr-wasm.bench.ts

| benchmark           | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| initNostrWasm       |          3.6 ms |         274.5 | (  3.3 ms …  12.3 ms) |   3.6 ms |   6.1 ms |  12.3 ms |
| generateSecretKey   |          4.5 µs |       224,400 | (  3.5 µs …  26.6 µs) |   4.4 µs |   8.9 µs |  26.6 µs |
| getPublicKey        |        256.8 µs |         3,895 | (241.9 µs … 622.0 µs) | 270.1 µs | 297.7 µs | 622.0 µs |
| finalizeEvent       |        527.5 µs |         1,896 | (494.7 µs … 799.1 µs) | 536.9 µs | 698.5 µs | 799.1 µs |
| verifyEvent         |        438.1 µs |         2,282 | (381.8 µs … 984.9 µs) | 437.1 µs | 762.3 µs | 984.9 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/nostrify.bench.ts

| benchmark      | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| -------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| NSecSigner     |          1.1 µs |       870,200 | (214.5 ns …   1.9 µs) |   1.7 µs |   1.9 µs |   1.9 µs |
| getPublicKey   |        145.0 µs |         6,898 | (121.7 µs … 990.4 µs) | 141.4 µs | 346.0 µs | 387.9 µs |
| signEvent      |          1.4 ms |         733.9 | (  1.2 ms …   2.6 ms) |   1.4 ms |   2.2 ms |   2.5 ms |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rust-nostr.bench.ts

| benchmark              | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| ---------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| loadWasmSync           |         59.0 ns |    16,950,000 | ( 49.0 ns …  35.9 µs) |  60.0 ns |  61.0 ns |  80.0 ns |
| loadWasmAsync          |        111.2 ns |     8,991,000 | (101.3 ns … 571.4 ns) | 106.3 ns | 256.2 ns | 259.1 ns |
| generate               |        142.7 µs |         7,007 | (136.0 µs … 854.0 µs) | 140.5 µs | 257.8 µs | 268.1 µs |
| SecretKey.generate     |        139.6 µs |         7,162 | (135.6 µs … 267.3 µs) | 137.9 µs | 181.9 µs | 185.3 µs |
| new Keys               |        139.0 µs |         7,194 | (135.1 µs … 303.7 µs) | 137.8 µs | 163.1 µs | 179.9 µs |
| signWithKeys           |        318.8 µs |         3,137 | (282.8 µs …   1.2 ms) | 330.5 µs | 582.1 µs | 605.2 µs |
| verify                 |        310.9 µs |         3,216 | (286.7 µs … 592.4 µs) | 312.0 µs | 457.6 µs | 532.4 µs |
| verify with fromJson   |        344.9 µs |         2,900 | (309.7 µs … 638.5 µs) | 344.5 µs | 632.9 µs | 632.9 µs |


file:///home/runner/work/nostr-library-benchmarks/nostr-library-benchmarks/typescript/rx-nostr-crypto.bench.ts

| benchmark                   | time/iter (avg) |        iter/s |      (min … max)      |      p75 |      p99 |     p995 |
| --------------------------- | --------------- | ------------- | --------------------- | -------- | -------- | -------- |
| getPublicKey                |        158.5 µs |         6,307 | (135.6 µs … 720.0 µs) | 158.8 µs | 311.7 µs | 359.0 µs |
| getEventHash                |          6.9 µs |       145,400 | (  4.8 µs … 126.5 µs) |   7.0 µs |  22.2 µs |  30.3 µs |
| getSignature                |          1.3 ms |         762.6 | (  1.2 ms …   2.5 ms) |   1.4 ms |   1.7 ms |   2.0 ms |
| seckeySigner                |        150.1 µs |         6,664 | (134.0 µs … 388.2 µs) | 146.2 µs | 286.9 µs | 295.9 µs |
| seckeySigner.getPublicKey   |        561.0 ns |     1,783,000 | (340.0 ns …  18.6 µs) | 571.0 ns |   1.8 µs |   2.2 µs |
| seckeySigner.signEvent      |          1.3 ms |         777.6 | (  1.2 ms …   2.2 ms) |   1.3 ms |   2.0 ms |   2.2 ms |
| verify                      |        980.6 µs |         1,020 | (854.0 µs …   1.9 ms) | 992.3 µs |   1.7 ms |   1.7 ms |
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
BenchmarkGenerate-4          	   25830	     45897 ns/op
BenchmarkPublic-4            	   34722	     34485 ns/op
BenchmarkSign-4              	   10000	    108061 ns/op
BenchmarkVerifySignature-4   	    6628	    178314 ns/op
PASS
ok  	github.com/SnowCait/nostr-library-benchmarks	4.654s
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
| GenerateNew      |   5.119 μs | 0.0822 μs | 0.0769 μs |
| DerivePublicKey  | 227.004 μs | 0.1859 μs | 0.1552 μs |
| Sign             | 658.726 μs | 2.0006 μs | 1.8714 μs |
| IsSignatureValid | 263.223 μs | 0.5749 μs | 0.5096 μs |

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
| Create                |   2.671 μs | 0.0220 μs | 0.0195 μs |
| CreateXOnlyPubKey     | 200.506 μs | 0.2105 μs | 0.1758 μs |
| ComputeIdAndSignAsync | 625.264 μs | 1.2689 μs | 1.0596 μs |
| Verify                | 262.611 μs | 0.2146 μs | 0.1675 μs |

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
test tests::bench_finalize            ... bench:      75,053.61 ns/iter (+/- 1,814.59)
test tests::bench_generate            ... bench:      24,104.77 ns/iter (+/- 428.42)
test tests::bench_keys_new            ... bench:      23,981.81 ns/iter (+/- 218.68)
test tests::bench_secret_key_generate ... bench:         116.55 ns/iter (+/- 10.49)
test tests::bench_verify              ... bench:      45,754.31 ns/iter (+/- 376.28)

test result: ok. 0 passed; 0 failed; 0 ignored; 5 measured; 0 filtered out; finished in 3.83s
```

<!--- @@inject-end: rust/benchmark-results.txt --->

## Other benchmarks

See [wiki](https://github.com/SnowCait/nostr-library-benchmarks/wiki)

## Contribution

Welcome pull requests to add libraries or functions.
