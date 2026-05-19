export default function HomePage() {
  return (
    <>
      <div className="text-[#fbbf24] font-semibold text-sm mb-2 tracking-wider uppercase">
        Overview
      </div>
      <h1 className="text-4xl font-bold text-[#fafafa] tracking-tight mb-4">
        Introduction
      </h1>
      <p className="text-lg text-[#a3a3a3] mb-12">
        Welcome to AMM 101. By the end of this session, you will have built and deployed your own Automated Market Maker (AMM).
      </p>

      <h2 id="what-we-build" className="text-2xl font-semibold text-[#fafafa] mt-12 mb-4 scroll-mt-20">
        What We&apos;ll Build
      </h2>
      <p className="mb-4">
        We are going to build a minimal but complete{' '}
        <strong className="text-[#fafafa]">constant-product AMM</strong> that follows the classic{' '}
        <code className="text-sm bg-[#262626] px-1.5 py-0.5 rounded text-[#e5e5e5] font-mono">
          x * y = k
        </code>{' '}
        formula. This is the same invariant that powers Uniswap V2.
      </p>
      <p className="mb-4">
        The project is split into three bite-sized modules:
      </p>
      <ul className="list-disc pl-6 space-y-2 mb-4">
        <li>
          <strong className="text-[#fafafa]">Environment Setup</strong>, Pick your tools: Remix IDE in the browser, or Foundry on your local machine.
        </li>
        <li>
          <strong className="text-[#fafafa]">ERC20 Token</strong>, Write and deploy two custom ERC20 tokens. These will be the trading pair for our AMM.
        </li>
        <li>
          <strong className="text-[#fafafa]">AMM Pool</strong>, Code a pool contract that accepts the two tokens, maintains the invariant, and allows swaps.
        </li>
      </ul>


    </>
  )
}
