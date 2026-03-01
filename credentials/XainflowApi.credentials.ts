import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class XainflowApi implements ICredentialType {
	name = 'xainflowApi';
	displayName = 'Xainflow API';
	documentationUrl = 'https://docs.xainflow.com/api';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			default: '',
			placeholder: 'xf_live_...',
			description: 'Your Xainflow API key. Create one in Settings > API Keys.',
		},
		{
			displayName: 'Base URL',
			name: 'baseUrl',
			type: 'string',
			default: 'https://djrtmqojdjegkpismlfe.supabase.co/functions/v1',
			description: 'Xainflow API base URL. Only change for testing.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				'X-API-Key': '={{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: '={{$credentials.baseUrl}}',
			url: '/api-get-credits',
			method: 'POST',
			body: {},
		},
	};
}
