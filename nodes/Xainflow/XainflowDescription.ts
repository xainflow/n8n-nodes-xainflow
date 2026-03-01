import type { INodeProperties } from 'n8n-workflow';

// ============================================================================
// Operations per resource
// ============================================================================

const imageOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['image'] } },
	options: [
		{ name: 'Generate', value: 'generate', action: 'Generate an image' },
	],
	default: 'generate',
};

const videoOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['video'] } },
	options: [
		{ name: 'Generate', value: 'generate', action: 'Generate a video' },
		{ name: 'Check Status', value: 'checkStatus', action: 'Check video generation status' },
	],
	default: 'generate',
};

const aiToolOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['aiTool'] } },
	options: [
		{ name: 'Remove Background', value: 'removeBackground', action: 'Remove image background' },
		{ name: 'Upscale', value: 'upscale', action: 'Upscale an image' },
		{ name: 'Vectorize', value: 'vectorize', action: 'Vectorize an image to SVG' },
		{ name: 'Expand Image', value: 'expandImage', action: 'Expand image canvas' },
		{ name: 'Multi-Angle', value: 'multiAngle', action: 'Generate multi-angle view' },
		{ name: 'Image to 3D', value: 'imageTo3d', action: 'Convert image to 3D model' },
	],
	default: 'removeBackground',
};

const assetOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['asset'] } },
	options: [
		{ name: 'List', value: 'list', action: 'List assets' },
		{ name: 'Upload', value: 'upload', action: 'Upload an asset' },
		{ name: 'Move', value: 'move', action: 'Move assets to folder' },
		{ name: 'Delete', value: 'delete', action: 'Delete assets' },
	],
	default: 'list',
};

const workflowOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['workflow'] } },
	options: [
		{ name: 'Execute', value: 'execute', action: 'Execute a workflow' },
		{ name: 'Get Run', value: 'getRun', action: 'Get workflow run details' },
		{ name: 'List', value: 'list', action: 'List workflows' },
	],
	default: 'execute',
};

const creditOperations: INodeProperties = {
	displayName: 'Operation',
	name: 'operation',
	type: 'options',
	noDataExpression: true,
	displayOptions: { show: { resource: ['credit'] } },
	options: [
		{ name: 'Get Balance', value: 'getBalance', action: 'Get credit balance' },
	],
	default: 'getBalance',
};

// ============================================================================
// Image fields
// ============================================================================

const imageGenerateFields: INodeProperties[] = [
	{
		displayName: 'Prompt',
		name: 'prompt',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		displayOptions: { show: { resource: ['image'], operation: ['generate'] } },
		description: 'Text prompt for image generation',
	},
	{
		displayName: 'Model',
		name: 'model',
		type: 'options',
		required: true,
		default: 'nano-banana-2',
		displayOptions: { show: { resource: ['image'], operation: ['generate'] } },
		options: [
			{ name: 'FLUX Z-Image (Fast)', value: 'z-image' },
			{ name: 'Grok Imagine', value: 'grok-imagine' },
			{ name: 'Seedream 5.0 Lite', value: 'seedream-5-0-lite' },
			{ name: 'Seedream 4.5', value: 'seedream' },
			{ name: 'NanoBanana', value: 'nano-banana' },
			{ name: 'NanoBanana 2', value: 'nano-banana-2' },
			{ name: 'NanoBanana Pro (4K)', value: 'nano-banana-pro' },
			{ name: 'Recraft v3', value: 'recraft-v3' },
			{ name: 'GPT Image 1.5', value: 'gpt-image' },
		],
		description: 'AI model for image generation',
	},
	{
		displayName: 'Aspect Ratio',
		name: 'ratio',
		type: 'options',
		default: '1:1',
		displayOptions: { show: { resource: ['image'], operation: ['generate'] } },
		options: [
			{ name: '1:1 (Square)', value: '1:1' },
			{ name: '16:9 (Landscape)', value: '16:9' },
			{ name: '9:16 (Portrait)', value: '9:16' },
			{ name: '4:3', value: '4:3' },
			{ name: '3:4', value: '3:4' },
			{ name: '3:2', value: '3:2' },
			{ name: '2:3', value: '2:3' },
		],
	},
	{
		displayName: 'Number of Images',
		name: 'numImages',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 4 },
		default: 1,
		displayOptions: { show: { resource: ['image'], operation: ['generate'] } },
	},
	{
		displayName: 'Additional Options',
		name: 'additionalOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: { resource: ['image'], operation: ['generate'] } },
		options: [
			{
				displayName: 'Style ID',
				name: 'styleId',
				type: 'string',
				default: '',
				description: 'Xainflow style ID to apply',
			},
			{
				displayName: 'Source Image URLs',
				name: 'imageUrls',
				type: 'string',
				default: '',
				description: 'Comma-separated URLs for image-to-image generation',
			},
			{
				displayName: 'Width',
				name: 'width',
				type: 'number',
				default: 0,
				description: 'Custom width in pixels (0 = auto from ratio)',
			},
			{
				displayName: 'Height',
				name: 'height',
				type: 'number',
				default: 0,
				description: 'Custom height in pixels (0 = auto from ratio)',
			},
		],
	},
];

// ============================================================================
// Video fields
// ============================================================================

const videoGenerateFields: INodeProperties[] = [
	{
		displayName: 'Prompt',
		name: 'prompt',
		type: 'string',
		typeOptions: { rows: 4 },
		required: true,
		default: '',
		displayOptions: { show: { resource: ['video'], operation: ['generate'] } },
		description: 'Text prompt for video generation',
	},
	{
		displayName: 'Model',
		name: 'model',
		type: 'options',
		required: true,
		default: 'kling-v3',
		displayOptions: { show: { resource: ['video'], operation: ['generate'] } },
		options: [
			{ name: 'Kling v3', value: 'kling-v3' },
			{ name: 'Kling o3', value: 'kling-o3' },
			{ name: 'Kling 2.6', value: 'kling-2.6' },
			{ name: 'Sora 2', value: 'sora-2' },
			{ name: 'Sora 2 Pro', value: 'sora-2-pro' },
			{ name: 'Veo 3.1', value: 'veo_3_1' },
			{ name: 'Veo 3.1 Fast', value: 'veo_3_1_fast' },
			{ name: 'Seedance 1.5 Pro', value: 'seedance-1.5-pro' },
		],
		description: 'AI model for video generation',
	},
	{
		displayName: 'Duration (Seconds)',
		name: 'duration',
		type: 'number',
		typeOptions: { minValue: 3, maxValue: 15 },
		default: 5,
		displayOptions: { show: { resource: ['video'], operation: ['generate'] } },
	},
	{
		displayName: 'Aspect Ratio',
		name: 'ratio',
		type: 'options',
		default: '16:9',
		displayOptions: { show: { resource: ['video'], operation: ['generate'] } },
		options: [
			{ name: '16:9', value: '16:9' },
			{ name: '9:16', value: '9:16' },
			{ name: '1:1', value: '1:1' },
			{ name: '4:3', value: '4:3' },
			{ name: '3:4', value: '3:4' },
		],
	},
	{
		displayName: 'Additional Options',
		name: 'additionalOptions',
		type: 'collection',
		placeholder: 'Add Option',
		default: {},
		displayOptions: { show: { resource: ['video'], operation: ['generate'] } },
		options: [
			{
				displayName: 'Resolution',
				name: 'resolution',
				type: 'options',
				default: '720p',
				options: [
					{ name: '480p', value: '480p' },
					{ name: '720p', value: '720p' },
					{ name: '1080p', value: '1080p' },
				],
			},
			{
				displayName: 'Start Image URL',
				name: 'startImageUrl',
				type: 'string',
				default: '',
				description: 'URL of the starting frame image',
			},
			{
				displayName: 'End Image URL',
				name: 'endImageUrl',
				type: 'string',
				default: '',
				description: 'URL of the ending frame image',
			},
			{
				displayName: 'Mode',
				name: 'mode',
				type: 'options',
				default: 'standard',
				options: [
					{ name: 'Standard', value: 'standard' },
					{ name: 'Image to Video', value: 'image-to-video' },
					{ name: 'First/Last Frame', value: 'first_last_frame' },
				],
			},
		],
	},
];

const videoCheckStatusFields: INodeProperties[] = [
	{
		displayName: 'Generation ID',
		name: 'generationId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['video'], operation: ['checkStatus'] } },
		description: 'The generation ID returned from Video > Generate',
	},
];

// ============================================================================
// AI Tool fields
// ============================================================================

const aiToolImageInput: INodeProperties = {
	displayName: 'Image URL',
	name: 'imageUrl',
	type: 'string',
	required: true,
	default: '',
	displayOptions: { show: { resource: ['aiTool'] } },
	description: 'URL of the image to process',
};

const upscaleFields: INodeProperties[] = [
	{
		displayName: 'Scale Factor',
		name: 'scaleFactor',
		type: 'options',
		default: '2',
		displayOptions: { show: { resource: ['aiTool'], operation: ['upscale'] } },
		options: [
			{ name: '2x', value: '2' },
			{ name: '3x', value: '3' },
			{ name: '4x', value: '4' },
		],
	},
];

const expandImageFields: INodeProperties[] = [
	{
		displayName: 'Left (px)',
		name: 'left',
		type: 'number',
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['expandImage'] } },
	},
	{
		displayName: 'Right (px)',
		name: 'right',
		type: 'number',
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['expandImage'] } },
	},
	{
		displayName: 'Top (px)',
		name: 'top',
		type: 'number',
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['expandImage'] } },
	},
	{
		displayName: 'Bottom (px)',
		name: 'bottom',
		type: 'number',
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['expandImage'] } },
	},
	{
		displayName: 'Prompt',
		name: 'expandPrompt',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['aiTool'], operation: ['expandImage'] } },
		description: 'Optional prompt for expanded area content',
	},
];

const multiAngleFields: INodeProperties[] = [
	{
		displayName: 'Horizontal Angle',
		name: 'horizontalAngle',
		type: 'number',
		typeOptions: { minValue: 0, maxValue: 360 },
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['multiAngle'] } },
	},
	{
		displayName: 'Vertical Angle',
		name: 'verticalAngle',
		type: 'number',
		typeOptions: { minValue: -30, maxValue: 90 },
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['multiAngle'] } },
	},
	{
		displayName: 'Zoom',
		name: 'zoom',
		type: 'number',
		typeOptions: { minValue: 0, maxValue: 10 },
		default: 0,
		displayOptions: { show: { resource: ['aiTool'], operation: ['multiAngle'] } },
	},
];

const imageTo3dFields: INodeProperties[] = [
	{
		displayName: 'Resolution',
		name: 'resolution3d',
		type: 'options',
		default: '1024',
		displayOptions: { show: { resource: ['aiTool'], operation: ['imageTo3d'] } },
		options: [
			{ name: '512', value: '512' },
			{ name: '1024', value: '1024' },
			{ name: '1536', value: '1536' },
		],
	},
];

// ============================================================================
// Asset fields
// ============================================================================

const assetListFields: INodeProperties[] = [
	{
		displayName: 'Project ID',
		name: 'projectId',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['asset'], operation: ['list'] } },
		description: 'Filter by project. Leave empty for default project.',
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 20,
		displayOptions: { show: { resource: ['asset'], operation: ['list'] } },
	},
	{
		displayName: 'Additional Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: { show: { resource: ['asset'], operation: ['list'] } },
		options: [
			{ displayName: 'Folder ID', name: 'folderId', type: 'string', default: '' },
			{ displayName: 'Search', name: 'search', type: 'string', default: '' },
			{
				displayName: 'Asset Type',
				name: 'assetType',
				type: 'options',
				default: '',
				options: [
					{ name: 'All', value: '' },
					{ name: 'Image', value: 'image' },
					{ name: 'Video', value: 'video' },
					{ name: 'SVG', value: 'svg' },
					{ name: '3D', value: '3d' },
				],
			},
			{ displayName: 'Offset', name: 'offset', type: 'number', default: 0 },
		],
	},
];

const assetUploadFields: INodeProperties[] = [
	{
		displayName: 'Binary Property',
		name: 'binaryPropertyName',
		type: 'string',
		default: 'data',
		required: true,
		displayOptions: { show: { resource: ['asset'], operation: ['upload'] } },
		description: 'Name of the binary property containing the file to upload',
	},
	{
		displayName: 'Project ID',
		name: 'projectId',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['asset'], operation: ['upload'] } },
	},
	{
		displayName: 'Folder ID',
		name: 'folderId',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['asset'], operation: ['upload'] } },
	},
];

const assetMoveDeleteFields: INodeProperties[] = [
	{
		displayName: 'Asset IDs',
		name: 'assetIds',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['asset'], operation: ['move', 'delete'] } },
		description: 'Comma-separated asset IDs',
	},
	{
		displayName: 'Target Folder ID',
		name: 'targetFolderId',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['asset'], operation: ['move'] } },
		description: 'Destination folder ID',
	},
];

// ============================================================================
// Workflow fields
// ============================================================================

const workflowExecuteFields: INodeProperties[] = [
	{
		displayName: 'Workflow ID',
		name: 'workflowId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['workflow'], operation: ['execute'] } },
		description: 'ID of the Xainflow workflow to execute',
	},
];

const workflowGetRunFields: INodeProperties[] = [
	{
		displayName: 'Run ID',
		name: 'runId',
		type: 'string',
		required: true,
		default: '',
		displayOptions: { show: { resource: ['workflow'], operation: ['getRun'] } },
	},
];

const workflowListFields: INodeProperties[] = [
	{
		displayName: 'Project ID',
		name: 'projectId',
		type: 'string',
		default: '',
		displayOptions: { show: { resource: ['workflow'], operation: ['list'] } },
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 20,
		displayOptions: { show: { resource: ['workflow'], operation: ['list'] } },
	},
];

// ============================================================================
// Export
// ============================================================================

export const resourceFields: INodeProperties[] = [
	// Operations
	imageOperations,
	videoOperations,
	aiToolOperations,
	assetOperations,
	workflowOperations,
	creditOperations,
	// Image
	...imageGenerateFields,
	// Video
	...videoGenerateFields,
	...videoCheckStatusFields,
	// AI Tool
	aiToolImageInput,
	...upscaleFields,
	...expandImageFields,
	...multiAngleFields,
	...imageTo3dFields,
	// Asset
	...assetListFields,
	...assetUploadFields,
	...assetMoveDeleteFields,
	// Workflow
	...workflowExecuteFields,
	...workflowGetRunFields,
	...workflowListFields,
];
