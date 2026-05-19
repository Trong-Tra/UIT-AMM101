import { CodeBlock } from '@/components/CodeBlock'
import Link from 'next/link'

export default function AmmPage() {
  return (
    <>
      <div className="text-[#fbbf24] font-semibold text-sm mb-2 tracking-wider uppercase">
        AMM
      </div>
      <h1 className="text-4xl font-bold text-[#fafafa] tracking-tight mb-4">
        Build Your AMM
      </h1>
      <p className="text-lg text-[#a3a3a3] mb-12">
        This is the main event. You will build a constant-product AMM pool from scratch.
      </p>

      <h2 className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        The Math Behind It
      </h2>
      <p className="mb-4">
        An <strong className="text-[#fafafa]">Automated Market Maker</strong> replaces order books with a simple formula:
      </p>
      <CodeBlock language="text" code={`x * y = k`} />
      <p className="mb-4">
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">x</code> is the reserve of Token A,{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">y</code> is the reserve of Token B, and{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k</code> is a constant that must never increase after a swap.
      </p>
      <p className="mb-4">Here is a concrete example:</p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>The pool holds <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">100</code> TokenA and <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">100</code> TokenB.</li>
        <li>Therefore <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k = 100 * 100 = 10,000</code>.</li>
        <li>A user sends in <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">10</code> TokenA.</li>
        <li>New reserve0 = <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">110</code>.</li>
        <li>To keep <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k = 10,000</code>, new reserve1 = <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">10,000 / 110 = 90</code> (Solidity truncates decimals).</li>
        <li>The user receives <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">100 - 90 = 10</code> TokenB.</li>
        <li>After the swap, check the invariant: <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">110 * 90 = 9,900</code>, which is <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">{'<='}</code> the original <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k</code>. It holds.</li>
      </ul>
      <p className="mb-4">
        Your job is to turn this math into Solidity.
      </p>

      <h2 className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        What You Need to Build
      </h2>
      <p className="mb-4">
        Before you start, deploy two ERC20 tokens from the{' '}
        <Link href="/erc20" className="text-[#fbbf24] hover:underline">
          ERC20 page
        </Link>
        . You will need their addresses.
      </p>
      <p className="mb-4">
        Create a contract called <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">SimpleAMM</code> with these functions:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">constructor(address _token0, address _token1)</code>,
          stores the two token contracts.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">addLiquidity(uint256 amount0, uint256 amount1)</code>,
          pulls both tokens from the caller, updates reserves, and sets <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k</code>.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">getSwapAmountOut(uint256 amountIn, bool isToken0In)</code>,
          a <strong className="text-[#fafafa]">view</strong> function that returns the output amount using the <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">x * y = k</code> math.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">swap(uint256 amountIn, bool isToken0In)</code>,
          executes the actual token exchange.
        </li>
        <li>
          <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">getReserves()</code>,
          a <strong className="text-[#fafafa]">view</strong> function that returns <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">(reserve0, reserve1)</code>.
        </li>
      </ul>

      <h2 className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        Starter Skeleton
      </h2>
      <p className="mb-4">
        Do not just copy-paste. Read the TODOs and think through each one before you write the code.
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/IERC20.sol";

contract SimpleAMM {
    IERC20 public token0;
    IERC20 public token1;

    uint256 public reserve0;
    uint256 public reserve1;
    uint256 public k;

    // TODO: constructor. Store _token0 and _token1.

    function addLiquidity(uint256 amount0, uint256 amount1) external {
        // TODO:
        // 1. Reject if either amount is 0.
        // 2. If reserves already exist, enforce the same ratio.
        //    Hint: cross-multiply to avoid division.
        //    amount0 * reserve1 == amount1 * reserve0
        // 3. Pull both tokens from msg.sender using transferFrom.
        // 4. Update reserve0 and reserve1.
        // 5. Update k = reserve0 * reserve1.
    }

    function getSwapAmountOut(uint256 amountIn, bool isToken0In)
        public
        view
        returns (uint256 amountOut)
    {
        // TODO:
        // 1. Reject if amountIn is 0 or if there is no liquidity (k == 0).
        // 2. If isToken0In:
        //      newReserve0 = reserve0 + amountIn
        //      newReserve1 = k / newReserve0
        //      amountOut   = reserve1 - newReserve1
        //    Else do the mirror math for token1 -> token0.
    }

    function swap(uint256 amountIn, bool isToken0In) external {
        // TODO:
        // 1. Call getSwapAmountOut to know the output.
        // 2. Reject if amountOut is 0.
        // 3. Use transferFrom to pull the input token from the user.
        // 4. Use transfer to push the output token to the user.
        // 5. Update the reserves.
    }

    function getReserves() external view returns (uint256, uint256) {
        // TODO: return both reserves.
    }
}`}
      />

      <div className="border-t border-[#262626] my-12" />

      <h2 id="remix" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Remix Track
      </h2>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Your Task
      </h3>
      <p className="mb-4">
        Fill in the TODOs above. Compile your contract in Remix. If it compiles, you are halfway there.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Deploy and Verify
      </h3>
      <p className="mb-4">
        Deploy <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">SimpleAMM</code> with your two token addresses.
      </p>
      <ol className="list-decimal pl-6 space-y-2 mb-4">
        <li>
          Approve the AMM to spend <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">100</code> tokens of each type.
        </li>
        <li>
          Call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">addLiquidity(100000000000000000000, 100000000000000000000)</code>.
        </li>
        <li>
          Call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">getReserves</code>. You should see two equal numbers.
        </li>
        <li>
          Call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k</code>. It should equal the product of those two numbers.
        </li>
        <li>
          Call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">getSwapAmountOut</code> with <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">10000000000000000000</code> and <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">true</code>. This is a <strong className="text-[#fafafa]">view</strong> function, it costs no gas. Note the predicted output.
        </li>
        <li>
          Approve the input token again, then call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">swap</code> with the same arguments.
        </li>
        <li>
          Call <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">getReserves</code> again. Multiply the two numbers. Is the product <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">{'<='}</code> the original <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">k</code>? If yes, your invariant holds.
        </li>
      </ol>
      <p className="mb-4">
        If you get stuck, re-read the math example at the top of the page. The contract is just that math translated into code.
      </p>

      <div className="border-t border-[#262626] my-12" />

      <h2 id="foundry" className="text-2xl font-semibold text-[#fafafa] mt-8 mb-4 scroll-mt-20">
        Foundry Track
      </h2>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Your Task
      </h3>
      <p className="mb-4">
        Create <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">src/SimpleAMM.sol</code> and fill in the TODOs from the skeleton above.
      </p>
      <p className="mb-4">
        Use <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">forge build</code> to check compilation. Fix errors until it compiles cleanly.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        The Test
      </h3>
      <p className="mb-4">
        Here is a test file. Do not modify it. Your contract must make every assertion pass.
      </p>
      <CodeBlock
        language="solidity"
        code={`// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "forge-std/Test.sol";
import "../src/MyToken.sol";
import "../src/SimpleAMM.sol";

contract SimpleAMMTest is Test {
    MyToken tokenA;
    MyToken tokenB;
    SimpleAMM amm;

    address alice = address(0x1);

    function setUp() public {
        tokenA = new MyToken("Token A", "TKA", 10000);
        tokenB = new MyToken("Token B", "TKB", 10000);
        amm = new SimpleAMM(address(tokenA), address(tokenB));

        tokenA.transfer(alice, 1000 * 10 ** 18);
        tokenB.transfer(alice, 1000 * 10 ** 18);
    }

    function testAddLiquidity() public {
        vm.startPrank(alice);
        tokenA.approve(address(amm), 100 * 10 ** 18);
        tokenB.approve(address(amm), 100 * 10 ** 18);
        amm.addLiquidity(100 * 10 ** 18, 100 * 10 ** 18);
        vm.stopPrank();

        (uint256 r0, uint256 r1) = amm.getReserves();
        assertEq(r0, 100 * 10 ** 18);
        assertEq(r1, 100 * 10 ** 18);
        assertEq(amm.k(), r0 * r1);
    }

    function testSwapMaintainsInvariant() public {
        vm.startPrank(alice);
        tokenA.approve(address(amm), 100 * 10 ** 18);
        tokenB.approve(address(amm), 100 * 10 ** 18);
        amm.addLiquidity(100 * 10 ** 18, 100 * 10 ** 18);

        uint256 predictedOut = amm.getSwapAmountOut(10 * 10 ** 18, true);
        assertGt(predictedOut, 0);

        tokenA.approve(address(amm), 10 * 10 ** 18);
        amm.swap(10 * 10 ** 18, true);
        vm.stopPrank();

        (uint256 r0, uint256 r1) = amm.getReserves();
        uint256 oldK = 100 * 10 ** 18 * 100 * 10 ** 18;

        assertLe(r0 * r1, oldK);
        assertGt(tokenB.balanceOf(alice), 900 * 10 ** 18);
    }
}`}
      />
      <p className="mb-4">
        Save it as <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">test/SimpleAMM.t.sol</code> and run:
      </p>
      <CodeBlock language="bash" code={`forge test -vv`} />
      <p className="mb-4">
        If you see green checkmarks, your AMM works. If a test fails, read the failure message, it tells you exactly which assertion broke.
      </p>

      <h3 className="text-xl font-semibold text-[#fafafa] mt-8 mb-3 scroll-mt-20">
        Next Step
      </h3>
      <p className="mb-4">
        Once your tests pass, head to the{' '}
        <Link href="/deployment" className="text-[#fbbf24] hover:underline">
          Deployment
        </Link>{' '}
        page to deploy your AMM to a real testnet.
      </p>
    </>
  )
}
