import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest, xainflowApiRequestBinary } from '../helpers/api';

export async function executeImageOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	if (operation === 'generate') {
		return generateImage.call(this, itemIndex);
	}
	throw new Error(`Unknown image operation: ${operation}`);
}

async function generateImage(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const prompt = this.getNodeParameter('prompt', itemIndex) as string;
	const model = this.getNodeParameter('model', itemIndex) as string;
	const ratio = this.getNodeParameter('ratio', itemIndex) as string;
	const numImages = this.getNodeParameter('numImages', itemIndex) as number;
	const additionalOptions = this.getNodeParameter('additionalOptions', itemIndex, {}) as {
		styleId?: string;
		imageUrls?: string;
		width?: number;
		height?: number;
	};

	const body: IDataObject = {
		prompt,
		model,
		ratio,
		num_images: numImages,
	};

	if (additionalOptions.styleId) body.style_id = additionalOptions.styleId;
	if (additionalOptions.imageUrls) {
		body.image_urls = additionalOptions.imageUrls.split(',').map((u) => u.trim());
	}
	if (additionalOptions.width) body.width = additionalOptions.width;
	if (additionalOptions.height) body.height = additionalOptions.height;

	const data = await xainflowApiRequest.call(this, 'POST', 'api-generate', body);

	const images = (data.images || []) as Array<{ url: string; asset_id: string }>;
	const results: INodeExecutionData[] = [];

	for (const image of images) {
		const binaryData = await xainflowApiRequestBinary.call(this, image.url);
		const binary = {
			data: await this.helpers.prepareBinaryData(binaryData, 'image.png', 'image/png'),
		};

		results.push({
			json: {
				asset_id: image.asset_id,
				url: image.url,
				model,
				credits_consumed: data.credits_consumed as number,
			},
			binary,
		});
	}

	return results;
}
