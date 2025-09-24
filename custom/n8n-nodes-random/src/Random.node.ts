import { NodeExecuteFunctions } from 'n8n-core';
import { INodeExecutionData, INodeType, INodeTypeDescription, NodeOperationError,
} from 'n8n-workflow';

export class Random implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Random',
		name: 'random',
		icon: 'file:random.svg',
		group: ['transform'],
		version: 1,
		description: 'True Random Number Generator using Random.org',
		defaults: {
			name: 'Random',
		},
		inputs: ['main'],
		outputs: ['main'],
		properties: [
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				options: [
					{
						name: 'True Random Number Generator',
						value: 'trueRandom',
						description: 'Generate a true random integer between Min and Max (inclusive).',
					},
				],
				default: 'trueRandom',
				description: 'Choose the operation to run.',
			},
			{
				displayName: 'Min',
				name: 'min',
				type: 'number',
				default: 1,
				required: true,
				description: 'Minimum integer value (inclusive).',
				typeOptions: {
					minValue: -2147483648,
					maxValue: 2147483647,
				},
			},
			{
				displayName: 'Max',
				name: 'max',
				type: 'number',
				default: 60,
				required: true,
				description: 'Maximum integer value (inclusive).',
				typeOptions: {
					minValue: -2147483648,
					maxValue: 2147483647,
				},
			},
		],
	};

	async execute(this: NodeExecuteFunctions ): Promise<INodeExecutionData[][]> {
		const items = this.getInputData();
		const returnData: INodeExecutionData[] = [];

		for (let i = 0; i < items.length; i++) {
			const operation = this.getNodeParameter('operation', i) as string;
			if (operation !== 'trueRandom') {
				throw new NodeOperationError(this.getNode(), `Operation "${operation}" is not supported.`);
			}

			const minParam = this.getNodeParameter('min', i) as number;
			const maxParam = this.getNodeParameter('max', i) as number;

			// validations
			if (typeof minParam !== 'number' || typeof maxParam !== 'number' || isNaN(minParam) || isNaN(maxParam)) {
				throw new NodeOperationError(this.getNode(), 'Min and Max must be valid numbers.');
			}
			if (!Number.isInteger(minParam) || !Number.isInteger(maxParam)) {
				throw new NodeOperationError(this.getNode(), 'Min and Max must be integers (no decimals).');
			}

			const min = minParam;
			const max = maxParam;

			if (min > max) {
				throw new NodeOperationError(this.getNode(), 'Min cannot be greater than Max.');
			}

			const url = `https://www.random.org/integers/?num=1&min=${min}&max=${max}&col=1&base=10&format=plain&rnd=new`;

			let rawResponse: any;
			try {
				// Use the n8n helper so it respects proxy/timeouts
				rawResponse = await this.helpers.httpRequest({
					method: 'GET',
					url,
					encoding: 'utf8',
					json: false,
				});
			} catch (err: any) {
				throw new NodeOperationError(this.getNode(), `Request to random.org failed: ${err?.message ?? err}`);
			}

			const text = (typeof rawResponse === 'string') ? rawResponse : String(rawResponse);
			const parsed = parseInt(text.trim(), 10);

			if (Number.isNaN(parsed)) {
				throw new NodeOperationError(this.getNode(), `Invalid response from random.org: "${text.trim()}"`);
			}

			returnData.push({
				json: {
					random: parsed,
				},
			});
		}

		return [returnData];
	}
}
