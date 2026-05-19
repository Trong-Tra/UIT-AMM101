import { CodeBlock } from '@/components/CodeBlock'

export default function SetupPage() {
  return (
    <>
      <div className="text-[#fbbf24] font-semibold text-sm mb-2 tracking-wider uppercase">
        Setup
      </div>
      <h1 className="text-4xl font-bold text-[#fafafa] tracking-tight mb-4">
        Environment Setup
      </h1>

      <h2 id="remix" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Remix IDE
      </h2>
      <p className="mb-4">
        Remix runs entirely in your browser. No terminal, no downloads, no package managers.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Open Remix
      </h3>
      <p className="mb-4">
        Go to{' '}
        <a href="https://remix.ethereum.org" target="_blank" rel="noopener noreferrer" className="text-[#fbbf24] hover:underline">
          remix.ethereum.org
        </a>
        . You will see a file explorer on the left, an editor in the middle, and plugins on the right.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Default Workspace
      </h3>
      <p className="mb-4">
        Remix creates a default workspace with sample contracts.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Required Plugins
      </h3>
      <p className="mb-4">
        Make sure these plugins are active (they are usually on by default):
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <strong className="text-[#fafafa]">Solidity compiler</strong>{' '}
         , compiles your contracts.
        </li>
        <li>
          <strong className="text-[#fafafa]">Deploy & Run Transactions</strong>{' '}
         , deploys to a local VM or live network.
        </li>
      </ul>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Choose Your Environment
      </h3>
      <p className="mb-4">
        In the <strong className="text-[#fafafa]">Deploy & Run Transactions</strong> plugin, pick an environment:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Remix VM (Cancun)</code>
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Injected Provider</code>
        </li>
      </ul>

      <div className="border-t border-[#262626] my-12" />

      <h2 id="foundry" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Foundry
      </h2>
      <p className="mb-4">
        Foundry is a blazing fast toolkit for Ethereum development. But you need to use linux, if you are on windows, download a linux environment like WSL.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Install Foundry
      </h3>
      <p className="mb-4">Open your terminal and run:</p>
      <CodeBlock language="bash" code={`curl -L https://foundry.paradigm.xyz | bash`} />
      <p className="mb-4">Then restart your terminal and run the installer:</p>
      <CodeBlock language="bash" code={`foundryup`} />
      <p className="mb-4">Verify everything is working:</p>
      <CodeBlock
        language="bash"
        code={`forge --version
cast --version
anvil --version`}
      />

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Project Setup
      </h3>
      <p className="mb-4">
        Create a new directory for this class and initialize a Foundry project:
      </p>
      <CodeBlock
        language="bash"
        code={`mkdir amm-class && cd amm-class
forge init`}
      />
      <p className="mb-4">You should now see this folder structure:</p>
      <CodeBlock
        language="text"
        code={`amm-class/
├── foundry.toml
├── script/
├── src/
└── test/`}
      />
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">src/</code>{' '}
         , where your Solidity contracts live.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">test/</code>{' '}
         , where your tests live.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">script/</code>{' '}
         , where deployment scripts live.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">foundry.toml</code>{' '}
         , project configuration.
        </li>
      </ul>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Install OpenZeppelin
      </h3>
      <p className="mb-4">
        We will use OpenZeppelin&apos;s battle-tested ERC20 implementation. Install it via Foundry:
      </p>
      <CodeBlock
        language="bash"
        code={`forge install OpenZeppelin/openzeppelin-contracts`}
      />
      <p className="mb-4">
        Foundry will download the library into{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">
          lib/openzeppelin-contracts/
        </code>
        . The default remappings should let you import it as:
      </p>
      <CodeBlock
        language="solidity"
        code={`import "openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";`}
      />

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Start a Local Node
      </h3>
      <p className="mb-4">
        <strong className="text-[#fafafa]">Anvil</strong> is Foundry&apos;s local Ethereum node. It gives you a private blockchain running on your machine with pre-funded accounts.
      </p>
      <p className="mb-4">Open a new terminal in your project folder and run:</p>
      <CodeBlock language="bash" code={`anvil`} />
      <p className="mb-4">
        You will see a list of private keys and RPC endpoint{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">
          http://127.0.0.1:8545
        </code>
        . Keep this terminal open for the rest of the class.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        VS Code Extension (Optional)
      </h3>
      <p className="mb-4">
        If you use VS Code, install the <strong className="text-[#fafafa]">Solidity</strong> extension by Juan Blanco for syntax highlighting and auto-completion.
      </p>
    </>
  )
}
