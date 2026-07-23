$files = Get-ChildItem -Path "c:\Users\Prajwal Bangera\Desktop\art-portfolio\art\*.html"

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw -Encoding UTF8
    
    # Simple string replacements
    $content = $content.Replace(">Fridge Magnets<", ">Prints<")
    $content = $content.Replace(">Contact Me<", ">Contact<")
    
    # Logo text replacement
    $oldSpan = "<span class=`"logo-text`" style=`"font-family: 'Google Sans', 'Product Sans', 'DM Sans', sans-serif; letter-spacing: 2px; font-weight: bold; text-transform: uppercase; font-size: 2.2rem;`">ARTBYYUKTI</span>"
    $newSpan = "<span class=`"logo-text`" style=`"font-family: 'Dancing Script', 'Brush Script MT', cursive; font-weight: bold; font-size: 2.6rem;`">artbyyuktii</span>"
    $content = $content.Replace($oldSpan, $newSpan)
    
    # Splash screen text replacement
    $content = $content.Replace(">ARTBYYUKTI</h1>", ">ARTBYYUKTII</h1>")
    
    # Banner text replacement (matches the other ARTBYYUKTI usage in index.html)
    $oldBanner = "ARTBYYUKTI</h1>"
    $newBanner = "ARTBYYUKTII</h1>"
    $content = $content.Replace($oldBanner, $newBanner)
    
    Set-Content -Path $file.FullName -Value $content -Encoding UTF8
}
Write-Output "Done replacing text!"
