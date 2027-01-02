import Link from "@/components/app-link";
import "./gamma-export.css";

export function GammaExport() {
  return (
    <section className="ai-tools-profile-panel gamma-export" aria-labelledby="gamma-export">
      <h2 id="gamma-export">Export Gamma presentations to PowerPoint or PDF</h2>

      <p>Gamma helps turn outlines, documents and data into presentations, web pages and other visual content. You can download a presentation as a PowerPoint file, PDF or PNG, even on the Free plan. </p>

      <p><strong>If “Made with Gamma” still appears after upgrading, check that the deck belongs to the paid workspace, then export it again.</strong> A previously downloaded file will keep its watermark. An extra subscription or more AI credits may not solve the problem.</p>

      <h4>Choose the right export format</h4>

      <div className="gamma-table-scroll" role="region" aria-label="Export format comparison" tabIndex={0}>
      <table>
      <caption>Export format comparison</caption>
      <thead><tr><th scope="col">Format</th><th scope="col">Best for</th><th scope="col">Check before sharing</th></tr></thead>
      <tbody>
      <tr><th scope="row">PowerPoint (.pptx)</th><td>Colleagues who need to edit slides</td><td>Fonts, chart labels, table editability and layout in PowerPoint</td></tr>
      <tr><th scope="row">PDF</th><td>A finished handout or offline presentation</td><td>Page breaks, clipped content and readability</td></tr>
      <tr><th scope="row">PNG</th><td>Individual graphics to insert elsewhere</td><td>Image resolution and readability at the intended size</td></tr>
      <tr><th scope="row">Google Slides</th><td>Collaborating in Google&#x27;s presentation editor</td><td>Font substitution, chart images and access to the destination file</td></tr>
      </tbody>
      </table>
      </div>

      <p>Gamma lists all four formats on its <a href="https://gamma.app/en/pricing">Free plan</a>. The export workflow below uses the desktop website. A paid workspace removes Gamma&#x27;s branding from supported exports and shared views. If you need a particular corporate slide template, test a small PPTX before building an entire deck.</p>

      <h4>How to download a Gamma presentation</h4>

      <ol>
      <li>Open the presentation on the Gamma website and inspect its <strong>Present Mode</strong>.</li>
      <li>Open <strong>Share &gt; Export</strong>. You can also reach <strong>Export</strong> using the three-dot menu at the top right.</li>
      <li>Choose <strong>All slides</strong> for the entire presentation, or <strong>Custom range</strong> for selected slides.</li>
      <li>Select the format, for example <strong>Export to PowerPoint</strong>, and wait for the download. For a longer export, Gamma may email a download link.</li>
      <li>Open the new file in its intended viewer. Check the slide count, text, images, tables, chart labels and branding.</li>
      </ol>

      <p>Gamma&#x27;s <a href="https://help.gamma.app/en/articles/8022861-what-s-the-easiest-way-to-export-my-gamma">export documentation</a> describes the export as based on the presentation view. Use the image-quality control only if the resulting file needs sharper images or a smaller download.</p>

      <h3 id="gamma-watermark">Gamma watermark still showing after upgrade?</h3>

      <p>Gamma&#x27;s <a href="https://help.gamma.app/en/articles/11047226-how-do-collaboration-and-sharing-settings-work-in-gamma">sharing guide</a> explains that branding depends on the plan of the workspace that contains the presentation at the time it is viewed or exported. Paid Plus, Pro, Ultra, Business and Enterprise workspaces remove the badge automatically. Existing Team workspaces do too, although Gamma no longer offers Team to new customers.</p>

      <h4>Diagnose the watermark</h4>

      <div className="gamma-table-scroll" role="region" aria-label="Watermark troubleshooting" tabIndex={0}>
      <table>
      <caption>Watermark troubleshooting</caption>
      <thead><tr><th scope="col">What you see</th><th scope="col">Likely explanation</th><th scope="col">Next step</th></tr></thead>
      <tbody>
      <tr><th scope="row">Badge on a PDF or PPTX downloaded before upgrading</th><td>You are opening the old file</td><td>Export again from the paid workspace and open the new file.</td></tr>
      <tr><th scope="row">Badge on a fresh export while you pay for Gamma</th><td>The deck may belong to a different, free workspace</td><td>Check the deck&#x27;s actual workspace and its subscription.</td></tr>
      <tr><th scope="row">Badge on a shared link after upgrading</th><td>The originating workspace or displayed view may still be incorrect</td><td>Confirm the plan, refresh the page and check the intended recipient&#x27;s view.</td></tr>
      <tr><th scope="row">Badge on new exports after the paid period ends</th><td>The workspace has returned to Free</td><td>Decide whether a branded export meets your needs. Old unbranded downloads remain unchanged.</td></tr>
      </tbody>
      </table>
      </div>

      <p>Check <strong>Settings &gt; Manage Subscription</strong> for the subscription status of the relevant workspace before paying again. A cancelled plan retains paid branding benefits until the current billing period ends. On Free, the badge-hiding control opens an upgrade prompt. It does not remove branding on its own.</p>

      <h4>If the deck belongs to another workspace</h4>

      <p>Only do this when you belong to both workspaces and have permission to copy the material.</p>

      <ol>
      <li>On the dashboard, find the original presentation and open its three-dot menu.</li>
      <li>Select <strong>Duplicate...</strong>.</li>
      <li>Enable <strong>Copy to another workspace</strong> and choose the paid workspace.</li>
      <li>Select <strong>Duplicate to selected workspace</strong>.</li>
      <li>Confirm the copy is in the right workspace and review its access permissions. Then export the copy.</li>
      </ol>

      <p>The original stays in place. Workspace members and sharing policies can differ, so do not transfer confidential employer, student or client material without authorization. If the subscription is active in the correct workspace but a fresh file still contains the badge, contact Gamma support before paying for another plan.</p>

      <h3>Fix common PowerPoint and PDF export problems</h3>

      <ul>
      <li><strong>Clipped content or shifted slides:</strong> Look for Gamma&#x27;s overflow warning in the export menu. Resolve the affected slides by reducing text, resizing images or adjusting layout. On fixed-format exports, try the <strong>Zoom to fit</strong> option. Fluid PDF or PNG slides are not affected by that setting.</li>
      <li><strong>Tables that need editing:</strong> Gamma exports tables as editable PowerPoint tables by default. Keep <strong>Editable tables</strong> enabled. Images, some visual elements and charts imported from Google Sheets may remain static. Refresh linked chart data in Gamma before exporting.</li>
      <li><strong>Fonts or styling look different:</strong> Open the PPTX in PowerPoint first. Google Slides can substitute fonts from an uploaded PPTX. Use the export menu&#x27;s font-install option if appropriate and check your organization&#x27;s font licensing. A Gamma export does not include a populated slide master, so it may be unsuitable as a ready-to-use corporate template.</li>
      <li><strong>Download fails:</strong> Check whether a download link has arrived by email. Retry from a desktop browser. For a long or image-heavy deck, export smaller ranges or reduce image sizes on an authorized copy. If an error persists, use <a href="https://help.gamma.app/en/articles/15939201-why-doesn-t-my-exported-pdf-or-powerpoint-match-what-i-see-in-gamma">Gamma&#x27;s official troubleshooting guide</a>.</li>
      </ul>

      <h4>Do I need to pay or use AI credits to export?</h4>

      <p>Ordinary PDF, PowerPoint and PNG downloads and manual edits do not use AI credits, according to <a href="https://help.gamma.app/en/articles/7834324-how-do-credits-work-in-gamma">Gamma&#x27;s credit documentation</a>. New Free users receive 400 initial credits without automatic replenishment. Paid plan credits refill monthly and can accumulate to twice the monthly allocation. AI-assisted revisions can consume more credits.</p>

      <p>Use Free if the included branding and features meet your needs. If an unbranded standard export is required, check the <a href="https://gamma.app/en/pricing">current plans</a> for the applicable paid option, regional cost, renewal terms and taxes.</p>

      <p><strong>Before uploading a real document:</strong> Check Gamma&#x27;s <a href="https://help.gamma.app/en/articles/12281928-does-gamma-use-my-content-to-train-its-ai-features">data controls</a>. Individual workspaces allow model training by default with an opt-out. Gamma says Team, Business and Enterprise workspace content is excluded from training. Keep sharing permissions, rights to uploaded content and factual accuracy in mind even when training is disabled.</p>

      <h3>Frequently asked questions</h3>

      <h4>Can I remove the Gamma watermark by changing the old file&#x27;s subscription status?</h4>

      <p>No. Export a new copy from the eligible workspace. Upgrading cannot modify a previously saved PDF or PowerPoint file.</p>

      <h4>Can I print a personal copy without the badge?</h4>

      <p>Gamma describes browser printing from your own signed-in editor as badge-free for personal printing. Use your browser&#x27;s print command (Ctrl+P or Cmd+P). It does not produce an editable PowerPoint file.</p>

      <h4>Why can&#x27;t I export a presentation that someone shared with me?</h4>

      <p>View-only access does not allow export. Ask the owner for the needed file or permission. Duplicate only if the owner and applicable workspace policies allow it.</p>

      <h4>Can I export a Gamma document directly to Word?</h4>

      <p>Gamma&#x27;s export documentation does not list native DOCX export on any plan. If Word is essential, retain your original editable document. Avoid uploading sensitive content to unknown conversion sites.</p>

      <h4>Can I export on my phone?</h4>

      <p>Mobile export availability and features vary. The documented mobile app exports the whole deck, lacks Google Slides export and cannot export PPTX decks with more than 150 slides. Gamma&#x27;s help specifically points users in the US and Canada to its mobile app. Use the desktop site for selected slide ranges, larger decks and more reliable export options.</p>

      <p className="gamma-research-note"><em>Research note: This guide is based on Gamma&#x27;s official documentation, checked 2 January 2027. Decodista has not tested exports in a signed-in Gamma workspace.</em></p>

      <p>Related: <Link href="/ai-tools">AI Tools directory</Link> · <Link href="/ai-tools/pricing#plan-gamma">AI Tools pricing comparison</Link></p>
    </section>
  );
}
