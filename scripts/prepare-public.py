"""Copy Stack's publishable files to a new directory outside the source tree."""
import argparse
import hashlib
import json
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PUBLIC_FILES = {
    "index.html", "about.html", "accessibility.html", "pro.html", "designkit.html",
    "updates.html", "support.html", "press.html", "privacy.html", "terms.html",
    "404.html", "robots.txt", "sitemap.xml", "llms.txt"
}


def reviewed_images(tracked):
    manifest = json.loads((ROOT / "assets/images/provenance.json").read_text())
    images = set()
    for entry in manifest:
        name = entry["path"]
        path = Path(name)
        if name != "favicon.ico" and (
            path.parent not in {Path("assets/images"), Path("assets/images/screenshots")}
            or path.suffix not in {".png", ".jpg", ".svg"}
        ):
            raise ValueError(f"Invalid image path: {name}")
        if name not in tracked or name in images or not entry["origin"].strip():
            raise ValueError(f"Check image source: {name}")
        if hashlib.sha256((ROOT / path).read_bytes()).hexdigest() != entry["sha256"]:
            raise ValueError(f"Image changed since review: {name}")
        images.add(name)
    return images


def prepare(target):
    if target == ROOT or ROOT in target.parents:
        raise ValueError("Choose a new directory outside the source checkout.")
    files = subprocess.check_output(["git", "ls-files", "-z"], cwd=ROOT).decode().split("\0")
    scripts = {name for name in files if Path(name).parent == Path("assets")
               and Path(name).suffix in {".js", ".css"}}
    public = PUBLIC_FILES | scripts | reviewed_images(set(files))
    target.mkdir(parents=True, exist_ok=False)
    for name in sorted(public):
        destination = target / name
        destination.parent.mkdir(parents=True, exist_ok=True)
        shutil.copyfile(ROOT / name, destination)
    shutil.copyfile(ROOT / "deploy/stack.htaccess", target / ".htaccess")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("directory", type=Path)
    prepare(parser.parse_args().directory.resolve())
