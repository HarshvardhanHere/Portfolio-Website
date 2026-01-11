$files = Get-ChildItem -Recurse -Filter *.html
$totalCount = 0
$results = @()
foreach ($file in $files) {
    $content = [System.IO.File]::ReadAllText($file.FullName, [System.Text.Encoding]::UTF8)
    $matches = [regex]::Matches($content, "\uFFFD")
    if ($matches.Count -gt 0) {
        $results += "$($file.FullName): $($matches.Count)"
        $totalCount += $matches.Count
    }
}
$results += "`nTotal '' found: $totalCount"
$results | Out-File -FilePath "search_results.txt" -Encoding UTF8
Write-Host "Results saved to search_results.txt"
