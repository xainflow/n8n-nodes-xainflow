import type { IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest } from '../helpers/api';

export async function executeCreditOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	if (operation === 'getBalance') {
		const data = await xainflowApiRequest.call(this, 'POST', 'api-get-credits', {});
		return [{ json: data }];
	}
	throw new Error(`Unknown credit operation: ${operation}`);
}
