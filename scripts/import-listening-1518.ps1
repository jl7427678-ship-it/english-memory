param([Parameter(Mandatory=$true)][string]$SourceCsv)
$ErrorActionPreference='Stop'
$sourcePath=(Resolve-Path -LiteralPath $SourceCsv).Path
$rows=@(Import-Csv -LiteralPath $sourcePath -Encoding utf8)
if($rows.Count -ne 1518){throw 'Expected 1518 rows'}
$seen=@{}; $ids=@{}; $words=@()
foreach($row in $rows){
  $key=$row.word.Trim().ToLowerInvariant()
  if(-not $key -or -not $row.meaning -or $seen.ContainsKey($key) -or $ids.ContainsKey($row.id)){throw 'Blank or duplicate source row'}
  $seen[$key]=$true;$ids[$row.id]=$true
  $words+= [ordered]@{word=$row.word;meaning=$row.meaning;tags=@('用户提供',('原表分组：'+$row.group));sourceRow=[ordered]@{id=$row.id;category=$row.category;group=$row.group;parts=$row.parts;passage_count=$row.passage_count}}
}
$data=[ordered]@{id='ielts_listening_1518';title='听力常规词汇 1518';version='2026.12.06.1';speechLang='en-GB';sourceFile=[IO.Path]::GetFileName($sourcePath);sourceSha256=(Get-FileHash -LiteralPath $sourcePath -Algorithm SHA256).Hash.ToLowerInvariant();source='用户提供的 CSV；未独立核验原始出处与频次';selectionMethod='完整保留原表 1518 条词与短语，不合并词形，不额外生成释义或例句。parts 和 passage_count 仅保留原表字段，不解释为官方考试频率。';count=$words.Count;words=$words}
$outputPath=Join-Path $PSScriptRoot '../data/ielts-listening-1518.json'
[IO.File]::WriteAllText([IO.Path]::GetFullPath($outputPath),($data|ConvertTo-Json -Depth 9),[Text.UTF8Encoding]::new($false))
Write-Output "Imported $($words.Count) entries; source left unchanged."
