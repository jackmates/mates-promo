# Moving pixels in and out of Figma

Read this before any image work in a Figma file. Everything here was learned the hard way on the fourfive build, where the wrong route burned a full night of agent time and produced silently corrupt files.

## The one rule

**Keep bytes inside Figma.** If an image starts in Figma and ends in Figma, never let it touch the container. `exportAsync` and `createImage` in the *same* `use_figma` call is the whole trick:

```js
const bytes = await slide.exportAsync({ format: 'PNG', constraint: { type: 'SCALE', value: 0.75 } })
const img = figma.createImage(bytes)
rect.fills = [{ type: 'IMAGE', imageHash: img.hash, scaleMode: 'FILL' }]
```

This is instant, lossless, and has no size ceiling worth worrying about. Twenty three 1920x1102 slides flattened this way took four calls.

## Why you cannot just download them

The sandbox has no egress to Figma. Every host is refused at the proxy:

```
curl https://www.figma.com/api/mcp/asset/...   -> curl: (56) CONNECT tunnel failed, response 403
curl https://mcp.figma.com/mcp/upload/...      -> curl: (56) CONNECT tunnel failed, response 403
```

That kills all three of the obvious routes:

- `download_assets` returns a `www.figma.com` asset URL. Unreachable.
- `get_screenshot` returns a short lived URL plus curl instructions. Unreachable.
- `upload_assets` returns a `mcp.figma.com` submit URL to POST to. Unreachable.

A 403 on CONNECT is an org egress policy denial. Report the blocked host, do not try to route around it.

## Why base64 through context does not scale

The remaining pipe is text: return `figma.base64Encode(bytes)` from `use_figma` and write it to disk. It has two hard limits and one trap.

- **Tool results truncate at about 20 KB.** A 720x414 PNG of a text heavy slide is 35 to 55 KB of base64, a photographic one 270 KB. The string comes back cut every time, deterministically. Retrying does not help.
- **The model has to retype every character** to get it from a tool result into a file. Transcription is reliable to roughly 1,000 characters per write and degrades badly above about 3,800. Chunks come back short by a fixed offset, or worse, plausibly wrong.
- **The trap:** `PIL.Image.open()` reads only the PNG header. A corrupt file passes it happily and reports the right dimensions. Always force the decode with `im.load()`. On the fourfive run a frame with the exact correct byte count still had a broken pixel stream and was reported as a success.

Verdict: base64 through context is fine for a handful of images of a few hundred KB total, with a per chunk checksum. It is not a route for a whole deck. Budget one subagent per two or three images and verify every file with `im.load()`.

## Getting local files into Figma when upload is blocked

Chunked base64 into the `code` parameter, which caps at 50,000 characters. Accumulate the chunks into a scratch TEXT node in the file, then decode in a final call:

```js
// final call
const scratch = await figma.getNodeByIdAsync(SCRATCH_ID)
const img = figma.createImage(figma.base64Decode(scratch.characters))
rect.fills = [{ type: 'IMAGE', imageHash: img.hash, scaleMode: 'FIT' }]
scratch.remove()
```

Delegate the chunk pushing to subagents so the base64 never enters the driving context. This is how the four competitor reference images reached the fourfive file. Keep source images under about 400 KB each: downscale and re-encode before you start.

## Things that look like a way out and are not

- `figma.io.write(path, bytes)` surfaces the file as an inline image in the tool response. It does **not** write to the container filesystem. Nothing lands on disk.
- `figma.createGif(hash)` is FigJam only. It throws in a design file.
- `export_video` renders server side and hands back a presigned URL on a blocked host.
- `device_bash` runs on the user's machine but has no network access either.

If the user has a folder connected through the desktop bridge, there **is** a clean path: they export the frames from Figma to that folder, `device_stage_files` brings them into the container at no context cost, and `device_commit_files` sends results back. Worth offering when a real file is genuinely needed. It costs the user about two minutes.

## Animated preview without a GIF

A GIF cannot be built in the sandbox and posted into Figma. Build the same behaviour natively instead. It is sharper than a GIF, adds no download weight, and takes four calls.

1. Flatten each slide to a `COMPONENT` sized to the display box, image fill, named `frame=01` to `frame=NN`. Park them off canvas, for example at x -9000.
2. `figma.combineAsVariants(components, page)` into one set.
3. On every variant, wire the auto advance:

```js
await variant.setReactionsAsync([{
  trigger: { type: 'AFTER_TIMEOUT', timeout: 0.2 },
  actions: [{ type: 'NODE', destinationId: nextVariantId, navigation: 'CHANGE_TO', transition: null, preserveScrollPosition: false }]
}])
```

4. Close the loop: the last variant points back at the first.
5. `firstVariant.createInstance()`, append it to the target slide, position and size it.

It animates in presentation mode. On the canvas and in a PDF export it shows the first frame, which should therefore be the cover. Tell the user this, they will ask.

## Plugin API notes that bite

- Cross page reads work. `setCurrentPageAsync(pageA)` then `getNodeByIdAsync(nodeOnPageB)` then `exportAsync` is fine. You do not need to be on the page you are exporting from.
- Switch pages at most once per `use_figma` call. Fan multi page work out as parallel calls.
- Never use `loadAllPagesAsync`, `setPluginData` or `createImageAsync`. They are not supported here.
- `code` caps at 50,000 characters.
- Failed scripts are atomic. Nothing partial lands, so read the error, fix it, then retry once.
- Load the `figma:figma-use` skill before every `use_figma` call. It is mandatory and it is not optional folklore.
- `get_metadata` with no `nodeId` claims to list the document's pages and returns only the first one. To see every page, run `return figma.root.children.map(p => ({ id: p.id, name: p.name }))` through `use_figma`.
