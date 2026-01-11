# Fix corrupted emojis and update resume link across all HTML files
$files = Get-ChildItem -Path . -Filter "*.html"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # Fix navigation icons
    $content = $content -replace '<span class="nav-icon">\?\?</span> Home', '<span class="nav-icon">🏠</span> Home'
    $content = $content -replace '<span class="nav-icon">\?\?</span> About', '<span class="nav-icon">👤</span> About'
    $content = $content -replace '<span class="nav-icon">\?\?</span> Projects', '<span class="nav-icon">🎯</span> Projects'
    $content = $content -replace '<span class="nav-icon">\?\?</span> Research', '<span class="nav-icon">📚</span> Research'
    $content = $content -replace '<span class="nav-icon">\?\?</span> The Geopolitics Corner', '<span class="nav-icon">📝</span> The Geopolitics Corner'
    $content = $content -replace '<span class="nav-icon">\?\?</span> Experience', '<span class="nav-icon">💼</span> Experience'
    $content = $content -replace '<span class="nav-icon">\?\?\?</span> Gallery', '<span class="nav-icon">🖼️</span> Gallery'
    
    # Fix GitHub icon
    $content = $content -replace '<span class="nav-icon">\?\?</span>\r\n                        GitHub', '<span class="nav-icon">💻</span>`r`n                        GitHub'
    $content = $content -replace '<span class="nav-icon">\?\?</span> GitHub', '<span class="nav-icon">💻</span> GitHub'
    $content = $content -replace '<span class="nav-icon">\?\?</span>\r\n                         GitHub', '<span class="nav-icon">💻</span>`r`n                         GitHub'
    
    # Fix Resume arrow and update link
    $content = $content -replace 'Read Resume \?', 'Read Resume →'
    $content = $content -replace '1QW4J61MRDW9FHIt3BCK0KKpy1wr_En62', '170Hf2lJ8TpdGSBcmA2kh7edpikJfUnF3'
    
    # Save with UTF8 encoding
    $content | Set-Content $file.FullName -Encoding UTF8 -NoNewline
}

Write-Host "Fixed all HTML files successfully!"
