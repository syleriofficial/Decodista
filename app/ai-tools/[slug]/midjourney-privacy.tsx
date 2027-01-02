import Link from "@/components/app-link";
import "./midjourney-privacy.css";

export const midjourneyPrivacyMetadata = {
  title: "Midjourney Plans and How to Make Old Images Private",
  description: "Find older Midjourney images, change their visibility in batches and check what stays public in Trash, on your profile or in Discord.",
};

export function MidjourneyPrivacy() {
  return (
    <section className="ai-tools-profile-panel midjourney-privacy" aria-labelledby="midjourney-image-privacy">
      <h2 id="midjourney-image-privacy">How to make old Midjourney images private</h2>
      <p>You’ll need a Pro or Mega plan to change the visibility of older public images on Midjourney’s website, including ones made on Basic or Standard. If you moved a picture to Trash, start by finding it again.</p>

      <table>
        <caption>Where to find older creations before changing their visibility</caption>
        <thead>
          <tr><th scope="col">Where you last saw the image</th><th scope="col">Where to look now</th></tr>
        </thead>
        <tbody>
          <tr><th scope="row">In your regular gallery</th><td>Open <strong>Organize</strong> and filter by <strong>Published</strong> to find public images. Search using part of your original prompt if needed.</td></tr>
          <tr><th scope="row">In a folder you cleared out</th><td>Go back to the main <strong>Organize</strong> page. If you only trashed the image inside a folder, it stays in the main gallery.</td></tr>
          <tr><th scope="row">In the main Trash</th><td>In <strong>Create</strong> or <strong>Organize</strong>, open <strong>Filters</strong> and choose <strong>Trash</strong>. The same image may still appear in a folder.</td></tr>
        </tbody>
      </table>

      <p className="midjourney-warning"><strong>Trash doesn’t make a public image private.</strong> People may still find it in Explore or ratings, or open it using its link or job ID. <a href="https://docs.midjourney.com/hc/en-us/articles/33329462451469-Organizing-Your-Creations">See how Midjourney handles Trash and folders.</a></p>

      <ol>
        <li><strong>For one image,</strong> open it in <strong>Create</strong> or <strong>Organize</strong>. Use the options button beside the prompt and change the image’s visibility to private.</li>
        <li><strong>For a batch,</strong> hold Shift and click each item in <strong>Organize</strong>. Check the selection count at the bottom. Open the bulk actions menu (<strong>More</strong> or the three dots) and change the selected items to private.</li>
        <li><strong>Check your work.</strong> Clear other filters, then select <strong>Published</strong> again and look for the same images. Check <strong>Trash</strong> separately if you used it. If a trashed image’s visibility control is unavailable, restore it using <strong>Remove from trash</strong>, change its visibility and verify it. A missing thumbnail alone can’t confirm privacy.</li>
      </ol>
      <p><a href="https://docs.midjourney.com/hc/en-us/articles/32019750070669-Stealth-Mode">See the official single-image and batch controls.</a> The provider is updating its website layout. The exact menu appearance may differ.</p>

      <p className="midjourney-warning"><strong>Before featuring an image on your profile,</strong> check the entire grid it came from. Selecting a private creation as your profile picture, banner or Spotlight makes the other results in that grid public too. <a href="https://docs.midjourney.com/hc/en-us/articles/41117938447629-Profiles">Read Midjourney’s profile rules.</a></p>

      <h3>What happens to new images or a cancelled plan?</h3>
      <p>For future prompts, open settings in the <strong>Imagine</strong> bar and turn on Stealth. For a single prompt, add <code>--stealth</code> at the end. Website and Discord settings sync, so check the mode before you create. Images you’ve already made private stay private on the website if you downgrade or cancel. <a href="https://docs.midjourney.com/hc/en-us/articles/32019750070669-Stealth-Mode">See the Stealth settings.</a></p>
      <p><strong>A Discord direct message alone won’t hide an image on Midjourney’s website.</strong> People in a shared Discord channel can see what you generate there even with Stealth on. Use Stealth on the web <strong>Create</strong> page or in a direct message to the bot to avoid posting in a shared channel. Changing visibility can’t recall copies people have already saved. <a href="https://docs.midjourney.com/hc/en-us/articles/28014645615373-Keeping-Your-Creations-Private">Check how visibility works in Discord.</a></p>

      <h3>Before you pay or upload client work</h3>
      <p>If the pictures are already private and you only want them to stay that way, you don’t need to renew for that reason alone. To change older public images, Pro is the lowest eligible tier. <Link href="/ai-tools/pricing#plan-midjourney">Compare the plans and billing periods.</Link></p>
      <p>Check that you have permission to upload the material first. Public work can be remixed. Stealth controls who sees your work on the site. It doesn’t promise exclusion from model training. Midjourney’s <a href="https://docs.midjourney.com/hc/en-us/articles/51097586555149-Public-Summary-V9">V9 training disclosure</a> reports using text and image interactions for training. It doesn’t tell you whether any particular image was used. <a href="https://docs.midjourney.com/hc/en-us/articles/32083055291277-Terms-of-Service">Review its terms</a> before uploading confidential work.</p>
      <p className="midjourney-disclosure"><em>Based on provider documentation, checked 2 January 2027. DECODISTA has not tested these controls in a paid account.</em></p>
    </section>
  );
}
