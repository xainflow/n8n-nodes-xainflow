import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest, xainflowApiRequestBinary } from '../helpers/api';
import { pollVideoUntilDone } from '../helpers/polling';

export async function executeVideoOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	switch (operation) {
		case 'generate':
			return generateVideo.call(this, itemIndex);
		case 'checkStatus':
			return checkVideoStatus.call(this, itemIndex);
		default:
			throw new Error(`Unknown video operation: ${operation}`);
	}
}

async function generateVideo(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const prompt = this.getNodeParameter('prompt', itemIndex) as string;
	const model = this.getNodeParameter('model', itemIndex) as string;
	const duration = this.getNodeParameter('duration', itemIndex) as number;
	const ratio = this.getNodeParameter('ratio', itemIndex) as string;
	const additionalOptions = this.getNodeParameter('additionalOptions', itemIndex, {}) as {
		resolution?: string;
		startImageUrl?: string;
		endImageUrl?: string;
		mode?: string;
	};

	const body: IDataObject = { prompt, model, duration, ratio };
	if (additionalOptions.resolution) body.resolution = additionalOptions.resolution;
	if (additionalOptions.startImageUrl) body.start_image_url = additionalOptions.startImageUrl;
	if (additionalOptions.endImageUrl) body.end_image_url = additionalOptions.endImageUrl;
	if (additionalOptions.mode) body.mode = additionalOptions.mode;

	// Submit generation
	const submitData = await xainflowApiRequest.call(this, 'POST', 'api-generate-video', body);
	const generationId = submitData.generation_id as string;

	this.logger.info(`Xainflow video submitted: ${generationId}. Polling for completion...`);

	// Poll until done
	const result = await pollVideoUntilDone.call(this, generationId);

	// Build return item
	const returnItem: INodeExecutionData = {
		json: {
			generation_id: result.generation_id,
			status: result.status,
			video_url: result.video_url,
			asset_id: result.asset_id,
			credits_used: result.credits_used,
			model: result.model,
		},
	};

	if (result.video_url) {
		const videoBuffer = await xainflowApiRequestBinary.call(this, result.video_url);
		returnItem.binary = {
			data: await this.helpers.prepareBinaryData(videoBuffer, 'video.mp4', 'video/mp4'),
		};
	}

	return [returnItem];
}

async function checkVideoStatus(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const generationId = this.getNodeParameter('generationId', itemIndex) as string;

	const data = await xainflowApiRequest.call(this, 'POST', 'api-video-status', {
		generation_id: generationId,
	});

	return [{ json: data }];
}
