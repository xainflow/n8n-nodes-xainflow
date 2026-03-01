import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest, xainflowApiRequestBinary } from '../helpers/api';

export async function executeAiToolOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	const imageUrl = this.getNodeParameter('imageUrl', itemIndex) as string;

	const endpointMap: Record<string, string> = {
		removeBackground: 'api-remove-background',
		upscale: 'api-upscale',
		vectorize: 'api-vectorize',
		expandImage: 'api-image-expand',
		multiAngle: 'api-multi-angle',
		imageTo3d: 'api-image-to-3d',
	};

	const endpoint = endpointMap[operation];
	if (!endpoint) throw new Error(`Unknown AI tool operation: ${operation}`);

	const body: IDataObject = { image_url: imageUrl };

	switch (operation) {
		case 'upscale':
			body.scale_factor = Number(this.getNodeParameter('scaleFactor', itemIndex));
			break;
		case 'expandImage':
			body.left = this.getNodeParameter('left', itemIndex);
			body.right = this.getNodeParameter('right', itemIndex);
			body.top = this.getNodeParameter('top', itemIndex);
			body.bottom = this.getNodeParameter('bottom', itemIndex);
			{
				const expandPrompt = this.getNodeParameter('expandPrompt', itemIndex, '') as string;
				if (expandPrompt) body.prompt = expandPrompt;
			}
			break;
		case 'multiAngle':
			body.horizontal_angle = this.getNodeParameter('horizontalAngle', itemIndex);
			body.vertical_angle = this.getNodeParameter('verticalAngle', itemIndex);
			body.zoom = this.getNodeParameter('zoom', itemIndex);
			break;
		case 'imageTo3d':
			body.resolution = Number(this.getNodeParameter('resolution3d', itemIndex));
			break;
	}

	const data = await xainflowApiRequest.call(this, 'POST', endpoint, body);

	const fileUrl = data.file_url as string;
	const mimeType =
		operation === 'vectorize'
			? 'image/svg+xml'
			: operation === 'imageTo3d'
				? 'model/gltf-binary'
				: 'image/png';
	const extension =
		operation === 'vectorize' ? 'svg' : operation === 'imageTo3d' ? 'glb' : 'png';

	const returnItem: INodeExecutionData = {
		json: {
			asset_id: data.asset_id as string,
			file_url: fileUrl,
			operation,
			credits_consumed: data.credits_consumed as number,
		},
	};

	if (fileUrl) {
		const buffer = await xainflowApiRequestBinary.call(this, fileUrl);
		returnItem.binary = {
			data: await this.helpers.prepareBinaryData(buffer, `result.${extension}`, mimeType),
		};
	}

	return [returnItem];
}
