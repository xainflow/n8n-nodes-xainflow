# n8n-nodes-xainflow

[n8n](https://n8n.io/) community node for [Xainflow](https://xainflow.com) — AI image/video generation, AI tools, and workflow automation.

## Features

| Resource | Operations |
|----------|-----------|
| **Image** | Generate (9 models: FLUX, Recraft, GPT Image, Grok, Seedream, NanoBanana) |
| **Video** | Generate (8 models: Kling, Sora, Veo, Seedance) with auto-polling, Check Status |
| **AI Tool** | Remove Background, Upscale (2x-4x), Vectorize (SVG), Expand Image, Multi-Angle, Image to 3D |
| **Asset** | List, Upload, Move, Delete |
| **Workflow** | Execute, Get Run, List |
| **Credit** | Get Balance |

## Installation

### Community Node (Recommended)

1. Go to **Settings > Community Nodes** in your n8n instance
2. Search for `n8n-nodes-xainflow`
3. Click **Install**

### Manual Installation

```bash
npm install n8n-nodes-xainflow
```

## Credentials

1. Sign up at [xainflow.com](https://xainflow.com)
2. Go to **Settings > API Keys**
3. Create a new API key (starts with `xf_live_`)
4. In n8n, add a new **Xainflow API** credential and paste your key

## Usage Examples

### Generate an Image

1. Add a **Xainflow** node
2. Set Resource: **Image**, Operation: **Generate**
3. Enter a prompt, select a model, choose aspect ratio
4. Execute — the node outputs the image as binary data + metadata (asset_id, credits_consumed)

### Generate a Video

1. Set Resource: **Video**, Operation: **Generate**
2. Enter a prompt, select model, set duration (3-15s)
3. Execute — the node submits the generation and automatically polls until completion (~1-5 min)
4. Returns video as binary data

### Chain Operations

```
[Trigger] → [Xainflow: Generate Image] → [Xainflow: Upscale 4x] → [Write Binary File]
```

Generated images flow as binary data through the pipeline.

## Credit Costs

| Model | Cost per Unit |
|-------|--------------|
| Z-Image | 5-6 cr/megapixel |
| Grok Imagine | 22 cr/image |
| Seedream 5.0 Lite | 35 cr/image |
| NanoBanana 2 | 70 cr/image |
| Recraft v3 | 80 cr/image |
| NanoBanana Pro | 150 cr/image |
| GPT Image 1.5 | 200 cr/image |
| Video (varies) | 12-500 cr/second |

## License

[MIT](LICENSE)
