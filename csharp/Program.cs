using BenchmarkDotNet.Reports;
using BenchmarkDotNet.Running;

var nostrClient = BenchmarkRunner.Run<NostrClient>();
var nnostrClient = BenchmarkRunner.Run<NNostrClient>();

return Succeeded(nostrClient) && Succeeded(nnostrClient) ? 0 : 1;

static bool Succeeded(Summary summary) =>
    !summary.HasCriticalValidationErrors &&
    !summary.Reports.IsEmpty &&
    summary.Reports.All(report => report.Success && report.ResultStatistics is not null);
