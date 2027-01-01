import Link from "@/components/app-link";
import "./elevenlabs-voiceovers.css";

export function ElevenLabsVoiceovers() {
  return (
    <section className="ai-tools-profile-panel elevenlabs-voiceovers" aria-labelledby="elevenlabs-cancellation">
      <span className="ai-tools-eyebrow">ElevenLabs / Voiceover rights</span>
      <h2 id="elevenlabs-cancellation">Can I still use ElevenLabs audio after I cancel?</h2>

      <p><strong>Yes, for a voiceover you generated during a paid subscription using an eligible, non-beta feature, provided you have the necessary rights.</strong> ElevenLabs says you can keep using that recording commercially after the subscription ends. You can even publish it for the first time later.</p>

      <p className="elevenlabs-save"><strong>Save the audio before your plan ends.</strong> ElevenLabs <a href="https://elevenlabs.io/docs/help-center/account/general/what-happens-to-my-content-after-my-subscription-ends">doesn’t promise to keep your files available on Free</a>. You could still have permission to use a recording and no longer have a copy to use.</p>

      <p>For each part of your voiceover, check <strong>when you generated the audio</strong>. Downloading an old recording today or exporting the whole video again won’t change which plan covered the original speech.</p>

      <h3 id="elevenlabs-recordings">Which recordings can you keep using?</h3>

      <table aria-labelledby="elevenlabs-recordings">
        <thead>
          <tr><th scope="col">How you made the voiceover</th><th scope="col">What to do before a commercial release</th></tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">On Free, then upgraded</th>
            <td>Record it again with an eligible paid feature or use your own narration. Paying later doesn’t cover the old audio.</td>
          </tr>
          <tr>
            <th scope="row">On a paid plan, then cancelled</th>
            <td>Keep the eligible recording. Save the file and the records showing when and how you made it.</td>
          </tr>
          <tr>
            <th scope="row">After requesting cancellation, while paid access was still active</th>
            <td>Check the effective end date. A recording made during the remaining paid period follows the paid-plan rules.</td>
          </tr>
          <tr>
            <th scope="row">On Free after the paid plan ended</th>
            <td>Replace that recording, even if it’s just one corrected word in an otherwise eligible track.</td>
          </tr>
          <tr>
            <th scope="row">With a Beta Service on any plan</th>
            <td>Keep it out of commercial releases and production use. <a href="https://elevenlabs.io/bsa">ElevenLabs’ beta rules</a> apply even if you paid.</td>
          </tr>
        </tbody>
      </table>

      <p>These are the <a href="https://elevenlabs.io/docs/help-center/legal/can-i-publish-the-content-i-generate-on-the-platform">standard publishing rules for speech</a>. Check the rights to your script and permission to use the voice. If you have a separate agreement, check its terms, including attribution. <a href="https://elevenlabs.io/music-terms">Eleven Music</a> has different rules for plan changes.</p>

      <h3>What if only one line was recorded on Free?</h3>

      <p>Suppose you made a tutorial on a paid plan. After switching back to Free, you corrected the price in the introduction. A sponsor now wants to run the video as an ad.</p>

      <p>You can keep the eligible paid narration. Replace the price correction with your own voice or a newly generated, eligible recording. If the old track is still underneath the replacement, mute it in the edit. Export a fresh copy and listen around the edit point. <strong>You only need to redo the affected line</strong> if the rest of the narration is cleared and you can isolate that line.</p>

      <h3>Three things to save before your paid plan ends</h3>

      <ol>
        <li><strong>The final audio and any lines you might edit later.</strong> On the web, open <strong>Text to Speech → History</strong> in the right panel. On a narrow screen, look for the history icon above <strong>Generate speech</strong>. Use the <a href="https://elevenlabs.io/docs/help-center/product/core-capabilities/text-to-speech/how-do-i-download-generated-files-from-text-to-speech">download icon</a> beside the recording. Play each saved file locally to make sure you kept the right version.</li>
        <li><strong>Your receipt and paid-through date.</strong> For a web purchase, go to <strong>Subscription → Billing → View invoices</strong>. Open the relevant invoice to <a href="https://elevenlabs.io/docs/overview/administration/billing">download the PDF or receipt</a>. Keep the cancellation confirmation too. If you paid through an app store, use its purchase record.</li>
        <li><strong>A note linking each file to your edit.</strong> A receipt alone can’t tell you which recording ended up in the video. Record the generation date, plan, voice permission, feature and timecode. If you can’t verify a clip, set it aside until you can confirm its origin or replace it.</li>
      </ol>

      <p>Here’s a sample note you can adapt for your project.</p>

      <blockquote>
        <p><strong>00:18–00:23 · intro-price-v2.wav</strong></p>
        <p>Generated 12 December 2026 on Starter using standard Text to Speech. Voice permission and December receipt saved with the project. Replaces the Free version at 00:18.</p>
      </blockquote>

      <p><strong>Already cancelled?</strong> If you can still see the track in <a href="https://elevenlabs.io/docs/help-center/website/can-i-access-the-files-i-generated-in-the-past">your history</a>, download it now. If it’s missing, check your original project folder, backups and previous exports before spending money. Don’t assume that paying again will restore a missing file.</p>

      <h3>Where do I cancel ElevenLabs?</h3>

      <p>Check who issued the receipt. That determines where to stop renewal, even if you now use a different device.</p>

      <p><strong>Before you confirm</strong>, check your remaining subscription credits. Under the standard web plan, unused subscription credits expire when the paid billing cycle ends. Finish any necessary edits and save the files before that date.</p>

      <ul>
        <li><strong>ElevenLabs website.</strong> Open your profile and choose <strong>Subscription → Billing</strong>. Under <strong>Modify Plan</strong>, select <strong>Cancel Plan → Proceed → Cancel Subscription</strong>. Check for confirmation that cancellation is scheduled and note the end date. <a href="https://elevenlabs.io/docs/help-center/account/cancellation-refunds/how-do-i-cancel-my-subscription">ElevenLabs’ web instructions</a> also explain how to resume before that date.</li>
        <li><strong>Apple App Store.</strong> On an iPhone, open <strong>Settings → your name → Subscriptions → ElevenLabs</strong> and tap <strong>Cancel Subscription</strong>. If you see a red expiration message or no cancel button, <a href="https://support.apple.com/en-us/118428">Apple’s illustrated guide</a> says it’s already cancelled.</li>
        <li><strong>Google Play.</strong> Open the subscriptions page in Google Play with the account that paid. <a href="https://support.google.com/googleplay/answer/7018481?hl=en">Google’s instructions</a> show where to find it. Select ElevenLabs, tap <strong>Cancel subscription</strong> and follow the prompts.</li>
      </ul>

      <p><strong>Deleting your ElevenLabs account won’t cancel an Apple or Google Play subscription.</strong> <a href="https://elevenlabs.io/docs/help-center/product/mobile-apps/elevenlabs-for-ios-and-android/managing-your-elevenlabs-subscription-mobile-app-vs-website">ElevenLabs directs mobile purchasers to the store that billed them</a>. Keep the store confirmation.</p>

      <h3>Can I give ElevenLabs credit instead of paying?</h3>

      <p>Attribution alone won’t clear a free voiceover for a sponsored video. For noncommercial publication of ordinary speech made on Free or while signed out, ElevenLabs asks for <strong>elevenlabs.io</strong> or <strong>11.ai</strong> in the title. Putting it only in the description misses that requirement.</p>

      <p>If you’re planning another recording, <Link href="/ai-tools/pricing#plan-elevenlabs">check the current plan options on Decodista</Link> or <Link href="/ai-tools/compare?first=elevenlabs&amp;second=murf-ai">compare ElevenLabs with Murf</Link>. Confirm the intended use with the provider before paying. A speech license doesn’t guarantee approval for monetization on a video platform.</p>

      <p className="elevenlabs-disclosure"><em>Checked 1 January 2027 against provider documentation. The editing example is illustrative. DECODISTA did not test generation, billing or cancellation with a signed-in account.</em></p>
    </section>
  );
}
