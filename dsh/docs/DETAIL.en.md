# myTouTiao

Put Toutiao's live recommendations inside DSH and read them through one Agent workflow: the feed and covers on the right, the original story and notes on the left.

## Open the workspace

After installing and enabling the plugin, click **myTouTiao** in the DSH left plugin menu. The workspace reads the local sign-in state and fetches the live recommendations once.

- The **right pane** lists stories in the official Toutiao recommendation order.
- The **left pane** is the Agent workbench: this round's goal, processing steps, and the currently expanded story.

## Sign in to Toutiao

1. Click the sign-in status button in the top-right corner, or "Sign in" in the banner on the right.
2. Click "Open Toutiao sign-in" in the dialog.
3. The plugin opens a dedicated Chrome / Edge window on the official Toutiao site.
4. Complete sign-in normally in that window.
5. Once a login cookie appears, the plugin saves the full cookie jar, reads your nickname, avatar and user ID, then closes the sign-in window. The dialog shows the avatar, account details and how many cookies were stored.

The guest feed works without signing in. After sign-in, feed requests carry your account cookies. If a request with account cookies fails, the list falls back to the guest feed and says so on the right.

After sign-in, the account button in the top-right corner becomes your Toutiao avatar. The top bar order is auto refresh, manual refresh, account, settings. The account dialog shows your avatar, nickname, user ID, following count and cookie details, with “Sign in again” and “Log out” actions.

## Read the feed and expand a story

- Click any story on the right. The left pane expands its cover, title, source, trending time, type, comments, abstract, tags and the original body.
- The trash icon to the right of the send arrow at the bottom of the composer clears the current story, original text and notes without touching the right-side feed; it stays visible while the Agent area scrolls.
- The original body and inline images are rendered directly in the left pane; no browser jump is needed. "Open original" remains as a fallback.
- Double-click the detail cover or an inline image to open a full-screen lightbox; press `Esc` or click the backdrop to close it.
- Video items show an HTML5 player directly in the left pane, so they play and seek inside DSH; the Host proxies the official VOD stream.
- List covers are resolved by the Host from signed article images. If that fails, the author avatar is used; if that also fails, a source-initial tile is shown.
- The selected story is marked on the right. If a refresh removes it from the latest list, the left pane keeps it and marks it as no longer in the latest list.
- Scrolling to the bottom loads the next page and appends it without replacing what is already loaded. "Refresh" manually replaces the first page; with "Auto refresh" on, new items are merged in every 60 seconds while the page is visible.
- When the recommendation feed has fewer than 10 items, the plugin tops it up from the official hot channel and labels the list "with hot-channel top-up".

## Read and reply to comments

- After selecting a story, click the "Comments N" button in the detail action row to open the comment sheet.
- The top of the sheet has a "Write a comment" editor for posting a top-level comment on the article.
- The sheet shows the total count and top-level comments, with a button to load more.
- Every comment has a "Reply" action. Comments with replies show "View N replies"; expand them to read replies and reply to a specific reply.
- Replies are submitted with the locally saved Toutiao sign-in. Without sign-in, comments are read-only and the reply action prompts you to sign in.
- Errors returned by Toutiao (for example "内容不符合规定") are shown below the reply editor.

## Settings

The gear button in the workspace, or **myTouTiao** in DSH settings, opens the same settings:

- **Entry placement**: left plugin menu / settings only / show in both (default). Choosing left-menu-only removes the settings page from DSH settings; the workspace gear can always reopen it.
- **List covers**: large / medium / small / hidden.
- **Original images**: show directly / click to expand / hidden. "Click to expand" places a compact "Show image" row at each image's original position; clicking loads that image below and changes the row to "Hide image", so it can be collapsed again. There is no top-level bulk control.
- **Hidden original images**: choosing "Do not show" removes body images and also hides the large title cover on the left.
- **Original image size**: large / medium / small.
- **Content types**: check Text / Images / Video to show only those types; unchecking all shows a filter-empty state. The official feed exposes articles, micro posts and videos; ads are filtered, and there is no separate audio or live type.
- **Reading typography**: story title size and body text size can each be small / medium / large; the title defaults to Small and the body to Medium.
- **Detail cover / feed abstract**: independently toggleable.
- **Auto refresh / interval**: toggle auto refresh and choose 30 seconds / 60 seconds / 2 minutes / 5 minutes.
- **Restore defaults**: restore default entry, content-type, image, typography and refresh preferences without touching sign-in.

Settings are saved automatically in local `localStorage` under `dsh-my-toutiao:v1`.

## Ask the Agent

At the bottom of the expanded story:

- Click "Interpret with Agent" to stream an answer from the current DSH default model.
- Use "One-line summary", "Why it matters" or "Key facts", or ask your own question in the composer.
- Stop a running answer; copy or retry it when finished.
- Notes apply only to the selected story. No DSH conversation is created, switched or written to.

If no model is available, choose a default model in DSH model settings first.

## Sign-in state and privacy

- Login cookies stay on this machine at `~/.dsh/my-toutiao/account.json`; the browser UI never receives their values.
- The sign-in window uses a temporary browser profile that is removed afterwards. The plugin never reads your password.
- "Log out" removes only the plugin's saved cookies and cached profile. It does not sign you out of Toutiao in your own browser.
- Feed requests go only to the official Toutiao site; cover images come from Toutiao/ByteDance image hosts; reading comments and posting replies also access Toutiao, and a reply is sent only when you submit it.
- Interpretation sends the selected story's title, abstract, source, URL and metadata to the DSH default model. Do not put sensitive content into your question.

## Known limits

- Toutiao controls the recommendation endpoint; it may change or ask for verification. Failures are shown explicitly.
- The original text comes from the Toutiao mobile article page. Platform changes, captcha or endpoint changes can make it unavailable; the left pane then shows a clear error with retry and "Open original" actions.
- The plugin does not post, like or follow; comments support top-level comments and replies to existing comments.
- The sign-in window needs Chrome or Edge. Set `TOUTIAO_LOGIN_BROWSER` to choose a browser executable.
