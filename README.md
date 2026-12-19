# Block mappings for Cubed Resource Pack (mc 1.14.4) to CubedMod (mc 1.21.1)

For use with the [Cubed Block Mapper program](https://github.com/CubedCommunity/blockmapper-js).

Download the latest version of the `mappings.json` from the assets list on the [releases page](https://github.com/CubedCommunity/block-mappings/releases/latest)

## Development

WIP

any block names that include blockstates must list all blockstates available for that block type:
ex:
- **Correct**: `minecraft:lectern[facing=north,powered=true,has_book=false]`
- **Incomplete**: `minecraft:lectern[facing=north,powered=true]`

If the source block includes a waterlogged state and you want to match both true and false, you must add separate entries for it.

This is currently a limitation of the mapping program, only full matching works, no partial matching.

## Editing
Block mappings are separated by biome and namespace in the `blocks` directory.

Github actions is set up to combine the files and create a release when the following happens:
- when a commit with a tag like `v0.0.0` is pushed to the repo.
- when you manually run the [`Build Release`](https://github.com/CubedCommunity/block-mappings/actions/workflows/build.yml) from the actions page on github.

Check the [releases page](https://github.com/CubedCommunity/block-mappings/releases) for the latest tag to avoid conflicts/overlap.

Once the action completes, you can find the resulting `mappings.json` in the assets on the releases page for the tag you provided/created.
