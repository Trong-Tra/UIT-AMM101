import { CodeBlock } from '@/components/CodeBlock'

export default function Erc20Page() {
  return (
    <>
      <div className="text-[#fbbf24] font-semibold text-sm mb-2 tracking-wider uppercase">
        ERC20
      </div>
      <h1 className="text-4xl font-bold text-[#fafafa] tracking-tight mb-4">
        Build Your ERC20
      </h1>
      <p className="text-lg text-[#a3a3a3] mb-12">
        Write, compile, and test a custom ERC20 token. You will need two of these for the AMM pool.
      </p>

      <h2 id="remix" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Remix ERC20
      </h2>
      <p className="mb-4">
        ERC20 is the standard interface for fungible tokens on Ethereum. It defines a common list of rules including total supply, balances, transfers, and approvals.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Create the Contract
      </h3>
      <p className="mb-4">
        In Remix, click the <strong className="text-[#fafafa]">+</strong> button in the file explorer and name it{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">MyToken.sol</code>.
        Paste this code:
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor(
        string memory name,
        string memory symbol,
        uint256 initialSupply
    ) ERC20(name, symbol) {
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }
}`}
      />
      <p className="mb-4">
        Remix has OpenZeppelin built-in via its import resolver, so the{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">@openzeppelin</code>{' '}
        import works automatically.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Compile
      </h3>
      <p className="mb-4">
        Go to the <strong className="text-[#fafafa]">Solidity compiler</strong> plugin, select compiler version{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">0.8.19</code> or later, and click{' '}
        <strong className="text-[#fafafa]">Compile MyToken.sol</strong>.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Deploy
      </h3>
      <p className="mb-4">
        Switch to the <strong className="text-[#fafafa]">Deploy & Run Transactions</strong> plugin. Make sure the environment is set to{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">Remix VM (Cancun)</code>.
      </p>
      <p className="mb-4">
        Select <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">MyToken</code> from the contract dropdown, fill in the constructor arguments (e.g.,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">"Token A"</code>,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">"TKA"</code>,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">10000</code>), then click <strong className="text-[#fafafa]">Deploy</strong>.
      </p>
      <p className="mb-4">
        You will see your deployed contract appear in the <strong className="text-[#fafafa]">Deployed Contracts</strong> section. Copy its address, you will need it for the AMM.
      </p>
      <p className="mb-4">
        Repeat the process to deploy a second token (e.g.,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">"Token B"</code>,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">"TKB"</code>). You should now have two token addresses saved.
      </p>

      <div className="border-t border-[#262626] my-12" />

      <h2 id="foundry" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Foundry ERC20
      </h2>
      <p className="mb-4">
        ERC20 is the standard interface for fungible tokens on Ethereum. It defines a common list of rules that all Ethereum tokens must follow, including:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">totalSupply()</code>{' '}
         , how many tokens exist.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">balanceOf(address)</code>{' '}
         , check an account balance.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">transfer(to, amount)</code>{' '}
         , move tokens.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">approve(spender, amount)</code>{' '}
         , let someone else spend your tokens.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">transferFrom(from, to, amount)</code>{' '}
         , spend tokens on behalf of someone else.
        </li>
      </ul>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        The Code
      </h3>
      <p className="mb-4">
        Create a new file at{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">src/MyToken.sol</code>{' '}
        and paste the following:
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "openzeppelin-contracts/contracts/token/ERC20/ERC20.sol";

contract MyToken is ERC20 {
    constructor(
        string memory name,
        string memory symbol,
        uint256 initialSupply
    ) ERC20(name, symbol) {
        _mint(msg.sender, initialSupply * 10 ** decimals());
    }
}`}
      />
      <p className="mb-4">This contract:</p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          Inherits from OpenZeppelin&apos;s{' '}
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">ERC20</code>.
        </li>
        <li>
          Takes a <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">name</code>,{' '}
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">symbol</code>, and{' '}
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">initialSupply</code>{' '}
          in the constructor.
        </li>
        <li>
          Mints the full supply to the deployer, adjusted for{' '}
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">decimals()</code>{' '}
          (which defaults to 18).
        </li>
      </ul>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Compile
      </h3>
      <p className="mb-4">Run the build command:</p>
      <CodeBlock language="bash" code={`forge build`} />
      <p className="mb-4">
        If everything is correct, you will see{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">
          Compiler run successful!
        </code>
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Write a Quick Test
      </h3>
      <p className="mb-4">
        Create{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">test/MyToken.t.sol</code>:
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
import "../src/MyToken.sol";

contract MyTokenTest is Test {
    MyToken token;

    function setUp() public {
        token = new MyToken("Apple", "APL", 1000);
    }

    function testMintedToDeployer() public view {
        assertEq(token.balanceOf(address(this)), 1000 * 10 ** 18);
    }
}`}
      />
      <p className="mb-4">Run it:</p>
      <CodeBlock language="bash" code={`forge test`} />

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Deploy Two Tokens
      </h3>
      <p className="mb-4">
        For the AMM we need two different tokens. You can reuse the same contract with different constructor arguments.
      </p>
      <p className="mb-4">
        We will deploy them in the next chapter directly from a script. For now, make sure{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">forge build</code>{' '}
        compiles cleanly.
      </p>
    </>
  )
}
