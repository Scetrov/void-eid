import { createDAppKit } from '@mysten/dapp-kit-core';
import { DAppKitProvider } from '@mysten/dapp-kit-react';
import { SuiGrpcClient } from '@mysten/sui/grpc';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import type { ReactNode } from 'react';
import { AuthProvider } from './AuthProvider';
import { ApiGuard } from '../components/ApiGuard';
import { SUI_NETWORK } from '../config';

const urls = {
	localnet: 'http://127.0.0.1:9000',
	devnet: 'https://fullnode.devnet.sui.io:443',
	testnet: 'https://fullnode.testnet.sui.io:443',
	mainnet: 'https://fullnode.mainnet.sui.io:443',
} as const;

const networks: ['localnet', 'devnet', 'testnet', 'mainnet'] = ['localnet', 'devnet', 'testnet', 'mainnet'];
type Network = (typeof networks)[number];
if (!networks.some((network) => network === SUI_NETWORK)) {
	throw new Error(`Unsupported Sui network: ${SUI_NETWORK}`);
}

const dAppKit = createDAppKit({
	networks,
	defaultNetwork: SUI_NETWORK as Network,
	slushWalletConfig: null,
	createClient: (network) => new SuiGrpcClient({ network, baseUrl: urls[network] }),
});

const queryClient = new QueryClient();

export function AppProviders({ children }: { children: ReactNode }) {
	return (
		<QueryClientProvider client={queryClient}>
			<DAppKitProvider dAppKit={dAppKit}>
				<ApiGuard>
					<AuthProvider>
						{children}
					</AuthProvider>
				</ApiGuard>
			</DAppKitProvider>
		</QueryClientProvider>
	);
}
