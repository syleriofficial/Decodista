import Link from "@/components/app-link";
import "./perplexity-usage.css";

export function PerplexityUsage() {
  return (
    <section className="ai-tools-profile-panel perplexity-usage" aria-labelledby="perplexity-usage-title">
      <span className="ai-tools-eyebrow">Perplexity Pro / Usage guide</span>
      <h2 id="perplexity-usage-title">Can I use Perplexity Computer with zero credits?</h2>

      <p><strong>Yes, if you’re on a paid individual Pro plan and have weekly Computer usage left.</strong> Open <a href="https://www.perplexity.ai/account/usage">Usage</a> and look under <strong>Included in Pro → Weekly limit</strong>. The percentage shows how much you have <strong>left</strong>. You’ll also see when it resets.</p>

      <p>If you just want to look something up, choose <strong>Home → Search</strong> (the magnifying glass). Search uses no Computer credits, even when you’ve exhausted your weekly allowance.</p>

      <p className="perplexity-refill"><strong>Before starting or resuming a Computer task, check Auto-refill on the Usage page.</strong> It’s off by default. If you’ve enabled it, Perplexity can charge your payment method for more credits before your balance reaches zero. Turn it off to avoid automatic credit purchases. Computer can still use credits you already have.</p>

      <h3 id="perplexity-usage-options">What happens if I continue?</h3>

      <p>Paid individual Pro includes weekly Computer usage. You don’t get a fixed batch of credits each month. A one-time bonus can expire even while your subscription stays active.</p>

      <table aria-labelledby="perplexity-usage-options">
        <thead>
          <tr><th scope="col">What you see</th><th scope="col">What happens next</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">0 credits and weekly usage left</th>
            <td>You can run Computer. Check the effort setting before you send the task.</td>
          </tr>
          <tr>
            <th scope="row">Weekly usage at 0% and credits left</th>
            <td>Watch for a notice in the session. Computer switches to credits automatically.</td>
          </tr>
          <tr>
            <th scope="row">Both empty and Auto-refill off</th>
            <td>The task pauses. Wait for the weekly reset or start a separate search.</td>
          </tr>
          <tr>
            <th scope="row">Both empty and Auto-refill on</th>
            <td>An automatic purchase can keep the task running if your spending limits allow it. Check the refill amount and monthly limit.</td>
          </tr>
          <tr>
            <th scope="row">Monthly Pro spending cap reached</th>
            <td>Check your billing cycle. The Pro credit purchase cap can pause active tasks even if the weekly reset is near.</td>
          </tr>
        </tbody>
      </table>

      <p>Can’t find <strong>Included in Pro</strong>? Check your <Link href="/ai-tools/pricing#plan-perplexity">plan details</Link> before relying on the weekly allowance. Perplexity excludes promotional and unpaid Pro accounts from this benefit. Max and Enterprise have different credit arrangements.</p>

      <h3>Is 30% enough to finish my task?</h3>

      <p>Suppose you have 0 credits and 30% of your weekly allowance left. You’re comparing the refund policies of three airlines.</p>

      <ul>
        <li><strong>Need the official policy for one airline?</strong> Use Search. Open the airline’s own page and check that the rule applies to your fare.</li>
        <li><strong>Need a comparison of three policy documents?</strong> You can ask Computer to build a table with a source for each rule. Check the quoted conditions against the originals before relying on the table.</li>
      </ul>

      <p>That 30% can’t tell you how many documents Computer will finish. <a href="https://www.perplexity.ai/help-center/en/articles/20260917-effort-mode-in-perplexity-computer">Light, Standard, High, Ultra and Custom</a> all work at zero credits while weekly usage remains. They share one allowance. Even one Ultra task can use it all. Choosing Light won’t set a hard spending limit.</p>

      <h3>Why am I being asked to buy credits for a simple question?</h3>

      <p>A follow-up inside a Computer task stays in Computer. To <a href="https://www.perplexity.ai/help-center/en/articles/13837784-what-is-computer">switch back to Search</a> on the web, copy any context you need, return to <strong>Home</strong>, select <strong>Search</strong> and send the question again. The original task can still appear in progress. Check it separately if you’re concerned about ongoing usage.</p>

      <p>On iPhone or iPad, tap the magnifying glass beside the input box on Home. In Comet, <strong>Work</strong> runs Computer. Choose <strong>Search</strong> for a lookup. <a href="https://www.perplexity.ai/help-center/en/articles/10352903-what-is-pro-search">Pro Search has its own limit</a>. If you reach it, basic search remains available.</p>

      <h3>When does my weekly allowance reset?</h3>

      <p>A new seven-day window begins when you first use the allowance after the previous window ends. Unused allowance expires.</p>

      <p>Say your window ends on Tuesday at 10 am. Nothing is running, and you next use Computer on Friday at 3 pm. Your next reset is the following Friday at 3 pm. A task still running at reset can start using the new allowance immediately.</p>

      <p><strong>The monthly Pro spending cap follows your billing cycle.</strong> If you’ve reached that cap, the weekly reset won’t clear it. Pro users can’t raise the cap. Check the start of your next billing cycle to see when the block lifts.</p>

      <h3>Where did my credits go?</h3>

      <ol>
        <li>Open <strong>Usage</strong> inside the task to check what it spent. Check the account’s session breakdown for background tasks and scheduled Automations.</li>
        <li>For missing bonus credits, open <strong>Usage → More details</strong> in a desktop browser and check <strong>Expires on</strong>.</li>
        <li>A low-balance email is a warning. Look for a purchase confirmation to identify an automatic refill. If a charge looks unfamiliar, go to <strong>Help → Contact Support</strong> with the charge date or task link.</li>
      </ol>

      <p className="perplexity-disclosure"><em>Desk research based on <a href="https://www.perplexity.ai/help-center/en/articles/13838041-how-credits-work-on-perplexity">Perplexity’s credits guide</a> and linked documentation, checked 1 January 2027. We didn’t run a paid task or test a charge. Temporary promotions may have separate rules.</em></p>
    </section>
  );
}
