import type { IDataObject, IExecuteFunctions, INodeExecutionData } from 'n8n-workflow';
import { xainflowApiRequest } from '../helpers/api';

export async function executeWorkflowOperation(
	this: IExecuteFunctions,
	itemIndex: number,
	operation: string,
): Promise<INodeExecutionData[]> {
	switch (operation) {
		case 'execute': {
			const workflowId = this.getNodeParameter('workflowId', itemIndex) as string;
			const data = await xainflowApiRequest.call(this, 'POST', 'api-execute-workflow', {
				workflow_id: workflowId,
			});
			return [{ json: data }];
		}
		case 'getRun': {
			const runId = this.getNodeParameter('runId', itemIndex) as string;
			const data = await xainflowApiRequest.call(this, 'POST', 'api-get-workflow-run', {
				run_id: runId,
			});
			return [{ json: data }];
		}
		case 'list': {
			const projectId = this.getNodeParameter('projectId', itemIndex, '') as string;
			const limit = this.getNodeParameter('limit', itemIndex, 20) as number;
			const body: IDataObject = { limit };
			if (projectId) body.project_id = projectId;
			const data = await xainflowApiRequest.call(this, 'POST', 'api-list-workflows', body);
			const workflows = (data.workflows || data) as IDataObject[];
			return workflows.map((w) => ({ json: w }));
		}
		default:
			throw new Error(`Unknown workflow operation: ${operation}`);
	}
}
