import type {
	IExecuteFunctions,
	INodeExecutionData,
	INodeType,
	INodeTypeDescription,
} from 'n8n-workflow';

import { executeImageOperation } from './actions/image';
import { executeVideoOperation } from './actions/video';
import { executeAiToolOperation } from './actions/aiTool';
import { executeAssetOperation } from './actions/asset';
import { executeWorkflowOperation } from './actions/workflow';
import { executeCreditOperation } from './actions/credit';
import { resourceFields } from './XainflowDescription';

export class Xainflow implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Xainflow',
		name: 'xainflow',
		icon: 'file:xainflow.svg',
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["resource"] + ": " + $parameter["operation"]}}',
		description: 'AI image/video generation, AI tools, and workflow automation',
		defaults: {
			name: 'Xainflow',
		},
		inputs: ['main'],
		outputs: ['main'],
		credentials: [
			{
				name: 'xainflowApi',
				required: true,
			},
		],
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Image', value: 'image' },
					{ name: 'Video', value: 'video' },
					{ name: 'AI Tool', value: 'aiTool' },
					{ name: 'Asset', value: 'asset' },
					{ name: 'Workflow', value: 'workflow' },
					{ name: 'Credit', value: 'credit' },
				],
				default: 'image',
			},
			...resourceFields,
		],
	};

	async execute(this: IExecuteFunctions): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const resource = this.getNodeParameter('resource', 0) as string;
		const operation = this.getNodeParameter('operation', 0) as string;
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			try {
				let result: INodeExecutionData[];

				switch (resource) {
					case 'image':
						result = await executeImageOperation.call(this, i, operation);
						break;
					case 'video':
						result = await executeVideoOperation.call(this, i, operation);
						break;
					case 'aiTool':
						result = await executeAiToolOperation.call(this, i, operation);
						break;
					case 'asset':
						result = await executeAssetOperation.call(this, i, operation);
						break;
					case 'workflow':
						result = await executeWorkflowOperation.call(this, i, operation);
						break;
					case 'credit':
						result = await executeCreditOperation.call(this, i, operation);
						break;
					default:
						throw new Error(`Unknown resource: ${resource}`);
				}

				returnData.push(...result);
			} catch (error) {
				if (this.continueOnFail()) {
					returnData.push({ json: { error: (error as Error).message } });
					continue;
				}
				throw error;
			}
		}

		return [returnData];
	}
}
