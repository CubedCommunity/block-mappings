# Block mappings for CubedPack to CubedMod

WIP

any block names that include blockstates must list all blockstates available for that block type:
ex:
- **Correct**: `minecraft:lectern[facing=north,powered=true,has_book=false]`
- **Incomplete**: `minecraft:lectern[facing=north,powered=true]`

If the source block includes a waterlogged state and you want to match both true and false, you must add separate entries for it.

This is currently a limitation of the mapping program, only full matching works, no partial matching.
