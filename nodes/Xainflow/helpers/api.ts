import type { IDataObject, IExecuteFunctions, IHttpRequestMethods } from 'n8n-workflow';
import { NodeApiError } from 'n8n-workflow';

export interface XainflowResponse {
	success: boolean;
	data?: IDataObject;
	error?: string;
	error_code?: string;
}

export async function xainflowApiRequest(
	this: IExecuteFunctions,
	method: IHttpRequestMethods,
	endpoint: string,
	body: IDataObject = {},
): Promise<IDataObject> {
	const credentials = await this.getCredentials('xainflowApi');
	const baseUrl = credentials.baseUrl as string;

	const options = {
		method,
		url: `${baseUrl}/${endpoint}`,
		body,
		json: true,
		headers: {
			'X-API-Key': credentials.apiKey as string,
			'Content-Type': 'application/json',
		},
	};

	const response = (await this.helpers.httpRequest(options)) as XainflowResponse;

	if (!response.success) {
		throw new NodeApiError(
			this.getNode(),
			{},
			{
				message: response.error || 'Unknown Xainflow API error',
				description: `Error code: ${response.error_code || 'UNKNOWN'}`,
			},
		);
	}

	return response.data || {};
}

export async function xainflowApiRequestBinary(
	this: IExecuteFunctions,
	url: string,
): Promise<Buffer> {
	const response = await this.helpers.httpRequest({
		method: 'GET',
		url,
		encoding: 'arraybuffer',
		returnFullResponse: false,
	});

	return Buffer.from(response as ArrayBuffer);
}
