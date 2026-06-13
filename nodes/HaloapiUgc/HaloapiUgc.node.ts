import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class HaloapiUgc implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Haloapi Ugc',
                name: 'N8nDevHaloapiUgc',
                icon: { light: 'file:./haloapi-ugc.svg', dark: 'file:./haloapi-ugc.dark.svg' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'API for User-Generated Content metadata (Maps, Game Variants)',
                defaults: { name: 'Haloapi Ugc' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevHaloapiUgcApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
