import type { IExecuteFunctions } from 'n8n-workflow';
import { xainflowApiRequest } from './api';

const POLL_INTERVAL_MS = 5_000;
const MAX_POLL_TIME_MS = 20 * 60 * 1_000; // 20 minutes

export interface VideoStatus {
	generation_id: string;
	status: 'queued' | 'processing' | 'downloading' | 'completed' | 'failed';
	progress: number;
	video_url?: string;
	asset_id?: string;
	error?: string;
	credits_used?: number;
	model?: string;
}

export async function pollVideoUntilDone(
	this: IExecuteFunctions,
	generationId: string,
): Promise<VideoStatus> {
	const startTime = Date.now();

	while (Date.now() - startTime < MAX_POLL_TIME_MS) {
		const data = await xainflowApiRequest.call(this, 'POST', 'api-video-status', {
			generation_id: generationId,
		});

		const status = data as unknown as VideoStatus;

		if (status.status === 'completed') {
			return status;
		}

		if (status.status === 'failed') {
			throw new Error(`Video generation failed: ${status.error || 'Unknown error'}`);
		}

		this.logger.info(
			`Xainflow video ${generationId}: ${status.status} (${status.progress || 0}%)`,
		);

		await new Promise((resolve) => setTimeout(resolve, POLL_INTERVAL_MS));
	}

	throw new Error(`Video generation timed out after 20 minutes (ID: ${generationId})`);
}
