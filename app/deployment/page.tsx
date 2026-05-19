import { CodeBlock } from '@/components/CodeBlock'

export default function DeploymentPage() {
  return (
    <>
      <div className="text-[#fbbf24] font-semibold text-sm mb-2 tracking-wider uppercase">
        Deployment
      </div>
      <h1 className="text-4xl font-bold text-[#fafafa] tracking-tight mb-4">
        Deploy to a Live Testnet
      </h1>
      <p className="text-lg text-[#a3a3a3] mb-12">
        Take your AMM from local to live. You will need testnet ETH for gas, so we will grab some first.
      </p>

      <h2 id="wallet" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        1. Get a Wallet
      </h2>
      <p className="mb-4">
        If you do not have one, install{' '}
        <a href="https://metamask.io" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
          MetaMask
        </a>{' '}
        and create a new wallet. Save your seed phrase somewhere safe.
      </p>
      <p className="mb-4">
        Copy your wallet address from MetaMask. You will need it for the next step.
      </p>

      <h2 id="pick-a-network" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        2. Pick a Network
      </h2>
      <p className="mb-4">
        Choose one of the three supported testnets:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <strong className="text-[#fafafa]">Ethereum Sepolia</strong>, the original Ethereum testnet.
        </li>
        <li>
          <strong className="text-[#fafafa]">Base Sepolia</strong>, Coinbase&apos;s L2 testnet.
        </li>
        <li>
          <strong className="text-[#fafafa]">Arbitrum Sepolia</strong>, Arbitrum&apos;s L2 testnet.
        </li>
      </ul>

      <h2 id="add-network" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        3. Add the Network to Your Wallet via Chainlist
      </h2>
      <p className="mb-4">
        The easiest way to add a network is through{' '}
        <a href="https://chainlist.org" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
          chainlist.org
        </a>
        .
      </p>
      <ol className="list-decimal pl-6 space-y-2 mb-4">
        <li>
          Open{' '}
          <a href="https://chainlist.org" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
            chainlist.org
          </a>{' '}
          in your browser.
        </li>
        <li>
          Make sure your MetaMask wallet is unlocked and visible in the browser toolbar.
        </li>
        <li>
          In the search box on Chainlist, type the name of your chosen network (e.g., <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Sepolia</code>).
        </li>
        <li>
          Find the correct result and click the <strong className="text-[#fafafa]">Connect Wallet</strong> button.
        </li>
        <li>
          MetaMask will pop up asking for permission. Click <strong className="text-[#fafafa]">Connect</strong>.
        </li>
        <li>
          Click the <strong className="text-[#fafafa]">Add to MetaMask</strong> button next to the network.
        </li>
        <li>
          MetaMask will ask you to approve the new network. Click <strong className="text-[#fafafa]">Approve</strong>, then click <strong className="text-[#fafafa]">Switch Network</strong>.
        </li>
      </ol>
      <p className="mb-4">
        You should now see your chosen testnet selected in the MetaMask dropdown at the top of the extension.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Manual Fallback (if Chainlist fails)
      </h3>
      <p className="mb-4">
        If the automatic method does not work, add the network manually in MetaMask:
      </p>
      <ol className="list-decimal pl-6 space-y-2 mb-4">
        <li>Open MetaMask and click the network dropdown at the top.</li>
        <li>Click <strong className="text-[#fafafa]">Add network</strong>, then <strong className="text-[#fafafa]">Add a network manually</strong>.</li>
        <li>Fill in the details for your chosen network from the table below.</li>
        <li>Click <strong className="text-[#fafafa]">Save</strong>.</li>
      </ol>

      <div className="overflow-x-auto mb-6">
        <table className="w-full text-sm border border-[#262626] rounded-lg">
          <thead className="bg-[#171717]">
            <tr>
              <th className="text-left px-4 py-3 text-[#fafafa] font-semibold border-b border-[#262626]">Network</th>
              <th className="text-left px-4 py-3 text-[#fafafa] font-semibold border-b border-[#262626]">RPC URL</th>
              <th className="text-left px-4 py-3 text-[#fafafa] font-semibold border-b border-[#262626]">Chain ID</th>
              <th className="text-left px-4 py-3 text-[#fafafa] font-semibold border-b border-[#262626]">Currency</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#262626]">
            <tr>
              <td className="px-4 py-3 text-[#a3a3a3]">Ethereum Sepolia</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">https://rpc.sepolia.org</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">11155111</td>
              <td className="px-4 py-3 text-[#a3a3a3]">ETH</td>
            </tr>
            <tr>
              <td className="px-4 py-3 text-[#a3a3a3]">Base Sepolia</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">https://sepolia.base.org</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">84532</td>
              <td className="px-4 py-3 text-[#a3a3a3]">ETH</td>
            </tr>
            <tr>
              <td className="px-4 py-3 text-[#a3a3a3]">Arbitrum Sepolia</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">https://sepolia-rollup.arbitrum.io/rpc</td>
              <td className="px-4 py-3 text-[#a3a3a3] font-mono">421614</td>
              <td className="px-4 py-3 text-[#a3a3a3]">ETH</td>
            </tr>
          </tbody>
        </table>
      </div>

      <h2 id="faucet" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        4. Get Testnet ETH
      </h2>
      <p className="mb-4">
        You need a small amount of testnet ETH to pay for gas. Reply to this post on X to receive some:
      </p>
      <p className="mb-4">
        <a
          href="https://x.com/Trx_Tra/status/2056771557675225415?s=20"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#fbbf24] hover:underline break-all"
        >
          https://x.com/Trx_Tra/status/2056771557675225415?s=20
        </a>
      </p>
      <p className="mb-4">
        Use this exact format so the faucet bot can send you tokens:
      </p>
      <CodeBlock
        language="text"
        code={`[Network_name]-[EVM-address]`}
      />
      <p className="mb-4">Examples:</p>
      <CodeBlock
        language="text"
        code={`Sepolia-0x1234567890abcdef1234567890abcdef12345678
Base_Sepolia-0x1234567890abcdef1234567890abcdef12345678
Arbitrum_Sepolia-0x1234567890abcdef1234567890abcdef12345678`}
      />
      <p className="mb-4">
        Replace <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Network_name</code> with whichever testnet you picked, and paste your actual MetaMask wallet address. Wait a few minutes for the testnet ETH to arrive.
      </p>

      <h2 id="deploy" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        5. Deploy Your Contracts
      </h2>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Remix
      </h3>
      <ol className="list-decimal pl-6 space-y-2 mb-4">
        <li>
          In the <strong className="text-[#fafafa]">Deploy & Run Transactions</strong> plugin, change the environment to <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Injected Provider</code>.
        </li>
        <li>
          Make sure MetaMask is on your chosen testnet.
        </li>
        <li>
          Deploy your two ERC20 tokens first, then deploy your AMM using their addresses.
        </li>
        <li>
          MetaMask will ask you to confirm each transaction. Click <strong className="text-[#fafafa]">Confirm</strong>.
        </li>
        <li>
          Copy your AMM contract address from the <strong className="text-[#fafafa]">Deployed Contracts</strong> list.
        </li>
      </ol>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Foundry
      </h3>
      <p className="mb-4">
        Create <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">script/Deploy.s.sol</code>:
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Script.sol";
import "../src/MyToken.sol";
import "../src/SimpleAMM.sol";

contract DeployScript is Script {
    function run() external {
        uint256 deployerPrivateKey = vm.envUint("PRIVATE_KEY");
        vm.startBroadcast(deployerPrivateKey);

        MyToken tokenA = new MyToken("Token A", "TKA", 10000);
        MyToken tokenB = new MyToken("Token B", "TKB", 10000);
        SimpleAMM amm = new SimpleAMM(address(tokenA), address(tokenB));

        vm.stopBroadcast();
    }
}`}
      />
      <p className="mb-4">
        Export your private key from MetaMask (Account details, Show private keys) and run:
      </p>
      <CodeBlock
        language="bash"
        code={`PRIVATE_KEY=0x... forge script script/Deploy.s.sol --rpc-url <RPC_URL> --broadcast`}
      />
      <p className="mb-4">
        Replace <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">{'<RPC_URL>'}</code> with the RPC from the table above. After the script finishes, copy your AMM contract address from the terminal output.
      </p>

      <h2 id="verify" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        6. Verify on Block Explorer
      </h2>
      <p className="mb-4">
        Paste your AMM address into the explorer for your network to confirm it is live:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <a href="https://sepolia.etherscan.io" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
            sepolia.etherscan.io
          </a>
        </li>
        <li>
          <a href="https://sepolia.basescan.org" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
            sepolia.basescan.org
          </a>
        </li>
        <li>
          <a href="https://sepolia.arbiscan.io" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
            sepolia.arbiscan.io
          </a>
        </li>
      </ul>
    </>
  )
}
