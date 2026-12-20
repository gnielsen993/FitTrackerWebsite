# Stack website images

The release list is [provenance.json](provenance.json). Record the source, permissions, dimensions and SHA-256 of each new image before adding it. A hash identifies the reviewed bytes. It cannot prove permission.

## Product artwork

The icon master matches FitnessTracker at 02366ed, FitnessTracker/Assets.xcassets/AppIcon.appiconset/icon-1024.png. The touch icon is a resized export. The browser and header marks use the three plate layers from FitnessTracker/AppIcon.icon/Assets at 7a73f63. The transparent export uses viewBox 96 112 832 832. The ICO contains 16, 32, 48 and 64 pixel sizes.

Each of the nine native captures matches the app commit and file in the release list byte for byte. The Home and theme previews come from the app's paywall scenes. The strength chart comes from lift.png. Lock Screen is the owner-supplied Live Activity capture. Use these only to show Stack. See [Apple marketing guidelines](https://developer.apple.com/app-store/marketing/guidelines/). App Store links use plain text.

This review assumes the publisher controls the Stack artwork and the content embedded in its app. Check any new screen for personal information, third-party artwork and marks before publishing.

## Original site artwork

On 2026-12-19 we rendered loaded-bar.jpg and plate-detail.jpg locally from cylinder geometry, simulated lighting and seeded grain. No source photographs, people, brand marks, external models or texture files were used. The earlier stack-disc.jpg uses a radial height profile, raised type, grain and directional lighting.

These renders replace the former Unsplash photos by Victor Freitas and Redd Francisco. [Unsplash terms, section 5](https://unsplash.com/terms) exclude separate rights in identifiable people, brands and artwork. No separate releases were on file. When deploying, remove deadlift.jpg, overhead.jpg and app-store-badge.svg from the host and purge cached copies. Preparing a fresh directory does not delete old server files.
