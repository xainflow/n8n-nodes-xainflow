import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest } from '../helpers/api';

export async function executeAssetOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	switch (operation) {
		case 'list':
			return listAssets.call(this, itemIndex);
		case 'upload':
			return uploadAsset.call(this, itemIndex);
		case 'move':
			return moveAssets.call(this, itemIndex);
		case 'delete':
			return deleteAssets.call(this, itemIndex);
		default:
			throw new Error(`Unknown asset operation: ${operation}`);
	}
}

async function listAssets(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const projectId = this.getNodeParameter('projectId', itemIndex, '') as string;
	const limit = this.getNodeParameter('limit', itemIndex, 20) as number;
	const filters = this.getNodeParameter('filters', itemIndex, {}) as {
		folderId?: string;
		search?: string;
		assetType?: string;
		offset?: number;
	};

	const body: IDataObject = { limit };
	if (projectId) body.project_id = projectId;
	if (filters.folderId) body.folder_id = filters.folderId;
	if (filters.search) body.search = filters.search;
	if (filters.assetType) body.asset_type = filters.assetType;
	if (filters.offset) body.offset = filters.offset;

	const data = await xainflowApiRequest.call(this, 'POST', 'api-list-assets', body);
	const assets = (data.assets || data) as Array<IDataObject>;

	return assets.map((asset) => ({ json: asset }));
}

async function uploadAsset(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const binaryPropertyName = this.getNodeParameter('binaryPropertyName', itemIndex) as string;
	const projectId = this.getNodeParameter('projectId', itemIndex, '') as string;
	const folderId = this.getNodeParameter('folderId', itemIndex, '') as string;

	const binaryData = this.helpers.assertBinaryData(itemIndex, binaryPropertyName);
	const buffer = await this.helpers.getBinaryDataBuffer(itemIndex, binaryPropertyName);
	const base64 = buffer.toString('base64');

	const body: IDataObject = {
		file: `data:${binaryData.mimeType};base64,${base64}`,
	};
	if (projectId) body.project_id = projectId;
	if (folderId) body.folder_id = folderId;

	const data = await xainflowApiRequest.call(this, 'POST', 'api-upload', body);

	return [{ json: data }];
}

async function moveAssets(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const assetIds = (this.getNodeParameter('assetIds', itemIndex) as string)
		.split(',')
		.map((id) => id.trim());
	const targetFolderId = this.getNodeParameter('targetFolderId', itemIndex) as string;

	const data = await xainflowApiRequest.call(this, 'POST', 'api-manage-assets', {
		action: 'move',
		asset_ids: assetIds,
		folder_id: targetFolderId,
	});

	return [{ json: data }];
}

async function deleteAssets(
	this: IExecuteFunctions,
	itemIndex: number,
): Promise<INodeExecutionData[]> {
	const assetIds = (this.getNodeParameter('assetIds', itemIndex) as string)
		.split(',')
		.map((id) => id.trim());

	const data = await xainflowApiRequest.call(this, 'POST', 'api-manage-assets', {
		action: 'delete',
		asset_ids: assetIds,
	});

	return [{ json: data }];
}
