import os
import glob

# Search for all HTML files in the project root
html_files = glob.glob("*.html")

target_content = """            <div class="d-flex flex-column gap-2 mt-5 w-75 text-center">
                <a href="login.html" class="btn-custom btn-custom-outline w-100 py-2">Login</a>
            </div>"""

replacement_content = """            <div class="d-flex flex-column gap-2 mt-5 w-75 text-center d-sm-none">
                <a href="login.html" class="btn-custom btn-custom-outline w-100 py-2">Login</a>
            </div>"""

for filepath in html_files:
    with open(filepath, "r", encoding="utf-8") as f:
        content = f.read()
    
    if target_content in content:
        new_content = content.replace(target_content, replacement_content)
        with open(filepath, "w", encoding="utf-8") as f:
            f.write(new_content)
        print(f"Updated {filepath}")
    else:
        print(f"Target pattern not found in {filepath}")
