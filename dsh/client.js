(() => {
  // src/client/react.js
  var React = null;
  function setReact(next) {
    React = next;
  }

  // src/client/copy.js
  var COPY = {
    zh: {
      brand: "myTouTiao",
      brandSub: "\u5B9E\u65F6\u63A8\u8350\u5DE5\u4F5C\u53F0",
      navLabel: "myTouTiao",
      autoOn: "\u81EA\u52A8\u5237\u65B0",
      autoOff: "\u624B\u52A8\u5237\u65B0",
      autoAria: "\u81EA\u52A8\u5237\u65B0\u63A8\u8350\uFF08{seconds} \u79D2\uFF09",
      refresh: "\u5237\u65B0",
      refreshAria: "\u5237\u65B0\u5B9E\u65F6\u63A8\u8350",
      accountGuest: "\u672A\u767B\u5F55",
      accountLogged: "\u5DF2\u767B\u5F55",
      accountAria: "\u4ECA\u65E5\u5934\u6761\u767B\u5F55\u72B6\u6001",
      settingsNavLabel: "myTouTiao",
      settingsOpenAria: "\u6253\u5F00 myTouTiao \u8BBE\u7F6E",
      settingsButton: "\u8BBE\u7F6E",
      settingsTitle: "myTouTiao \u8BBE\u7F6E",
      settingsDesc: "\u5165\u53E3\u3001\u56FE\u7247\u663E\u793A\u3001\u81EA\u52A8\u5237\u65B0\u7B49\u504F\u597D\u53EA\u4FDD\u5B58\u5728\u672C\u673A\uFF0C\u4FEE\u6539\u540E\u7ACB\u5373\u751F\u6548\u3002",
      settingsAutoSave: "\u8BBE\u7F6E\u81EA\u52A8\u4FDD\u5B58",
      settingsOpenWorkspace: "\u6253\u5F00\u5DE5\u4F5C\u53F0",
      settingsEntryTitle: "\u5165\u53E3\u4F4D\u7F6E",
      settingsEntryImmediate: "\u5207\u6362\u540E\u7ACB\u5373\u751F\u6548",
      settingsEntrySidebar: "\u5DE6\u4FA7\u63D2\u4EF6\u83DC\u5355",
      settingsEntrySidebarDesc: "\u548C\u300C\u63D2\u4EF6\u300D\u300C\u63D2\u4EF6\u5E02\u573A\u300D\u5E76\u6392\uFF0C\u70B9\u51FB\u8FDB\u5165\u5DE5\u4F5C\u53F0\u3002",
      settingsEntrySettings: "\u4EC5\u8BBE\u7F6E\u9875",
      settingsEntrySettingsDesc: "\u53EA\u5728 DSH \u8BBE\u7F6E\u91CC\u51FA\u73B0\uFF0C\u5DE6\u4FA7\u83DC\u5355\u4FDD\u6301\u7B80\u6D01\u3002",
      settingsEntryBoth: "\u4E24\u5904\u90FD\u663E\u793A",
      settingsEntryBothDesc: "\u5DE6\u4FA7\u548C\u8BBE\u7F6E\u91CC\u90FD\u80FD\u8FDB\u5165\uFF0C\u968F\u65F6\u53EF\u4EE5\u6539\u3002",
      settingsEntryDefault: "\u9ED8\u8BA4",
      settingsEntryHint: "\u9009\u62E9\u201C\u4EC5\u5DE6\u4FA7\u201D\u540E\uFF0C\u672C\u8BBE\u7F6E\u9875\u4F1A\u4ECE DSH \u8BBE\u7F6E\u4E2D\u6536\u8D77\uFF1B\u53EF\u5728\u5DE5\u4F5C\u53F0\u53F3\u4E0A\u89D2\u7684\u9F7F\u8F6E\u91CD\u65B0\u6253\u5F00\u3002",
      settingsImagesTitle: "\u56FE\u7247\u663E\u793A",
      settingsListImageTitle: "\u5217\u8868\u5C01\u9762",
      settingsListImageHint: "\u53F3\u4FA7\u65B0\u95FB\u5217\u8868\u7F29\u7565\u56FE\u7684\u5C3A\u5BF8\uFF0C\u6216\u5B8C\u5168\u4E0D\u663E\u793A\u3002",
      settingsArticleImageTitle: "\u6B63\u6587\u56FE\u7247",
      settingsArticleImageHint: "\u539F\u6587\u6B63\u6587\u91CC\u7684\u914D\u56FE\u5982\u4F55\u51FA\u73B0\uFF1B\u9009\u201C\u70B9\u51FB\u5C55\u5F00\u201D\u65F6\uFF0C\u5728\u6BCF\u5F20\u56FE\u6240\u5728\u4F4D\u7F6E\u5355\u72EC\u5C55\u5F00\u3002",
      settingsArticleImageVisible: "\u76F4\u63A5\u663E\u793A",
      settingsArticleImageCollapsed: "\u70B9\u51FB\u5C55\u5F00",
      settingsArticleImageHidden: "\u4E0D\u663E\u793A",
      settingsArticleImageSizeTitle: "\u6B63\u6587\u56FE\u7247\u5C3A\u5BF8",
      settingsArticleImageSizeHint: "\u76F4\u63A5\u663E\u793A\u6216\u70B9\u51FB\u5C55\u5F00\u540E\uFF0C\u6B63\u6587\u914D\u56FE\u7684\u5BBD\u5EA6\u3002",
      settingsImageLarge: "\u5927\u56FE",
      settingsImageMedium: "\u4E2D\u56FE",
      settingsImageSmall: "\u5C0F\u56FE",
      settingsImageHidden: "\u4E0D\u663E\u793A",
      settingsDetailCoverTitle: "\u8BE6\u60C5\u9875\u5C01\u9762",
      settingsDetailCoverHint: "\u5728\u5DE6\u4FA7\u65B0\u95FB\u6807\u9898\u4E0B\u65B9\u663E\u793A\u5927\u5C01\u9762\u3002",
      settingsShowAbstractTitle: "\u663E\u793A\u63A8\u8350\u6458\u8981",
      settingsShowAbstractHint: "\u5728\u539F\u6587\u4E0A\u65B9\u663E\u793A\u63A8\u8350\u6D41\u63D0\u4F9B\u7684\u6458\u8981\u3002",
      settingsContentTitle: "\u5185\u5BB9\u5206\u7C7B",
      settingsContentHint: "\u53EA\u663E\u793A\u5DF2\u52FE\u9009\u7684\u7C7B\u578B\uFF1B\u53D6\u6D88\u5168\u90E8\u52FE\u9009\u65F6\u5217\u8868\u4E3A\u7A7A\u3002",
      settingsContentText: "\u6587\u672C",
      settingsContentTextHint: "\u7EAF\u6587\u5B57\u6587\u7AE0\u548C\u5FAE\u5934\u6761\u3002",
      settingsContentImage: "\u56FE\u7247",
      settingsContentImageHint: "\u5E26\u914D\u56FE\u7684\u6587\u7AE0\u548C\u5FAE\u5934\u6761\u3002",
      settingsContentVideo: "\u89C6\u9891",
      settingsContentVideoHint: "\u53EF\u5728 DSH \u5185\u64AD\u653E\u7684\u89C6\u9891\u3002",
      settingsReadingTitle: "\u9605\u8BFB\u5B57\u4F53",
      settingsTitleSizeTitle: "\u6B63\u6587\u6807\u9898\u5B57\u53F7",
      settingsTitleSizeHint: "\u5DE6\u4FA7\u65B0\u95FB\u6807\u9898\u7684\u5B57\u53F7\uFF0C\u9ED8\u8BA4\u201C\u5C0F\u201D\u3002",
      settingsBodySizeTitle: "\u6B63\u6587\u5185\u5BB9\u5B57\u53F7",
      settingsBodySizeHint: "\u539F\u6587\u6BB5\u843D\u548C\u6458\u8981\u7684\u5B57\u53F7\u3002",
      settingsFontSmall: "\u5C0F",
      settingsFontMedium: "\u4E2D",
      settingsFontLarge: "\u5927",
      settingsRefreshTitle: "\u5237\u65B0",
      settingsRefreshHint: "\u63A8\u8350\u6D41\u7684\u81EA\u52A8\u5237\u65B0\u884C\u4E3A\u3002",
      settingsAutoRefreshTitle: "\u81EA\u52A8\u5237\u65B0",
      settingsAutoRefreshHint: "\u5DE5\u4F5C\u53F0\u53EF\u89C1\u65F6\u5B9A\u65F6\u5237\u65B0\u63A8\u8350\u3002",
      settingsRefreshIntervalTitle: "\u5237\u65B0\u95F4\u9694",
      settingsRefreshIntervalHint: "\u81EA\u52A8\u5237\u65B0\u63A8\u8350\u7684\u9891\u7387\u3002",
      settingsSeconds: "{n} \u79D2",
      settingsReset: "\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E",
      settingsResetTitle: "\u91CD\u7F6E",
      settingsResetHint: "\u6062\u590D\u5165\u53E3\u3001\u56FE\u7247\u548C\u5237\u65B0\u7684\u9ED8\u8BA4\u503C\uFF1B\u4E0D\u4F1A\u9000\u51FA\u767B\u5F55\u3002",
      articleImagesExpand: "\u5C55\u5F00\u6B63\u6587\u56FE\u7247\uFF08{count} \u5F20\uFF09",
      articleImagesCollapse: "\u6536\u8D77\u6B63\u6587\u56FE\u7247",
      articleImageExpand: "\u5C55\u5F00\u56FE\u7247",
      articleImageCollapse: "\u6536\u8D77\u56FE\u7247",
      articleImagesHidden: "\u6B63\u6587\u56FE\u7247\u5DF2\u9690\u85CF\uFF0C\u53EF\u5728\u8BBE\u7F6E\u4E2D\u6539\u4E3A\u201C\u76F4\u63A5\u663E\u793A\u201D\u6216\u201C\u70B9\u51FB\u5C55\u5F00\u201D\u3002",
      imageZoomHint: "\u53CC\u51FB\u653E\u5927\u67E5\u770B",
      imagePreviewAria: "\u56FE\u7247\u653E\u5927\u9884\u89C8",
      imageCloseAria: "\u5173\u95ED\u56FE\u7247\u9884\u89C8",
      clearAgent: "\u6E05\u7A7A",
      clearAgentAria: "\u6E05\u7A7A Agent \u5185\u5BB9",
      detailComments: "\u8BC4\u8BBA {count}",
      commentsTitle: "\u8BC4\u8BBA",
      commentsCount: "{count} \u6761\u8BC4\u8BBA",
      commentsOpenAria: "\u67E5\u770B\u8BC4\u8BBA",
      commentsCloseAria: "\u5173\u95ED\u8BC4\u8BBA",
      commentsLoading: "\u6B63\u5728\u52A0\u8F7D\u8BC4\u8BBA\u2026",
      commentsWriteTitle: "\u5199\u8BC4\u8BBA",
      commentsWritePlaceholder: "\u8BF4\u8BF4\u4F60\u5BF9\u8FD9\u7BC7\u6587\u7AE0\u7684\u770B\u6CD5\u2026",
      commentsSubmit: "\u53D1\u8868\u8BC4\u8BBA",
      commentsPosting: "\u6B63\u5728\u53D1\u5E03\u2026",
      commentsPostSuccess: "\u8BC4\u8BBA\u5DF2\u53D1\u5E03",
      commentsPostError: "\u8BC4\u8BBA\u53D1\u5E03\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      commentsEmpty: "\u8FD8\u6CA1\u6709\u8BC4\u8BBA\uFF0C\u6765\u5199\u7B2C\u4E00\u6761\u5427\u3002",
      commentsError: "\u8BC4\u8BBA\u52A0\u8F7D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      commentsRetry: "\u91CD\u65B0\u52A0\u8F7D\u8BC4\u8BBA",
      commentsLoadMore: "\u52A0\u8F7D\u66F4\u591A\u8BC4\u8BBA",
      commentsLoadingMore: "\u6B63\u5728\u52A0\u8F7D\u66F4\u591A\u8BC4\u8BBA\u2026",
      commentsRepliesLoading: "\u6B63\u5728\u52A0\u8F7D\u56DE\u590D\u2026",
      commentsRepliesError: "\u56DE\u590D\u52A0\u8F7D\u5931\u8D25",
      commentsRepliesEmpty: "\u8FD8\u6CA1\u6709\u56DE\u590D\u3002",
      commentsLoadMoreReplies: "\u52A0\u8F7D\u66F4\u591A\u56DE\u590D",
      commentsReply: "\u56DE\u590D",
      commentsReplyTo: "\u56DE\u590D @{name}",
      commentsReplyPlaceholder: "\u5199\u4E0B\u4F60\u7684\u56DE\u590D\u2026",
      commentsReplySubmit: "\u53D1\u5E03\u56DE\u590D",
      commentsReplyCancel: "\u53D6\u6D88",
      commentsReplySuccess: "\u56DE\u590D\u5DF2\u53D1\u5E03",
      commentsReplyError: "\u56DE\u590D\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5",
      commentsLoginRequired: "\u767B\u5F55\u540E\u624D\u80FD\u56DE\u590D\u8BC4\u8BBA\u3002",
      commentsLogin: "\u767B\u5F55\u5934\u6761",
      commentsViewReplies: "\u67E5\u770B {count} \u6761\u56DE\u590D",
      commentsHideReplies: "\u6536\u8D77\u56DE\u590D",
      commentsLikes: "\u8D5E {count}",
      commentsReplies: "{count} \u6761\u56DE\u590D",
      commentsAnonymous: "\u533F\u540D\u7528\u6237",
      goalEyebrow: "\u672C\u8F6E\u76EE\u6807",
      goalTitle: "\u628A\u63A8\u8350\u6D41\uFF0C\u53D8\u6210\u4E00\u6761\u53EF\u8BFB\u7684\u65B0\u95FB\u3002",
      goalBody: "\u5148\u62C9\u53D6\u4ECA\u65E5\u5934\u6761\u7684\u5B9E\u65F6\u63A8\u8350\uFF0C\u518D\u628A\u4F60\u70B9\u9009\u7684\u90A3\u4E00\u6761\u5728\u5DE6\u4FA7\u5C55\u5F00\u3002\u9700\u8981\u65F6\uFF0C\u8BA9 Agent \u7528 DSH \u9ED8\u8BA4\u6A21\u578B\u89E3\u8BFB\u3002",
      goalAccount: "\u8BFB\u53D6\u767B\u5F55\u6001",
      goalFeed: "\u62C9\u53D6\u5B9E\u65F6\u63A8\u8350",
      goalDetail: "\u5C55\u5F00\u65B0\u95FB\u8BE6\u60C5",
      goalAccountGuest: "\u6E38\u5BA2\u6A21\u5F0F",
      goalAccountLogged: "\u8D26\u53F7 Cookie \u5DF2\u5C31\u7EEA",
      goalFeedPending: "\u7B49\u5F85\u62C9\u53D6",
      goalFeedLoading: "\u6B63\u5728\u62C9\u53D6",
      goalFeedDone: "\u5DF2\u83B7\u53D6 {count} \u6761",
      goalFeedError: "\u62C9\u53D6\u5931\u8D25",
      goalDetailWaiting: "\u7B49\u5F85\u4F60\u4ECE\u53F3\u4FA7\u9009\u62E9",
      goalDetailDone: "\u5DF2\u5C55\u5F00",
      goalDetailStale: "\u5DF2\u5C55\u5F00\uFF08\u4E0D\u5728\u6700\u65B0\u5217\u8868\uFF09",
      agentProcessAccount: "\u8BFB\u53D6\u767B\u5F55\u6001",
      agentProcessFeed: "\u62C9\u53D6\u5B9E\u65F6\u63A8\u8350",
      agentProcessDetail: "\u5C55\u5F00\u65B0\u95FB\u8BE6\u60C5",
      processDone: "\u5B8C\u6210",
      processRunning: "\u8FDB\u884C\u4E2D",
      processWaiting: "\u7B49\u5F85",
      processError: "\u5931\u8D25",
      userGoal: "\u5E2E\u6211\u770B\u770B\u4ECA\u5929\u7684\u5B9E\u65F6\u63A8\u8350\uFF0C\u6211\u60F3\u6311\u4E00\u6761\u503C\u5F97\u8BFB\u7684\u65B0\u95FB\u3002",
      emptyTitle: "\u4ECE\u53F3\u4FA7\u9009\u4E00\u6761\u65B0\u95FB",
      emptyBody: "\u70B9\u51FB\u4EFB\u610F\u4E00\u6761\u63A8\u8350\uFF0C\u6211\u4F1A\u5728\u5DE6\u4FA7\u5C55\u5F00\u6807\u9898\u3001\u6765\u6E90\u3001\u6458\u8981\u548C Agent \u89E3\u8BFB\u3002",
      emptyHint: "\u4E0D\u7528\u8DF3\u8F6C\uFF0C\u5148\u628A\u503C\u5F97\u8BFB\u7684\u7559\u4E0B\u3002",
      detailEyebrow: "\u5DF2\u5C55\u5F00",
      detailStale: "\u8FD9\u6761\u5DF2\u4E0D\u5728\u6700\u65B0\u63A8\u8350\u4E2D",
      detailMetaSource: "\u6765\u6E90",
      detailMetaTime: "\u70ED\u5EA6\u65F6\u95F4",
      detailMetaComments: "\u8BC4\u8BBA",
      detailMetaDuration: "\u65F6\u957F",
      detailMetaKind: "\u7C7B\u578B",
      detailKindVideo: "\u89C6\u9891",
      detailKindArticle: "\u56FE\u6587",
      detailNoAbstract: "\u5B98\u65B9\u63A8\u8350\u6D41\u6CA1\u6709\u63D0\u4F9B\u6458\u8981\u3002\u53EF\u4EE5\u6253\u5F00\u539F\u6587\uFF0C\u6216\u8BA9 Agent \u57FA\u4E8E\u6807\u9898\u4E0E\u5143\u6570\u636E\u505A\u4E00\u6B21\u8C28\u614E\u89E3\u8BFB\u3002",
      detailTags: "\u6807\u7B7E",
      detailReadOriginal: "\u5728\u6D4F\u89C8\u5668\u6253\u5F00",
      detailOriginalHint: "\u5728\u65B0\u6807\u7B7E\u9875\u6253\u5F00\u4ECA\u65E5\u5934\u6761\u539F\u6587",
      detailCoverAlt: "\u65B0\u95FB\u5C01\u9762",
      articleTitle: "\u539F\u6587",
      articleVideoTitle: "\u89C6\u9891\u8BF4\u660E",
      articleLoading: "\u6B63\u5728\u5C55\u5F00\u539F\u6587\u2026",
      articleSourceNote: "\u6765\u81EA\u4ECA\u65E5\u5934\u6761\u79FB\u52A8\u7AEF\u6587\u7AE0\u9875",
      articleErrorTitle: "\u539F\u6587\u6682\u65F6\u6CA1\u6709\u5C55\u5F00",
      articleRetry: "\u91CD\u65B0\u8BFB\u53D6\u539F\u6587",
      articleUnavailable: "\u8FD9\u7BC7\u5185\u5BB9\u6CA1\u6709\u53EF\u8BFB\u53D6\u7684\u6B63\u6587\uFF0C\u53EF\u4EE5\u70B9\u51FB\u201C\u6253\u5F00\u539F\u6587\u201D\u67E5\u770B\u3002",
      articleVideoUnavailable: "\u8FD9\u662F\u89C6\u9891\u5185\u5BB9\uFF0C\u63A8\u8350\u6D41\u6CA1\u6709\u63D0\u4F9B\u6587\u5B57\u7A3F\u3002\u53EF\u4EE5\u70B9\u51FB\u201C\u6253\u5F00\u539F\u6587\u201D\u89C2\u770B\u3002",
      videoAria: "\u89C6\u9891\u64AD\u653E\u5668",
      videoPlaybackNote: "\u89C6\u9891\u5728 DSH \u5185\u64AD\u653E\uFF1B\u5982\u65E0\u6CD5\u64AD\u653E\uFF0C\u53EF\u6253\u5F00\u539F\u6587\u3002",
      videoError: "\u89C6\u9891\u52A0\u8F7D\u5931\u8D25\uFF0C\u53EF\u6253\u5F00\u539F\u6587\u67E5\u770B\u3002",
      articleEnd: "\u2014 \u539F\u6587\u7ED3\u675F \u2014",
      articleOpenInBrowser: "\u5728\u6D4F\u89C8\u5668\u6253\u5F00\u539F\u6587",
      analysisTitle: "Agent \u89E3\u8BFB",
      analysisIdleTitle: "\u8981\u6211\u600E\u4E48\u8BFB\u8FD9\u6761\u65B0\u95FB\uFF1F",
      analysisIdleBody: "\u8C03\u7528 DSH \u5F53\u524D\u9ED8\u8BA4\u6A21\u578B\uFF0C\u7ED3\u5408\u5DF2\u8BFB\u53D6\u7684\u539F\u6587\u89E3\u8BFB\u8FD9\u6761\u5185\u5BB9\uFF0C\u4E0D\u521B\u5EFA\u65B0\u7684 DSH \u4F1A\u8BDD\u3002",
      analysisRun: "\u8BA9 Agent \u89E3\u8BFB\u8FD9\u6761\u65B0\u95FB",
      analysisRunning: "\u6B63\u5728\u89E3\u8BFB",
      analysisStop: "\u505C\u6B62",
      analysisStopped: "\u5DF2\u505C\u6B62",
      analysisRetry: "\u91CD\u65B0\u89E3\u8BFB",
      analysisCopy: "\u590D\u5236",
      analysisCopied: "\u5DF2\u590D\u5236",
      analysisQuestion: "\u4F60\u7684\u95EE\u9898",
      analysisDefaultQuestion: "\u8BF7\u7ED3\u5408\u6807\u9898\u3001\u6458\u8981\u548C\u539F\u6587\uFF0C\u7528\u4E09\u6BB5\u8BDD\u89E3\u8BFB\u8FD9\u6761\u65B0\u95FB\uFF1A\u53D1\u751F\u4E86\u4EC0\u4E48\u3001\u4E3A\u4EC0\u4E48\u503C\u5F97\u8BFB\u3001\u8FD8\u6709\u54EA\u4E9B\u4FE1\u606F\u9700\u8981\u6838\u5BF9\u3002",
      analysisModelNote: "\u4F7F\u7528 DSH \u9ED8\u8BA4\u6A21\u578B \xB7 \u4E0D\u5199\u5165\u4F1A\u8BDD",
      analysisEmptyError: "\u6CA1\u6709\u62FF\u5230\u6A21\u578B\u56DE\u590D\uFF0C\u8BF7\u91CD\u8BD5\u3002",
      analysisNoModel: "\u5F53\u524D\u6CA1\u6709\u53EF\u7528\u7684\u9ED8\u8BA4\u6A21\u578B\uFF0C\u8BF7\u5148\u5728 DSH \u6A21\u578B\u8BBE\u7F6E\u91CC\u9009\u62E9\u3002",
      analysisTruncated: "\u56DE\u590D\u8FBE\u5230\u957F\u5EA6\u4E0A\u9650\uFF0C\u5DF2\u622A\u65AD\u3002",
      quickSummary: "\u4E00\u53E5\u8BDD\u603B\u7ED3",
      quickWhy: "\u4E3A\u4EC0\u4E48\u503C\u5F97\u8BFB",
      quickFacts: "\u5173\u952E\u4E8B\u5B9E",
      quickQuestionSummary: "\u7528\u4E00\u53E5\u8BDD\u603B\u7ED3\u8FD9\u6761\u65B0\u95FB\u3002",
      quickQuestionWhy: "\u8FD9\u6761\u65B0\u95FB\u4E3A\u4EC0\u4E48\u503C\u5F97\u8BFB\uFF1F\u8BF7\u7ED9\u51FA\u4E24\u70B9\u7406\u7531\uFF0C\u5E76\u533A\u5206\u4E8B\u5B9E\u4E0E\u63A8\u65AD\u3002",
      quickQuestionFacts: "\u5217\u51FA\u8FD9\u6761\u65B0\u95FB\u91CC\u5DF2\u77E5\u7684\u5173\u952E\u4E8B\u5B9E\uFF0C\u4EE5\u53CA\u8FD8\u9700\u8981\u6253\u5F00\u539F\u6587\u6838\u5BF9\u7684\u4FE1\u606F\u3002",
      composerPlaceholder: "\u9488\u5BF9\u8FD9\u6761\u65B0\u95FB\u95EE Agent\u2026",
      composerDisabled: "\u5148\u4ECE\u53F3\u4FA7\u9009\u4E00\u6761\u65B0\u95FB",
      composerAria: "\u5411 Agent \u63D0\u95EE",
      send: "\u53D1\u9001",
      composerHint: "\u4EC5\u8C03\u7528 DSH \u9ED8\u8BA4\u6A21\u578B\u89E3\u8BFB\uFF0C\u4E0D\u4F1A\u5199\u5165\u4EFB\u4F55 DSH \u5BF9\u8BDD\u3002",
      newsEyebrow: "LIVE FEED",
      newsTitle: "\u5B9E\u65F6\u63A8\u8350",
      newsCount: "{count} \u6761",
      newsUpdated: "\u66F4\u65B0\u4E8E {time}",
      newsSource: "\u4ECA\u65E5\u5934\u6761\u5B98\u65B9\u63A8\u8350\u6D41",
      newsSupplemented: "\u542B\u70ED\u70B9\u8865\u5145",
      newsGuest: "\u6E38\u5BA2\u63A8\u8350",
      newsUsingCookies: "\u8D26\u53F7 Cookie \u5DF2\u643A\u5E26",
      newsGuestFallback: "\u8D26\u53F7\u8BF7\u6C42\u5931\u8D25\uFF0C\u5DF2\u56DE\u9000\u6E38\u5BA2\u63A8\u8350",
      newsBannerGuestTitle: "\u5F53\u524D\u663E\u793A\u6E38\u5BA2\u63A8\u8350",
      newsBannerGuestBody: "\u767B\u5F55\u4ECA\u65E5\u5934\u6761\u540E\uFF0C\u63D2\u4EF6\u4F1A\u643A\u5E26\u4F60\u7684\u8D26\u53F7 Cookie \u62C9\u53D6\u63A8\u8350\u6D41\u3002",
      newsBannerLogin: "\u767B\u5F55\u5934\u6761",
      newsBannerLoggedTitle: "\u5DF2\u8FDE\u63A5\u4F60\u7684\u4ECA\u65E5\u5934\u6761\u8D26\u53F7",
      newsBannerLoggedBody: "\u63A8\u8350\u6D41\u8BF7\u6C42\u4F1A\u643A\u5E26\u5DF2\u4FDD\u5B58\u7684 Cookie\uFF1BCookie \u53EA\u7559\u5728\u672C\u673A Host\u3002",
      newsBannerManage: "\u7BA1\u7406\u767B\u5F55",
      newsRefresh: "\u5237\u65B0\u63A8\u8350",
      newsRefreshing: "\u5237\u65B0\u4E2D",
      newsErrorTitle: "\u63A8\u8350\u6D41\u6682\u65F6\u6CA1\u6709\u54CD\u5E94",
      newsRetry: "\u91CD\u65B0\u62C9\u53D6",
      newsEmptyTitle: "\u8FD9\u6B21\u6CA1\u6709\u62C9\u5230\u63A8\u8350",
      newsEmptyBody: "\u7A0D\u540E\u518D\u5237\u65B0\u4E00\u6B21\uFF0C\u6216\u5148\u767B\u5F55\u4ECA\u65E5\u5934\u6761\u3002",
      newsEmptyRetry: "\u5237\u65B0\u8BD5\u8BD5",
      newsSkeleton: "\u6B63\u5728\u62C9\u53D6\u5B9E\u65F6\u63A8\u8350\u2026",
      newsStale: "\u5DF2\u4E0D\u5728\u6700\u65B0\u5217\u8868",
      newsLoadingMore: "\u6B63\u5728\u52A0\u8F7D\u66F4\u591A\u63A8\u8350\u2026",
      newsLoadMoreError: "\u52A0\u8F7D\u66F4\u591A\u5931\u8D25",
      newsLoadMoreRetry: "\u91CD\u8BD5\u52A0\u8F7D",
      newsNoMore: "\u5DF2\u7ECF\u5230\u5E95\u4E86",
      newsFilterEmptyTitle: "\u5F53\u524D\u7B5B\u9009\u6CA1\u6709\u5185\u5BB9",
      newsFilterEmptyBody: "\u8C03\u6574\u201C\u5185\u5BB9\u5206\u7C7B\u201D\u52FE\u9009\uFF0C\u6216\u6062\u590D\u9ED8\u8BA4\u8BBE\u7F6E\u3002",
      newsFilterEmptyAction: "\u8C03\u6574\u7B5B\u9009",
      newsFiltered: "\u5DF2\u6309\u5185\u5BB9\u5206\u7C7B\u7B5B\u9009",
      accountModalTitle: "\u767B\u5F55\u4ECA\u65E5\u5934\u6761",
      accountModalSub: "\u7528\u72EC\u7ACB\u6D4F\u89C8\u5668\u7A97\u53E3\u8BBF\u95EE\u5B98\u7F51\uFF0C\u767B\u5F55\u540E\u81EA\u52A8\u8BFB\u53D6\u5B8C\u6574 Cookie\u3002",
      accountModalProfileTitle: "\u4ECA\u65E5\u5934\u6761\u8D26\u53F7",
      accountModalProfileSub: "\u5DF2\u8FDE\u63A5\u4F60\u7684\u4ECA\u65E5\u5934\u6761\u8D26\u53F7\uFF1BCookie \u53EA\u4FDD\u5B58\u5728\u672C\u673A Host\u3002",
      accountGuestTitle: "\u5C1A\u672A\u767B\u5F55",
      accountGuestSub: "\u672A\u767B\u5F55\u4E5F\u80FD\u770B\u6E38\u5BA2\u63A8\u8350\uFF1B\u767B\u5F55\u540E\u4F1A\u643A\u5E26\u8D26\u53F7 Cookie \u62C9\u53D6\u3002",
      accountLoggedTitle: "\u5DF2\u767B\u5F55\u4ECA\u65E5\u5934\u6761",
      accountLoggedSub: "\u5DF2\u5728\u672C\u673A\u4FDD\u5B58 {count} \u4E2A Cookie\uFF0C\u5176\u4E2D {session} \u4E2A\u662F\u767B\u5F55\u4F1A\u8BDD Cookie\u3002",
      accountUserId: "\u7528\u6237 ID",
      accountFollowing: "\u5173\u6CE8 {n}",
      accountOpenBrowser: "\u6253\u5F00\u4ECA\u65E5\u5934\u6761\u5B98\u7F51\u767B\u5F55",
      accountCancel: "\u53D6\u6D88\u767B\u5F55",
      accountRetry: "\u91CD\u8BD5",
      accountDone: "\u5B8C\u6210",
      accountClear: "\u6E05\u9664\u672C\u673A\u767B\u5F55\u6001",
      accountLogout: "\u9000\u51FA\u767B\u5F55",
      accountRelogin: "\u91CD\u65B0\u767B\u5F55",
      accountOpening: "\u6B63\u5728\u6253\u5F00\u767B\u5F55\u7A97\u53E3\u2026",
      accountWaiting: "\u767B\u5F55\u7A97\u53E3\u5DF2\u6253\u5F00\uFF0C\u8BF7\u5728\u7A97\u53E3\u4E2D\u5B8C\u6210\u4ECA\u65E5\u5934\u6761\u767B\u5F55\u3002",
      accountConfirming: "\u5DF2\u68C0\u6D4B\u5230\u767B\u5F55\uFF0C\u6B63\u5728\u4FDD\u5B58 Cookie\u2026",
      accountConfirmed: "\u767B\u5F55\u6210\u529F\uFF0CCookie \u5DF2\u4FDD\u5B58\u5230\u672C\u673A\u3002",
      accountClosed: "\u767B\u5F55\u7A97\u53E3\u5DF2\u5173\u95ED\uFF0C\u5C1A\u672A\u68C0\u6D4B\u5230\u767B\u5F55\u3002",
      accountError: "\u767B\u5F55\u7A97\u53E3\u51FA\u9519\u4E86",
      accountNoBrowser: "\u6CA1\u6709\u627E\u5230 Chrome \u6216 Edge\u3002\u8BF7\u5B89\u88C5\u6D4F\u89C8\u5668\u540E\u91CD\u8BD5\u3002",
      accountPrivacy: "\u63D2\u4EF6\u4E0D\u4F1A\u8BFB\u53D6\u4F60\u7684\u5BC6\u7801\u3002Cookie \u53EA\u4FDD\u5B58\u5728\u672C\u673A ~/.dsh/my-toutiao/account.json\uFF0C\u6D4F\u89C8\u5668\u754C\u9762\u62FF\u4E0D\u5230 Cookie \u503C\u3002",
      accountClearNote: "\u6E05\u9664\u53EA\u4F1A\u5220\u9664\u63D2\u4EF6\u672C\u673A\u4FDD\u5B58\u7684 Cookie\uFF0C\u4E0D\u4F1A\u9000\u51FA\u4F60\u5728\u4ECA\u65E5\u5934\u6761\u5B98\u7F51\u7684\u767B\u5F55\u3002",
      accountCloseAria: "\u5173\u95ED\u767B\u5F55\u5F39\u7A97",
      accountReloginHint: "\u91CD\u65B0\u767B\u5F55\u4F1A\u6253\u5F00\u65B0\u7684\u4E34\u65F6\u6D4F\u89C8\u5668\u7A97\u53E3\uFF0C\u6210\u529F\u540E\u66FF\u6362\u672C\u673A Cookie\u3002",
      accountBrowserPathNote: "\u53EF\u7528\u73AF\u5883\u53D8\u91CF TOUTIAO_LOGIN_BROWSER \u6307\u5B9A\u6D4F\u89C8\u5668\u8DEF\u5F84\u3002",
      timeJustNow: "\u521A\u521A",
      timeMinutes: "{n} \u5206\u949F\u524D",
      timeHours: "{n} \u5C0F\u65F6\u524D",
      timeDays: "{n} \u5929\u524D",
      timeUnknown: "\u65F6\u95F4\u672A\u77E5",
      channelRecommend: "\u63A8\u8350",
      channelHot: "\u70ED\u70B9",
      copied: "\u5DF2\u590D\u5236",
      errorGeneric: "\u64CD\u4F5C\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      feedErrorNetwork: "\u65E0\u6CD5\u8FDE\u63A5\u63D2\u4EF6\u670D\u52A1\uFF0C\u8BF7\u786E\u8BA4\u63D2\u4EF6\u5DF2\u542F\u7528\u3002",
      feedLoadMoreError: "\u52A0\u8F7D\u66F4\u591A\u63A8\u8350\u5931\u8D25\uFF0C\u8BF7\u7A0D\u540E\u91CD\u8BD5\u3002",
      loadingFeed: "\u6B63\u5728\u62C9\u53D6\u5B9E\u65F6\u63A8\u8350\u2026",
      loadingStatus: "\u6B63\u5728\u68C0\u67E5\u767B\u5F55\u6001\u2026",
      refreshDone: "\u63A8\u8350\u5DF2\u66F4\u65B0",
      loginSuccess: "\u767B\u5F55\u6210\u529F\uFF0C\u5DF2\u83B7\u53D6 Cookie",
      logoutSuccess: "\u5DF2\u6E05\u9664\u672C\u673A\u767B\u5F55\u6001",
      loginWindowOpened: "\u767B\u5F55\u7A97\u53E3\u5DF2\u6253\u5F00",
      loginWindowClosed: "\u767B\u5F55\u7A97\u53E3\u5DF2\u5173\u95ED",
      startLoginFailed: "\u6253\u5F00\u767B\u5F55\u7A97\u53E3\u5931\u8D25",
      feedRefreshFailed: "\u5237\u65B0\u63A8\u8350\u5931\u8D25",
      selectNewsAria: "\u5C55\u5F00\u65B0\u95FB\uFF1A{title}",
      loginStatusAria: "\u4ECA\u65E5\u5934\u6761\u767B\u5F55\u72B6\u6001",
      rightPaneLabel: "\u5B9E\u65F6\u63A8\u8350\u65B0\u95FB\u5217\u8868",
      leftPaneLabel: "Agent \u5DE5\u4F5C\u53F0",
      goalAria: "Agent \u672C\u8F6E\u76EE\u6807",
      detailAria: "\u65B0\u95FB\u8BE6\u60C5",
      analysisAria: "Agent \u89E3\u8BFB",
      accountDialogAria: "\u4ECA\u65E5\u5934\u6761\u767B\u5F55",
      quickAria: "\u5FEB\u6377\u63D0\u95EE",
      newsCountAria: "\u5171 {count} \u6761\u63A8\u8350"
    },
    en: {
      brand: "myTouTiao",
      brandSub: "Live recommendation desk",
      navLabel: "myTouTiao",
      autoOn: "Auto refresh",
      autoOff: "Manual refresh",
      autoAria: "Auto-refresh recommendations every {seconds} seconds",
      refresh: "Refresh",
      refreshAria: "Refresh live recommendations",
      accountGuest: "Signed out",
      accountLogged: "Signed in",
      accountAria: "Toutiao account status",
      settingsNavLabel: "myTouTiao",
      settingsOpenAria: "Open myTouTiao settings",
      settingsButton: "Settings",
      settingsTitle: "myTouTiao settings",
      settingsDesc: "Entry placement, image display and refresh behavior are stored on this machine and apply immediately.",
      settingsAutoSave: "Settings save automatically",
      settingsOpenWorkspace: "Open workspace",
      settingsEntryTitle: "Entry placement",
      settingsEntryImmediate: "Applies immediately",
      settingsEntrySidebar: "Left plugin menu",
      settingsEntrySidebarDesc: "Sits beside Plugins and Plugin market; click to open the workspace.",
      settingsEntrySettings: "Settings only",
      settingsEntrySettingsDesc: "Only appears in DSH settings; keeps the left menu compact.",
      settingsEntryBoth: "Show in both",
      settingsEntryBothDesc: "Reachable from the left menu and settings; change it anytime.",
      settingsEntryDefault: "Default",
      settingsEntryHint: "Choosing the left-menu-only option removes this page from DSH settings; reopen it from the gear button in the workspace.",
      settingsImagesTitle: "Images",
      settingsListImageTitle: "List covers",
      settingsListImageHint: "Thumbnail size in the right-side news list, or hide them entirely.",
      settingsArticleImageTitle: "Original images",
      settingsArticleImageHint: "How images inside the original appear; \u201CClick to expand\u201D places a control at each image position.",
      settingsArticleImageVisible: "Show directly",
      settingsArticleImageCollapsed: "Click to expand",
      settingsArticleImageHidden: "Do not show",
      settingsArticleImageSizeTitle: "Original image size",
      settingsArticleImageSizeHint: "Width of images in the original body after they are shown.",
      settingsImageLarge: "Large",
      settingsImageMedium: "Medium",
      settingsImageSmall: "Small",
      settingsImageHidden: "Hidden",
      settingsDetailCoverTitle: "Detail cover",
      settingsDetailCoverHint: "Show a large cover below the story headline on the left.",
      settingsShowAbstractTitle: "Show feed abstract",
      settingsShowAbstractHint: "Show the recommendation-feed abstract above the original.",
      settingsContentTitle: "Content types",
      settingsContentHint: "Only checked types are shown; with none checked the list is empty.",
      settingsContentText: "Text",
      settingsContentTextHint: "Text-only articles and micro posts.",
      settingsContentImage: "Images",
      settingsContentImageHint: "Articles and micro posts with images.",
      settingsContentVideo: "Video",
      settingsContentVideoHint: "Videos that can play inside DSH.",
      settingsReadingTitle: "Reading typography",
      settingsTitleSizeTitle: "Story title size",
      settingsTitleSizeHint: "Font size of the headline on the left; defaults to Small.",
      settingsBodySizeTitle: "Body text size",
      settingsBodySizeHint: "Font size of the original paragraphs and abstract.",
      settingsFontSmall: "Small",
      settingsFontMedium: "Medium",
      settingsFontLarge: "Large",
      settingsRefreshTitle: "Refresh",
      settingsRefreshHint: "How the recommendation feed refreshes.",
      settingsAutoRefreshTitle: "Auto refresh",
      settingsAutoRefreshHint: "Refresh recommendations on a timer while the workspace is visible.",
      settingsRefreshIntervalTitle: "Refresh interval",
      settingsRefreshIntervalHint: "How often the feed refreshes automatically.",
      settingsSeconds: "{n} seconds",
      settingsReset: "Restore defaults",
      settingsResetTitle: "Reset",
      settingsResetHint: "Restore default entry, image and refresh preferences; sign-in is not affected.",
      articleImagesExpand: "Show original images ({count})",
      articleImagesCollapse: "Hide original images",
      articleImageExpand: "Show image",
      articleImageCollapse: "Hide image",
      articleImagesHidden: "Original images are hidden. Change this in settings to show them directly or on click.",
      imageZoomHint: "Double-click to enlarge",
      imagePreviewAria: "Image preview",
      imageCloseAria: "Close image preview",
      clearAgent: "Clear",
      clearAgentAria: "Clear Agent content",
      detailComments: "Comments {count}",
      commentsTitle: "Comments",
      commentsCount: "{count} comments",
      commentsOpenAria: "View comments",
      commentsCloseAria: "Close comments",
      commentsLoading: "Loading comments\u2026",
      commentsWriteTitle: "Write a comment",
      commentsWritePlaceholder: "Share your thoughts on this story\u2026",
      commentsSubmit: "Post comment",
      commentsPosting: "Posting\u2026",
      commentsPostSuccess: "Comment posted",
      commentsPostError: "Could not post the comment. Try again.",
      commentsEmpty: "No comments yet. Be the first.",
      commentsError: "Could not load comments. Try again.",
      commentsRetry: "Reload comments",
      commentsLoadMore: "Load more comments",
      commentsLoadingMore: "Loading more comments\u2026",
      commentsRepliesLoading: "Loading replies\u2026",
      commentsRepliesError: "Could not load replies",
      commentsRepliesEmpty: "No replies yet.",
      commentsLoadMoreReplies: "Load more replies",
      commentsReply: "Reply",
      commentsReplyTo: "Reply to @{name}",
      commentsReplyPlaceholder: "Write a reply\u2026",
      commentsReplySubmit: "Post reply",
      commentsReplyCancel: "Cancel",
      commentsReplySuccess: "Reply posted",
      commentsReplyError: "Could not post the reply. Try again.",
      commentsLoginRequired: "Sign in to reply to comments.",
      commentsLogin: "Sign in",
      commentsViewReplies: "View {count} replies",
      commentsHideReplies: "Hide replies",
      commentsLikes: "{count} likes",
      commentsReplies: "{count} replies",
      commentsAnonymous: "Anonymous",
      goalEyebrow: "This round",
      goalTitle: "Turn the feed into one readable story.",
      goalBody: "Fetch live Toutiao recommendations, then expand the item you pick on the left. When you need it, ask the Agent to interpret it with the DSH default model.",
      goalAccount: "Read account state",
      goalFeed: "Fetch live recommendations",
      goalDetail: "Expand the story",
      goalAccountGuest: "Guest mode",
      goalAccountLogged: "Account cookies ready",
      goalFeedPending: "Waiting",
      goalFeedLoading: "Fetching",
      goalFeedDone: "{count} items",
      goalFeedError: "Fetch failed",
      goalDetailWaiting: "Pick an item on the right",
      goalDetailDone: "Expanded",
      goalDetailStale: "Expanded (no longer in the latest list)",
      agentProcessAccount: "Read account state",
      agentProcessFeed: "Fetch live recommendations",
      agentProcessDetail: "Expand the story",
      processDone: "Done",
      processRunning: "Working",
      processWaiting: "Waiting",
      processError: "Failed",
      userGoal: "Show me today\u2019s live recommendations. I want to pick one worth reading.",
      emptyTitle: "Pick a story on the right",
      emptyBody: "Click any recommendation and I will expand its headline, source, summary and Agent notes here.",
      emptyHint: "No tab hopping needed. Keep what is worth reading.",
      detailEyebrow: "Expanded",
      detailStale: "This item is no longer in the latest list",
      detailMetaSource: "Source",
      detailMetaTime: "Trending time",
      detailMetaComments: "Comments",
      detailMetaDuration: "Duration",
      detailMetaKind: "Type",
      detailKindVideo: "Video",
      detailKindArticle: "Article",
      detailNoAbstract: "The official feed did not provide an abstract. Open the original, or ask the Agent for a cautious reading based only on the headline and metadata.",
      detailTags: "Tags",
      detailReadOriginal: "Open in browser",
      detailOriginalHint: "Open the Toutiao original in a new tab",
      detailCoverAlt: "Story cover",
      articleTitle: "Original",
      articleVideoTitle: "Video description",
      articleLoading: "Opening the original\u2026",
      articleSourceNote: "From the Toutiao mobile article page",
      articleErrorTitle: "The original did not open",
      articleRetry: "Read the original again",
      articleUnavailable: "No readable body was available for this item. Use \u201COpen original\u201D to read it in a browser.",
      articleVideoUnavailable: "This is a video and the feed did not provide a transcript. Use \u201COpen original\u201D to watch it.",
      videoAria: "Video player",
      videoPlaybackNote: "The video plays inside DSH; use \u201COpen original\u201D if it cannot play.",
      videoError: "The video failed to load. Open the original to watch it.",
      articleEnd: "\u2014 End of original \u2014",
      articleOpenInBrowser: "Open original in browser",
      analysisTitle: "Agent notes",
      analysisIdleTitle: "How should I read this story?",
      analysisIdleBody: "Uses the current DSH default model to interpret this item together with the fetched original. No DSH session is created.",
      analysisRun: "Interpret this story with Agent",
      analysisRunning: "Interpreting",
      analysisStop: "Stop",
      analysisStopped: "Stopped",
      analysisRetry: "Interpret again",
      analysisCopy: "Copy",
      analysisCopied: "Copied",
      analysisQuestion: "Your question",
      analysisDefaultQuestion: "Using the headline, abstract and original text, explain this story in three short paragraphs: what happened, why it may be worth reading, and what still needs checking.",
      analysisModelNote: "DSH default model \xB7 not written to a session",
      analysisEmptyError: "The model returned no text. Try again.",
      analysisNoModel: "No default model is available. Choose one in DSH model settings first.",
      analysisTruncated: "The reply reached the length limit and was truncated.",
      quickSummary: "One-line summary",
      quickWhy: "Why it matters",
      quickFacts: "Key facts",
      quickQuestionSummary: "Summarize this story in one sentence.",
      quickQuestionWhy: "Why is this story worth reading? Give two reasons and separate facts from inference.",
      quickQuestionFacts: "List the key facts in this item and what still needs checking in the original.",
      composerPlaceholder: "Ask the Agent about this story\u2026",
      composerDisabled: "Pick a story on the right first",
      composerAria: "Ask the Agent",
      send: "Send",
      composerHint: "Only the DSH default model is called. Nothing is written to a DSH conversation.",
      newsEyebrow: "LIVE FEED",
      newsTitle: "Live recommendations",
      newsCount: "{count} items",
      newsUpdated: "Updated {time}",
      newsSource: "Official Toutiao recommendation feed",
      newsSupplemented: "with hot-channel top-up",
      newsGuest: "Guest feed",
      newsUsingCookies: "Account cookies sent",
      newsGuestFallback: "Account request failed; guest feed shown",
      newsBannerGuestTitle: "You are seeing the guest feed",
      newsBannerGuestBody: "Sign in to Toutiao and the plugin will send your account cookies when fetching recommendations.",
      newsBannerLogin: "Sign in",
      newsBannerLoggedTitle: "Connected to your Toutiao account",
      newsBannerLoggedBody: "Feed requests send the saved cookies. Cookies stay on the local Host.",
      newsBannerManage: "Manage sign-in",
      newsRefresh: "Refresh feed",
      newsRefreshing: "Refreshing",
      newsErrorTitle: "The feed did not answer",
      newsRetry: "Fetch again",
      newsEmptyTitle: "No recommendations this time",
      newsEmptyBody: "Refresh again in a moment, or sign in to Toutiao first.",
      newsEmptyRetry: "Try refreshing",
      newsSkeleton: "Fetching live recommendations\u2026",
      newsStale: "No longer in the latest list",
      newsLoadingMore: "Loading more recommendations\u2026",
      newsLoadMoreError: "Could not load more",
      newsLoadMoreRetry: "Retry",
      newsNoMore: "End of the feed",
      newsFilterEmptyTitle: "No items match this filter",
      newsFilterEmptyBody: "Adjust the content types or restore the defaults.",
      newsFilterEmptyAction: "Adjust filter",
      newsFiltered: "Filtered by content type",
      accountModalTitle: "Sign in to Toutiao",
      accountModalSub: "Open the official site in a dedicated browser window. The full cookie jar is read after you sign in.",
      accountModalProfileTitle: "Toutiao account",
      accountModalProfileSub: "Connected to your Toutiao account; cookies stay on the local Host.",
      accountGuestTitle: "Not signed in",
      accountGuestSub: "The guest feed works without signing in. After sign-in, requests carry your account cookies.",
      accountLoggedTitle: "Signed in to Toutiao",
      accountLoggedSub: "{count} cookies are stored locally, including {session} login-session cookies.",
      accountUserId: "User ID",
      accountFollowing: "Following {n}",
      accountOpenBrowser: "Open Toutiao sign-in",
      accountCancel: "Cancel sign-in",
      accountRetry: "Retry",
      accountDone: "Done",
      accountClear: "Clear local sign-in",
      accountLogout: "Log out",
      accountRelogin: "Sign in again",
      accountOpening: "Opening the sign-in window\u2026",
      accountWaiting: "The sign-in window is open. Complete Toutiao sign-in there.",
      accountConfirming: "Sign-in detected. Saving cookies\u2026",
      accountConfirmed: "Signed in. Cookies are saved locally.",
      accountClosed: "The sign-in window closed before a login was detected.",
      accountError: "The sign-in window hit an error",
      accountNoBrowser: "Chrome or Edge was not found. Install a browser and try again.",
      accountPrivacy: "The plugin never reads your password. Cookies are stored only at ~/.dsh/my-toutiao/account.json on this machine; the browser UI cannot read their values.",
      accountClearNote: "Clearing removes only the plugin\u2019s local cookies. It does not sign you out of Toutiao in your own browser.",
      accountCloseAria: "Close sign-in dialog",
      accountReloginHint: "Signing in again opens a fresh temporary browser window and replaces the local cookies on success.",
      accountBrowserPathNote: "Set TOUTIAO_LOGIN_BROWSER to choose a browser executable.",
      timeJustNow: "just now",
      timeMinutes: "{n}m ago",
      timeHours: "{n}h ago",
      timeDays: "{n}d ago",
      timeUnknown: "time unknown",
      channelRecommend: "For you",
      channelHot: "Hot",
      copied: "Copied",
      errorGeneric: "Something went wrong. Try again.",
      feedErrorNetwork: "Could not reach the plugin service. Check that the plugin is enabled.",
      feedLoadMoreError: "Could not load more recommendations. Try again.",
      loadingFeed: "Fetching live recommendations\u2026",
      loadingStatus: "Checking sign-in state\u2026",
      refreshDone: "Recommendations updated",
      loginSuccess: "Signed in and cookies captured",
      logoutSuccess: "Local sign-in cleared",
      loginWindowOpened: "Sign-in window opened",
      loginWindowClosed: "Sign-in window closed",
      startLoginFailed: "Could not open the sign-in window",
      feedRefreshFailed: "Could not refresh the feed",
      selectNewsAria: "Expand story: {title}",
      loginStatusAria: "Toutiao sign-in status",
      rightPaneLabel: "Live recommendation list",
      leftPaneLabel: "Agent workbench",
      goalAria: "Agent goal for this round",
      detailAria: "Story details",
      analysisAria: "Agent notes",
      accountDialogAria: "Toutiao sign-in",
      quickAria: "Quick questions",
      newsCountAria: "{count} recommendations"
    }
  };
  function normalizeLang(id) {
    return String(id || "").toLowerCase().startsWith("en") ? "en" : "zh";
  }
  function getCopy(lang) {
    return COPY[normalizeLang(lang)] || COPY.zh;
  }
  function formatTemplate(template, vars = {}) {
    return String(template ?? "").replace(/\{(\w+)\}/g, (match, key) => Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match);
  }

  // src/client/icons.jsx
  function Icon({ name, size = 16, className, ...rest }) {
    const base = {
      viewBox: "0 0 24 24",
      width: size,
      height: size,
      fill: "none",
      stroke: "currentColor",
      strokeWidth: 1.8,
      strokeLinecap: "round",
      strokeLinejoin: "round",
      "aria-hidden": true,
      focusable: "false",
      className,
      ...rest
    };
    switch (name) {
      case "news":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M4.5 5.2h11.8a2 2 0 0 1 2 2v11.6H6.5a2 2 0 0 1-2-2z" }), /* @__PURE__ */ React.createElement("path", { d: "M18.3 9.2h1.2a1.5 1.5 0 0 1 1.5 1.5v6.6a1.5 1.5 0 0 1-1.5 1.5" }), /* @__PURE__ */ React.createElement("path", { d: "M7.8 8.8h6.8M7.8 12h6.8M7.8 15.2h4.2" }));
      case "sparkles":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M11 3.5l1.55 4.2 4.2 1.55-4.2 1.55L11 15l-1.55-4.2-4.2-1.55 4.2-1.55z" }), /* @__PURE__ */ React.createElement("path", { d: "M18 13.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8zM5.5 16l.55 1.45 1.45.55-1.45.55L5.5 20l-.55-1.45L3.5 18l1.45-.55z" }));
      case "refresh":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M20 12a8 8 0 1 1-2.3-5.7" }), /* @__PURE__ */ React.createElement("path", { d: "M20 4.5v5h-5" }));
      case "gear":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z" }), /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "3" }));
      case "menu":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M4 7h16M4 12h16M4 17h16" }));
      case "image":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("rect", { x: "3", y: "5", width: "18", height: "14", rx: "2.8" }), /* @__PURE__ */ React.createElement("circle", { cx: "8.4", cy: "10", r: "1.35" }), /* @__PURE__ */ React.createElement("path", { d: "M4.3 17l5-4 3.7 2.8 3-2 4 3" }));
      case "trash":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M4 7h16M9 7V5.2A1.7 1.7 0 0 1 10.7 3.5h2.6A1.7 1.7 0 0 1 15 5.2V7M6.5 7l1 11.8a2 2 0 0 0 2 1.8h5a2 2 0 0 0 2-1.8L17.5 7M10 11v5M14 11v5" }));
      case "both":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("rect", { x: "3.5", y: "4", width: "7.5", height: "16", rx: "2" }), /* @__PURE__ */ React.createElement("rect", { x: "14", y: "4", width: "6.5", height: "7", rx: "2" }), /* @__PURE__ */ React.createElement("rect", { x: "14", y: "14", width: "6.5", height: "6", rx: "2" }));
      case "stream":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "2.1" }), /* @__PURE__ */ React.createElement("path", { d: "M7.9 7.9a5.8 5.8 0 0 0 0 8.2M16.1 7.9a5.8 5.8 0 0 1 0 8.2M5 5a9.8 9.8 0 0 0 0 14M19 5a9.8 9.8 0 0 1 0 14" }));
      case "user":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "8.2", r: "3.7" }), /* @__PURE__ */ React.createElement("path", { d: "M4.8 20c.7-3.4 3.4-5.4 7.2-5.4s6.5 2 7.2 5.4" }));
      case "login":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M13 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H13" }), /* @__PURE__ */ React.createElement("path", { d: "M10 12h10M16.5 8.5L20 12l-3.5 3.5" }));
      case "logout":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M10 4.5H6.5a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2H10" }), /* @__PURE__ */ React.createElement("path", { d: "M14 12h6M17 8.5L20.5 12 17 15.5" }));
      case "close":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M6 6l12 12M18 6L6 18" }));
      case "arrowUp":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M12 19V5M6 11l6-6 6 6" }));
      case "arrowRight":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M5 12h14M13 6l6 6-6 6" }));
      case "external":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M14 4.5h5.5V10M19.3 4.7L10.8 13.2M11 7.5H7.2a2 2 0 0 0-2 2v7.3a2 2 0 0 0 2 2h7.3a2 2 0 0 0 2-2V13" }));
      case "check":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M5 12.6l4.5 4.4L19 7.5" }));
      case "clock":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.2" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7.5v4.8l3.1 1.8" }));
      case "message":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M20 11.5a7.5 7.5 0 0 1-11.1 6.6L4 20l1.7-4.4A7.5 7.5 0 1 1 20 11.5z" }));
      case "play":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M8 5.5l11 6.5-11 6.5z", fill: "currentColor", stroke: "none" }));
      case "stop":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("rect", { x: "7", y: "7", width: "10", height: "10", rx: "2.2" }));
      case "copy":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("rect", { x: "8", y: "8", width: "11", height: "12", rx: "2.4" }), /* @__PURE__ */ React.createElement("path", { d: "M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" }));
      case "key":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "8.2", cy: "15.8", r: "4.2" }), /* @__PURE__ */ React.createElement("path", { d: "M11.2 12.8L20 4M16 8l2.6 2.6M13.5 10.5l2 2" }));
      case "globe":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.2" }), /* @__PURE__ */ React.createElement("path", { d: "M3.8 12h16.4M12 3.8c2.2 2.3 3.3 5 3.3 8.2s-1.1 5.9-3.3 8.2c-2.2-2.3-3.3-5-3.3-8.2S9.8 6.1 12 3.8z" }));
      case "chevronDown":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M6 9l6 6 6-6" }));
      case "chevronUp":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M6 15l6-6 6 6" }));
      case "alert":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8.2" }), /* @__PURE__ */ React.createElement("path", { d: "M12 7.5v5.2M12 16.2v.2" }));
      case "spark":
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("path", { d: "M12 3.5l2.1 6.4 6.4 2.1-6.4 2.1L12 20.5l-2.1-6.4L3.5 12l6.4-2.1z" }));
      default:
        return /* @__PURE__ */ React.createElement("svg", { ...base }, /* @__PURE__ */ React.createElement("circle", { cx: "12", cy: "12", r: "8" }));
    }
  }

  // src/client/helpers.js
  function formatRelativeTime(timestamp, now, lang) {
    const c = getCopy(lang);
    const ts = Number(timestamp);
    if (!Number.isFinite(ts) || ts <= 0) return c.timeUnknown;
    const diff = Math.max(0, Number(now) - ts);
    const minutes = Math.floor(diff / 6e4);
    if (minutes < 1) return c.timeJustNow;
    if (minutes < 60) return c.timeMinutes.replace("{n}", String(minutes));
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return c.timeHours.replace("{n}", String(hours));
    return c.timeDays.replace("{n}", String(Math.floor(hours / 24)));
  }
  function formatClock(timestamp, lang) {
    const ts = Number(timestamp);
    if (!Number.isFinite(ts) || ts <= 0) return "";
    try {
      return new Intl.DateTimeFormat(normalizeLang(lang) === "en" ? "en-US" : "zh-CN", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date(ts));
    } catch {
      return "";
    }
  }
  function formatDateTime(timestamp, lang) {
    const ts = Number(timestamp);
    if (!Number.isFinite(ts) || ts <= 0) return "";
    try {
      return new Intl.DateTimeFormat(normalizeLang(lang) === "en" ? "en-US" : "zh-CN", {
        month: "short",
        day: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).format(new Date(ts));
    } catch {
      return "";
    }
  }
  function formatCount(value, lang) {
    const n = Number(value);
    if (!Number.isFinite(n) || n <= 0) return "0";
    if (normalizeLang(lang) === "en") {
      if (n >= 1e6) return `${(n / 1e6).toFixed(1).replace(/\.0$/, "")}M`;
      if (n >= 1e3) return `${(n / 1e3).toFixed(1).replace(/\.0$/, "")}K`;
      return String(Math.trunc(n));
    }
    if (n >= 1e8) return `${(n / 1e8).toFixed(1).replace(/\.0$/, "")}\u4EBF`;
    if (n >= 1e4) return `${(n / 1e4).toFixed(1).replace(/\.0$/, "")}\u4E07`;
    return String(Math.trunc(n));
  }
  function parseSseEvents(buffer) {
    const blocks = String(buffer ?? "").split(/\r?\n\r?\n/);
    const rest = blocks.pop() ?? "";
    const events = [];
    for (const block of blocks) {
      let event = "message";
      const data = [];
      for (const line of block.split(/\r?\n/)) {
        if (!line || line.startsWith(":")) continue;
        const colon = line.indexOf(":");
        const field = colon < 0 ? line : line.slice(0, colon);
        let value = colon < 0 ? "" : line.slice(colon + 1);
        if (value.startsWith(" ")) value = value.slice(1);
        if (field === "event") event = value;
        else if (field === "data") data.push(value);
      }
      if (data.length === 0) continue;
      try {
        events.push({ event, payload: JSON.parse(data.join("\n")) });
      } catch {
      }
    }
    return { events, rest };
  }

  // src/client/store.js
  var STORAGE_KEY = "dsh-my-toutiao:v1";
  var API_BASE = "/dsh-my-toutiao";
  var CONTENT_TYPES = Object.freeze(["text", "image", "video"]);
  function defaultPrefs() {
    return {
      entryPlacement: "both",
      autoRefresh: true,
      refreshInterval: 60,
      listImageSize: "medium",
      articleImageDisplay: "visible",
      articleImageSize: "medium",
      showDetailCover: true,
      showAbstract: true,
      titleSize: "small",
      bodySize: "medium",
      contentTypes: [...CONTENT_TYPES]
    };
  }
  var REFRESH_INTERVALS = Object.freeze([30, 60, 120, 300]);
  var ENTRY_PLACEMENTS = ["sidebar", "settings", "both"];
  var IMAGE_SIZES = ["large", "medium", "small"];
  var LIST_IMAGE_SIZES = ["large", "medium", "small", "hidden"];
  var ARTICLE_IMAGE_DISPLAY = ["visible", "collapsed", "hidden"];
  var FONT_SIZES = ["small", "medium", "large"];
  function contentTypeOf(item) {
    if (!item || typeof item !== "object") return "text";
    if (CONTENT_TYPES.includes(item.contentType)) return item.contentType;
    if (item.kind === "video") return "video";
    const imageCount = Number(item.imageCount);
    if (Number.isFinite(imageCount) && imageCount > 0) return "image";
    return Array.isArray(item.images) && item.images.length > 1 ? "image" : "text";
  }
  function filterFeedItems(items, contentTypes) {
    const active = new Set(Array.isArray(contentTypes) ? contentTypes : CONTENT_TYPES);
    return (Array.isArray(items) ? items : []).filter((item) => active.has(contentTypeOf(item)));
  }
  function sanitizePrefs(raw) {
    const base = defaultPrefs();
    if (!raw || typeof raw !== "object") return base;
    if (ENTRY_PLACEMENTS.includes(raw.entryPlacement)) base.entryPlacement = raw.entryPlacement;
    if (typeof raw.autoRefresh === "boolean") base.autoRefresh = raw.autoRefresh;
    if (REFRESH_INTERVALS.includes(Number(raw.refreshInterval))) base.refreshInterval = Number(raw.refreshInterval);
    if (LIST_IMAGE_SIZES.includes(raw.listImageSize)) base.listImageSize = raw.listImageSize;
    if (ARTICLE_IMAGE_DISPLAY.includes(raw.articleImageDisplay)) base.articleImageDisplay = raw.articleImageDisplay;
    if (IMAGE_SIZES.includes(raw.articleImageSize)) base.articleImageSize = raw.articleImageSize;
    if (typeof raw.showDetailCover === "boolean") base.showDetailCover = raw.showDetailCover;
    if (typeof raw.showAbstract === "boolean") base.showAbstract = raw.showAbstract;
    if (FONT_SIZES.includes(raw.titleSize)) base.titleSize = raw.titleSize;
    if (FONT_SIZES.includes(raw.bodySize)) base.bodySize = raw.bodySize;
    if (Array.isArray(raw.contentTypes)) {
      const valid = CONTENT_TYPES.filter((type) => raw.contentTypes.includes(type));
      if (raw.contentTypes.length === 0 || valid.length > 0) base.contentTypes = valid;
    }
    return base;
  }
  function loadPrefs() {
    try {
      const raw = globalThis.localStorage?.getItem(STORAGE_KEY);
      const parsed = raw ? JSON.parse(raw) : null;
      if (parsed && typeof parsed === "object") return sanitizePrefs(parsed.prefs ?? parsed);
    } catch {
    }
    return defaultPrefs();
  }
  function idleBrowser() {
    return { state: "idle", error: "", openedAt: 0, user: null };
  }
  function idleAccount() {
    return {
      status: "idle",
      loggedIn: false,
      hasSessionCookie: false,
      cookieCount: 0,
      sessionCookieCount: 0,
      updatedAt: 0,
      loadError: "",
      error: "",
      user: null,
      profileError: "",
      browser: idleBrowser()
    };
  }
  function idleFeed() {
    return {
      status: "idle",
      items: [],
      fetchedAt: 0,
      error: "",
      warning: "",
      guestFallback: false,
      loggedIn: false,
      usedCookies: false,
      supplemented: false,
      sources: [],
      hasMore: false,
      nextCursor: null,
      loadingMore: false,
      loadMoreError: ""
    };
  }
  function idleAnalysis() {
    return {
      status: "idle",
      text: "",
      error: "",
      provider: "",
      model: "",
      ask: "",
      question: "",
      startedAt: 0,
      finishedAt: 0,
      truncated: false,
      stopped: false
    };
  }
  function idleComments() {
    return {
      itemId: "",
      status: "idle",
      items: [],
      total: 0,
      hasMore: false,
      nextOffset: 0,
      error: "",
      loadingMore: false,
      loadMoreError: ""
    };
  }
  function idleCommentReplies() {
    return {
      status: "idle",
      items: [],
      hasMore: false,
      nextOffset: 0,
      error: "",
      loadingMore: false,
      loadMoreError: ""
    };
  }
  function messageOf(error, fallback) {
    const text = typeof error?.message === "string" ? error.message.trim() : "";
    return text || fallback;
  }
  function userFromData(data) {
    if (!data || typeof data !== "object") return null;
    const nickname = typeof data.nickname === "string" ? data.nickname.trim() : "";
    const avatar = typeof data.avatar === "string" ? data.avatar.trim() : "";
    const uid = typeof data.uid === "string" ? data.uid.trim() : String(data.uid ?? "").trim();
    const followingCount = Number(data.followingCount);
    if (!nickname && !avatar && !uid) return null;
    return {
      nickname,
      avatar,
      uid,
      followingCount: Number.isFinite(followingCount) && followingCount >= 0 ? Math.trunc(followingCount) : 0
    };
  }
  function createStore() {
    const savedPrefs = loadPrefs();
    let state = {
      lang: "zh",
      prefs: savedPrefs,
      feed: idleFeed(),
      selectedId: "",
      selectedItem: null,
      selectedStale: false,
      analyses: {},
      articles: {},
      account: idleAccount(),
      accountModalOpen: false,
      settingsOpen: false,
      commentsOpen: false,
      comments: idleComments(),
      commentReplies: {},
      notice: null
    };
    const listeners = /* @__PURE__ */ new Set();
    let disposed = false;
    let initialized = false;
    let accountInFlight = false;
    let feedInFlight = false;
    let feedLoadingMore = false;
    let feedEpoch = 0;
    const articleInFlight = /* @__PURE__ */ new Set();
    let articleEpoch = 0;
    let analysisController = null;
    let analysisSeq = 0;
    let browserPollTimer = null;
    let noticeTimer = null;
    let noticeSeq = 0;
    let openWorkspaceAction = null;
    function getState() {
      return state;
    }
    function subscribe(listener) {
      listeners.add(listener);
      return () => listeners.delete(listener);
    }
    function emit(patch) {
      if (disposed) return;
      state = { ...state, ...patch };
      for (const listener of listeners) {
        try {
          listener();
        } catch {
        }
      }
    }
    function patchAccount(patch) {
      emit({ account: { ...state.account, ...patch } });
    }
    function patchFeed(patch) {
      emit({ feed: { ...state.feed, ...patch } });
    }
    function patchComments(patch) {
      emit({ comments: { ...state.comments, ...patch } });
    }
    function patchCommentReplies(commentId, patch) {
      const current = state.commentReplies[commentId] || idleCommentReplies();
      emit({
        commentReplies: {
          ...state.commentReplies,
          [commentId]: { ...current, ...patch }
        }
      });
    }
    function persistPrefs() {
      try {
        globalThis.localStorage?.setItem(STORAGE_KEY, JSON.stringify({ prefs: state.prefs }));
      } catch {
      }
    }
    function clearNoticeTimer() {
      if (noticeTimer) {
        clearTimeout(noticeTimer);
        noticeTimer = null;
      }
    }
    function setNotice(text, tone = "info") {
      if (!text) return;
      noticeSeq += 1;
      const notice = { id: noticeSeq, text, tone };
      emit({ notice });
      clearNoticeTimer();
      noticeTimer = setTimeout(() => {
        noticeTimer = null;
        if (state.notice?.id === notice.id) emit({ notice: null });
      }, 3800);
    }
    function dismissNotice() {
      clearNoticeTimer();
      if (state.notice) emit({ notice: null });
    }
    async function callApi(path, options = {}) {
      const response = await fetch(`${API_BASE}${path}`, {
        method: options.method || "GET",
        headers: {
          "accept": "application/json",
          ...options.body !== void 0 ? { "content-type": "application/json" } : {},
          ...options.headers || {}
        },
        body: options.body !== void 0 ? JSON.stringify(options.body) : void 0,
        credentials: "same-origin",
        signal: options.signal
      });
      let data = null;
      try {
        data = await response.json();
      } catch {
        data = null;
      }
      if (!response.ok || !data || data.ok === false) {
        const error = new Error(
          typeof data?.message === "string" && data.message || typeof data?.error === "string" && data.error || getCopy(state.lang).errorGeneric
        );
        error.code = data?.code || `HTTP_${response.status}`;
        error.status = response.status;
        throw error;
      }
      return data;
    }
    function accountFromData(data) {
      return {
        status: "ready",
        loggedIn: data.loggedIn === true,
        hasSessionCookie: data.hasSessionCookie === true,
        cookieCount: Number.isFinite(Number(data.cookieCount)) ? Number(data.cookieCount) : 0,
        sessionCookieCount: Number.isFinite(Number(data.sessionCookieCount)) ? Number(data.sessionCookieCount) : 0,
        updatedAt: Number.isFinite(Number(data.updatedAt)) ? Number(data.updatedAt) : 0,
        loadError: typeof data.loadError === "string" ? data.loadError : "",
        error: "",
        user: userFromData(data.user),
        profileError: typeof data.profileError === "string" ? data.profileError : "",
        ...data.browser && typeof data.browser === "object" ? { browser: { ...idleBrowser(), ...data.browser } } : {}
      };
    }
    async function refreshAccount() {
      if (disposed || accountInFlight) return;
      accountInFlight = true;
      if (state.account.status === "idle") patchAccount({ status: "loading", error: "" });
      try {
        const data = await callApi("/account/status");
        if (disposed) return;
        patchAccount(accountFromData(data));
        if (["opening", "waiting", "confirming"].includes(state.account.browser.state)) {
          scheduleBrowserPoll();
        }
      } catch (error) {
        if (disposed) return;
        patchAccount({
          status: "error",
          error: messageOf(error, getCopy(state.lang).errorGeneric)
        });
      } finally {
        accountInFlight = false;
      }
    }
    async function refreshFeed(options = {}) {
      if (disposed || feedInFlight) return;
      feedInFlight = true;
      feedEpoch += 1;
      const epoch = feedEpoch;
      feedLoadingMore = false;
      const hadItems = state.feed.items.length > 0;
      patchFeed({
        status: hadItems ? "refreshing" : "loading",
        error: "",
        loadingMore: false,
        loadMoreError: ""
      });
      try {
        const data = await callApi("/feed");
        if (disposed || epoch !== feedEpoch) return;
        const freshItems = Array.isArray(data.items) ? data.items : [];
        const existing = state.feed.items;
        let items = freshItems;
        let hasMore = data.hasMore === true;
        let nextCursor = data.nextCursor ?? null;
        if (options.merge === true && existing.length > 0) {
          const freshById = new Map(freshItems.map((item) => [item.id, item]));
          const seen = new Set(existing.map((item) => item.id));
          items = existing.map((item) => freshById.has(item.id) ? { ...freshById.get(item.id), rank: item.rank } : item);
          for (const item of freshItems) {
            if (!item || seen.has(item.id)) continue;
            seen.add(item.id);
            items.push({ ...item, rank: items.length + 1 });
          }
          if (state.feed.hasMore && state.feed.nextCursor !== null && state.feed.nextCursor !== void 0) {
            hasMore = true;
            nextCursor = state.feed.nextCursor;
          }
        } else {
          items = freshItems.map((item, index) => ({ ...item, rank: index + 1 }));
        }
        const next = {
          status: "ready",
          items,
          fetchedAt: Number(data.fetchedAt) || Date.now(),
          error: "",
          warning: typeof data.warning === "string" ? data.warning : "",
          guestFallback: data.guestFallback === true,
          loggedIn: data.loggedIn === true,
          usedCookies: data.usedCookies === true,
          supplemented: data.supplemented === true,
          sources: Array.isArray(data.sources) ? data.sources : [],
          hasMore,
          nextCursor,
          loadingMore: false,
          loadMoreError: ""
        };
        let selectedItem = state.selectedItem;
        let selectedStale = state.selectedStale;
        if (state.selectedId) {
          const fresh = items.find((item) => item.id === state.selectedId);
          if (fresh) {
            selectedItem = fresh;
            selectedStale = false;
          } else if (selectedItem) {
            selectedStale = true;
          }
        }
        emit({ feed: next, selectedItem, selectedStale });
        if (data.account && typeof data.account === "object") {
          patchAccount(accountFromData(data.account));
        }
        if (options.notify) setNotice(getCopy(state.lang).refreshDone, "success");
      } catch (error) {
        if (disposed || epoch !== feedEpoch) return;
        const message = messageOf(error, getCopy(state.lang).feedErrorNetwork);
        patchFeed({
          status: state.feed.items.length > 0 ? "ready" : "error",
          error: message,
          loadingMore: false
        });
        if (options.notify) setNotice(message, "error");
      } finally {
        if (epoch === feedEpoch) feedInFlight = false;
      }
    }
    async function loadMoreFeed() {
      if (disposed || feedInFlight || feedLoadingMore) return;
      const cursor = state.feed.nextCursor;
      if (!state.feed.hasMore || cursor === null || cursor === void 0 || cursor === "") return;
      feedLoadingMore = true;
      const epoch = feedEpoch;
      patchFeed({ loadingMore: true, loadMoreError: "" });
      try {
        const data = await callApi(`/feed?cursor=${encodeURIComponent(String(cursor))}`);
        if (disposed || epoch !== feedEpoch) return;
        const incoming = Array.isArray(data.items) ? data.items : [];
        const seen = new Set(state.feed.items.map((item) => item.id));
        const merged = [...state.feed.items];
        let added = 0;
        for (const item of incoming) {
          if (!item || seen.has(item.id)) continue;
          seen.add(item.id);
          merged.push({ ...item, rank: merged.length + 1 });
          added += 1;
        }
        const nextCursor = data.nextCursor ?? null;
        const stalled = added === 0 && String(nextCursor) === String(cursor);
        patchFeed({
          items: merged,
          hasMore: stalled ? false : data.hasMore === true,
          nextCursor,
          loadingMore: false,
          loadMoreError: "",
          ...typeof data.warning === "string" && data.warning ? { warning: data.warning } : {},
          ...data.guestFallback !== void 0 ? { guestFallback: data.guestFallback === true } : {},
          ...data.loggedIn !== void 0 ? { loggedIn: data.loggedIn === true } : {},
          ...data.usedCookies !== void 0 ? { usedCookies: data.usedCookies === true } : {},
          ...data.supplemented !== void 0 ? { supplemented: state.feed.supplemented || data.supplemented === true } : {}
        });
      } catch (error) {
        if (disposed || epoch !== feedEpoch) return;
        patchFeed({
          loadingMore: false,
          loadMoreError: messageOf(error, getCopy(state.lang).feedLoadMoreError)
        });
      } finally {
        if (epoch === feedEpoch) feedLoadingMore = false;
      }
    }
    function setLang(lang) {
      const next = normalizeLang(lang);
      if (next !== state.lang) emit({ lang: next });
    }
    function setPrefs(patch) {
      const next = sanitizePrefs({ ...state.prefs, ...patch });
      emit({ prefs: next });
      persistPrefs();
    }
    function toggleAutoRefresh() {
      setPrefs({ autoRefresh: !state.prefs.autoRefresh });
    }
    function resetPrefs() {
      emit({ prefs: defaultPrefs() });
      persistPrefs();
    }
    function setSettingsOpen(open) {
      if (disposed) return;
      emit({ settingsOpen: Boolean(open) });
    }
    function setOpenWorkspaceAction(action) {
      openWorkspaceAction = typeof action === "function" ? action : null;
    }
    function openWorkspace() {
      emit({ settingsOpen: false });
      if (openWorkspaceAction) {
        try {
          openWorkspaceAction();
        } catch {
        }
      }
    }
    function stopBrowserPoll() {
      if (browserPollTimer) {
        clearTimeout(browserPollTimer);
        browserPollTimer = null;
      }
    }
    function scheduleBrowserPoll() {
      stopBrowserPoll();
      if (disposed) return;
      browserPollTimer = setTimeout(() => {
        browserPollTimer = null;
        void pollBrowserLogin();
      }, 1200);
    }
    async function pollBrowserLogin() {
      if (disposed) return;
      const current = state.account.browser;
      if (!["opening", "waiting", "confirming"].includes(current.state)) return;
      let data;
      try {
        data = await callApi("/account/browser/status");
      } catch (error) {
        if (disposed) return;
        patchAccount({
          browser: {
            ...current,
            state: "error",
            error: messageOf(error, getCopy(state.lang).errorGeneric)
          }
        });
        setNotice(messageOf(error, getCopy(state.lang).accountError), "error");
        return;
      }
      if (disposed) return;
      const browser = {
        ...current,
        state: data.state || "idle",
        error: typeof data.error === "string" ? data.error : "",
        openedAt: Number(data.openedAt) || current.openedAt,
        user: data.user && typeof data.user === "object" ? data.user : null
      };
      if (browser.state === "confirmed") {
        const user = browser.user || {};
        patchAccount({
          loggedIn: true,
          hasSessionCookie: true,
          cookieCount: Number(user.cookieCount) || state.account.cookieCount,
          sessionCookieCount: Number(user.sessionCookieCount) || state.account.sessionCookieCount,
          updatedAt: Number(user.updatedAt) || Date.now(),
          error: "",
          user: userFromData(user) || state.account.user,
          browser
        });
        setNotice(getCopy(state.lang).loginSuccess, "success");
        void refreshFeed({ notify: false });
        void refreshAccount();
        return;
      }
      if (browser.state === "closed") {
        patchAccount({ browser });
        setNotice(getCopy(state.lang).loginWindowClosed, "info");
        void refreshAccount();
        return;
      }
      if (browser.state === "error") {
        patchAccount({ browser });
        setNotice(browser.error || getCopy(state.lang).accountError, "error");
        return;
      }
      if (browser.state === "idle") {
        patchAccount({ browser });
        return;
      }
      patchAccount({ browser });
      scheduleBrowserPoll();
    }
    async function startBrowserLogin() {
      if (disposed) return false;
      if (["opening", "waiting", "confirming"].includes(state.account.browser.state)) return true;
      patchAccount({
        error: "",
        browser: { ...idleBrowser(), state: "opening", openedAt: Date.now() }
      });
      try {
        const data = await callApi("/account/browser/start", { method: "POST", body: {} });
        if (disposed) return false;
        patchAccount({
          browser: {
            ...idleBrowser(),
            state: data.state || "opening",
            error: typeof data.error === "string" ? data.error : "",
            openedAt: Number(data.openedAt) || Date.now(),
            user: data.user && typeof data.user === "object" ? data.user : null
          }
        });
        if (data.state === "error") {
          setNotice(data.error || getCopy(state.lang).startLoginFailed, "error");
          return false;
        }
        scheduleBrowserPoll();
        return true;
      } catch (error) {
        if (disposed) return false;
        const message = messageOf(error, getCopy(state.lang).startLoginFailed);
        patchAccount({ browser: { ...idleBrowser(), state: "error", error: message } });
        setNotice(message, "error");
        return false;
      }
    }
    async function cancelBrowserLogin() {
      if (disposed) return;
      stopBrowserPoll();
      try {
        const data = await callApi("/account/browser/cancel", { method: "POST", body: {} });
        if (disposed) return;
        patchAccount({ browser: { ...idleBrowser(), ...data || {} } });
      } catch (error) {
        if (disposed) return;
        patchAccount({
          browser: {
            ...idleBrowser(),
            state: "error",
            error: messageOf(error, getCopy(state.lang).errorGeneric)
          }
        });
      }
    }
    async function logout() {
      if (disposed) return;
      stopBrowserPoll();
      try {
        const data = await callApi("/account/logout", { method: "POST", body: {} });
        if (disposed) return;
        patchAccount({
          ...accountFromData(data),
          browser: idleBrowser()
        });
        setNotice(getCopy(state.lang).logoutSuccess, "success");
        void refreshFeed({ notify: false });
      } catch (error) {
        if (disposed) return;
        setNotice(messageOf(error, getCopy(state.lang).errorGeneric), "error");
      }
    }
    function setAccountModalOpen(open) {
      if (disposed) return;
      emit({ accountModalOpen: Boolean(open) });
    }
    function stopAnalysisFor(itemId, status = "stopped") {
      analysisSeq += 1;
      if (analysisController) {
        try {
          analysisController.abort();
        } catch {
        }
        analysisController = null;
      }
      if (!itemId) return;
      const current = state.analyses[itemId];
      if (!current || current.status !== "running") return;
      emit({
        analyses: {
          ...state.analyses,
          [itemId]: {
            ...current,
            status,
            stopped: status === "stopped",
            finishedAt: Date.now()
          }
        }
      });
    }
    function stopAnalysis() {
      if (state.selectedId) stopAnalysisFor(state.selectedId, "stopped");
    }
    async function loadArticle(id) {
      if (disposed || !id) return;
      const current = state.articles[id];
      if (current?.status === "ready" || current?.status === "loading" || articleInFlight.has(id)) return;
      articleInFlight.add(id);
      const epoch = articleEpoch;
      emit({
        articles: {
          ...state.articles,
          [id]: { status: "loading", data: null, error: "" }
        }
      });
      try {
        const data = await callApi(`/article?id=${encodeURIComponent(id)}`);
        if (disposed || epoch !== articleEpoch) return;
        emit({
          articles: {
            ...state.articles,
            [id]: { status: "ready", data, error: "" }
          }
        });
      } catch (error) {
        if (disposed || epoch !== articleEpoch) return;
        emit({
          articles: {
            ...state.articles,
            [id]: {
              status: "error",
              data: null,
              error: messageOf(error, getCopy(state.lang).articleErrorTitle)
            }
          }
        });
      } finally {
        articleInFlight.delete(id);
      }
    }
    function selectItem(id) {
      if (disposed) return;
      const item = state.feed.items.find((entry) => entry.id === id) || (state.selectedItem?.id === id ? state.selectedItem : null);
      if (!item) return;
      if (state.selectedId && state.selectedId !== id) {
        stopAnalysisFor(state.selectedId, "stopped");
      }
      emit({
        selectedId: id,
        selectedItem: item,
        selectedStale: false
      });
      void loadArticle(id);
    }
    function clearAgent() {
      if (disposed) return;
      stopAnalysis();
      articleEpoch += 1;
      articleInFlight.clear();
      emit({
        selectedId: "",
        selectedItem: null,
        selectedStale: false,
        analyses: {},
        articles: {},
        commentsOpen: false,
        comments: idleComments(),
        commentReplies: {}
      });
    }
    async function fetchCommentsPage(itemId, offset, append) {
      if (disposed) return;
      try {
        const data = await callApi(
          `/comments?id=${encodeURIComponent(itemId)}&offset=${encodeURIComponent(String(offset))}&count=20`
        );
        if (disposed || state.comments.itemId !== itemId) return;
        const incoming = Array.isArray(data.comments) ? data.comments : [];
        const base = append ? state.comments.items : [];
        const seen = new Set(base.map((item) => item.id));
        const items = [...base];
        for (const comment of incoming) {
          if (!comment || seen.has(comment.id)) continue;
          seen.add(comment.id);
          items.push(comment);
        }
        patchComments({
          status: "ready",
          items,
          total: Number(data.total) || items.length,
          hasMore: data.hasMore === true,
          nextOffset: data.nextOffset ?? offset + incoming.length,
          error: "",
          loadingMore: false,
          loadMoreError: ""
        });
      } catch (error) {
        if (disposed || state.comments.itemId !== itemId) return;
        const message = messageOf(error, getCopy(state.lang).commentsError);
        if (append) patchComments({ loadingMore: false, loadMoreError: message });
        else patchComments({ status: "error", error: message, loadingMore: false });
      }
    }
    function openComments(itemId) {
      if (disposed || !itemId) return;
      emit({
        commentsOpen: true,
        comments: { ...idleComments(), itemId, status: "loading" },
        commentReplies: {}
      });
      void fetchCommentsPage(itemId, 0, false);
    }
    function closeComments() {
      if (disposed) return;
      emit({ commentsOpen: false });
    }
    function loadMoreComments() {
      if (disposed || !state.comments.itemId || !state.comments.hasMore || state.comments.loadingMore) return;
      patchComments({ loadingMore: true, loadMoreError: "" });
      void fetchCommentsPage(state.comments.itemId, state.comments.nextOffset, true);
    }
    function retryComments() {
      if (disposed || !state.comments.itemId) return;
      patchComments({
        status: "loading",
        error: "",
        items: [],
        total: 0,
        hasMore: false,
        nextOffset: 0,
        loadingMore: false,
        loadMoreError: ""
      });
      void fetchCommentsPage(state.comments.itemId, 0, false);
    }
    async function loadCommentReplies(commentId, offset = 0, append = false) {
      if (disposed || !commentId) return;
      const current = state.commentReplies[commentId] || idleCommentReplies();
      if (append && current.loadingMore) return;
      if (append) {
        patchCommentReplies(commentId, { loadingMore: true, loadMoreError: "" });
      } else {
        patchCommentReplies(commentId, {
          status: "loading",
          items: [],
          hasMore: false,
          nextOffset: 0,
          error: "",
          loadingMore: false,
          loadMoreError: ""
        });
      }
      try {
        const data = await callApi(
          `/comments/replies?commentId=${encodeURIComponent(commentId)}&offset=${encodeURIComponent(String(offset))}&count=20`
        );
        if (disposed) return;
        const latest = state.commentReplies[commentId] || idleCommentReplies();
        const incoming = Array.isArray(data.replies) ? data.replies : [];
        const base = append ? latest.items : [];
        const seen = new Set(base.map((item) => item.id));
        const items = [...base];
        for (const reply of incoming) {
          if (!reply || seen.has(reply.id)) continue;
          seen.add(reply.id);
          items.push(reply);
        }
        patchCommentReplies(commentId, {
          status: "ready",
          items,
          hasMore: data.hasMore === true,
          nextOffset: data.nextOffset ?? offset + incoming.length,
          error: "",
          loadingMore: false,
          loadMoreError: ""
        });
      } catch (error) {
        if (disposed) return;
        const message = messageOf(error, getCopy(state.lang).commentsRepliesError);
        if (append) patchCommentReplies(commentId, { loadingMore: false, loadMoreError: message });
        else patchCommentReplies(commentId, { status: "error", error: message, loadingMore: false });
      }
    }
    async function replyToComment(payload) {
      if (disposed) return null;
      const c = getCopy(state.lang);
      let data;
      try {
        data = await callApi("/comments/reply", { method: "POST", body: payload });
      } catch (error) {
        throw new Error(messageOf(error, c.commentsReplyError));
      }
      if (disposed) return data;
      const commentId = String(payload?.commentId || "");
      const reply = data?.reply && typeof data.reply === "object" ? data.reply : null;
      if (reply && commentId) {
        const current = state.commentReplies[commentId] || idleCommentReplies();
        const items = [...current.items];
        if (!items.some((item) => item.id === reply.id)) items.push(reply);
        patchCommentReplies(commentId, {
          status: "ready",
          items,
          hasMore: current.hasMore,
          nextOffset: current.nextOffset,
          error: "",
          loadingMore: false,
          loadMoreError: ""
        });
        patchComments({
          items: state.comments.items.map((comment) => comment.id === commentId ? { ...comment, replyCount: (Number(comment.replyCount) || 0) + 1 } : comment)
        });
      } else if (commentId) {
        void loadCommentReplies(commentId, 0, false);
      }
      return data;
    }
    async function postComment(payload) {
      if (disposed) return null;
      const c = getCopy(state.lang);
      let data;
      try {
        data = await callApi("/comments/post", { method: "POST", body: payload });
      } catch (error) {
        throw new Error(messageOf(error, c.commentsPostError));
      }
      if (disposed) return data;
      const comment = data?.comment && typeof data.comment === "object" ? data.comment : null;
      if (comment && state.comments.itemId === String(payload?.itemId || "")) {
        const existing = state.comments.items;
        if (!existing.some((item) => item.id === comment.id)) {
          patchComments({
            items: [comment, ...existing],
            total: (Number(state.comments.total) || existing.length) + 1
          });
        }
      }
      return data;
    }
    function setAnalysis(itemId, patch) {
      const current = state.analyses[itemId] || idleAnalysis();
      emit({
        analyses: {
          ...state.analyses,
          [itemId]: { ...current, ...patch }
        }
      });
    }
    async function startAnalysis(question) {
      if (disposed) return;
      const item = state.selectedItem;
      if (!item) return;
      const itemId = item.id;
      const article = state.articles[itemId]?.data;
      const lang = state.lang;
      const c = getCopy(lang);
      const ask = typeof question === "string" ? question.trim() : "";
      if (analysisController) {
        try {
          analysisController.abort();
        } catch {
        }
        analysisController = null;
      }
      analysisSeq += 1;
      const token = analysisSeq;
      const controller = new AbortController();
      analysisController = controller;
      const initial = {
        ...idleAnalysis(),
        status: "running",
        ask,
        question: ask || c.analysisDefaultQuestion,
        startedAt: Date.now()
      };
      setAnalysis(itemId, initial);
      let reader = null;
      try {
        const response = await fetch(`${API_BASE}/analyze`, {
          method: "POST",
          headers: { "content-type": "application/json", "accept": "text/event-stream" },
          body: JSON.stringify({
            item: { ...item, content: article?.text || "" },
            question: ask,
            lang
          }),
          credentials: "same-origin",
          signal: controller.signal
        });
        if (token !== analysisSeq) return;
        const contentType = response.headers?.get?.("content-type") || "";
        if (!response.ok || !contentType.includes("text/event-stream") || !response.body) {
          let data = null;
          try {
            data = await response.json();
          } catch {
            data = null;
          }
          if (token !== analysisSeq) return;
          setAnalysis(itemId, {
            ...initial,
            status: "error",
            error: data?.message || getCopy(lang).analysisEmptyError,
            finishedAt: Date.now()
          });
          return;
        }
        reader = response.body.getReader();
        const decoder = new TextDecoder();
        let buffer = "";
        let answer = "";
        let done = false;
        while (!done) {
          const { value, done: streamDone } = await reader.read();
          if (token !== analysisSeq) return;
          if (streamDone) break;
          buffer += decoder.decode(value, { stream: true });
          const parsed = parseSseEvents(buffer);
          buffer = parsed.rest;
          for (const entry of parsed.events) {
            if (token !== analysisSeq) return;
            const payload = entry.payload || {};
            if (entry.event === "meta") {
              setAnalysis(itemId, {
                provider: typeof payload.provider === "string" ? payload.provider : "",
                model: typeof payload.model === "string" ? payload.model : ""
              });
            } else if (entry.event === "delta") {
              const text = typeof payload.text === "string" ? payload.text : "";
              if (text) {
                answer += text;
                setAnalysis(itemId, { text: answer });
              }
            } else if (entry.event === "done") {
              if (typeof payload.text === "string") answer = payload.text;
              setAnalysis(itemId, {
                status: "done",
                text: answer,
                error: "",
                truncated: Boolean(payload.truncated),
                finishedAt: Date.now()
              });
              done = true;
              break;
            } else if (entry.event === "error") {
              setAnalysis(itemId, {
                status: "error",
                text: answer,
                error: typeof payload.message === "string" ? payload.message : getCopy(lang).analysisEmptyError,
                finishedAt: Date.now()
              });
              done = true;
              break;
            }
          }
        }
      } catch (error) {
        if (token !== analysisSeq) return;
        if (error?.name === "AbortError") {
          const current = state.analyses[itemId];
          if (current?.status === "running") {
            setAnalysis(itemId, {
              status: "stopped",
              stopped: true,
              finishedAt: Date.now()
            });
          }
          return;
        }
        setAnalysis(itemId, {
          status: "error",
          error: messageOf(error, getCopy(lang).analysisEmptyError),
          finishedAt: Date.now()
        });
      } finally {
        if (token === analysisSeq) analysisController = null;
        try {
          reader?.releaseLock?.();
        } catch {
        }
      }
    }
    function init() {
      if (disposed || initialized) return;
      initialized = true;
      void Promise.allSettled([refreshAccount(), refreshFeed()]);
    }
    function ensureLoaded() {
      if (state.feed.status === "idle" && !feedInFlight) void refreshFeed();
      if (state.account.status === "idle" && !accountInFlight) void refreshAccount();
    }
    function dispose() {
      disposed = true;
      stopBrowserPoll();
      clearNoticeTimer();
      analysisSeq += 1;
      try {
        analysisController?.abort();
      } catch {
      }
      analysisController = null;
      articleInFlight.clear();
      listeners.clear();
    }
    return {
      getState,
      subscribe,
      init,
      ensureLoaded,
      dispose,
      setLang,
      refreshAccount,
      refreshFeed,
      loadMoreFeed,
      toggleAutoRefresh,
      setPrefs,
      resetPrefs,
      setSettingsOpen,
      setOpenWorkspaceAction,
      openWorkspace,
      selectItem,
      loadArticle,
      clearAgent,
      openComments,
      closeComments,
      loadMoreComments,
      retryComments,
      loadCommentReplies,
      replyToComment,
      postComment,
      startAnalysis,
      stopAnalysis,
      setAccountModalOpen,
      startBrowserLogin,
      cancelBrowserLogin,
      logout,
      setNotice,
      dismissNotice
    };
  }

  // src/client/styles.js
  var CSS = `
.tt-root, .tt-settings-section {
  --tt-bg: var(--dsw-alias-bg-base, #151517);
  --tt-surface1: var(--dsw-alias-bg-layer-1, #232324);
  --tt-surface2: var(--dsw-alias-bg-layer-2, #2c2c2e);
  --tt-surface3: var(--dsw-alias-bg-layer-3, #353536);
  --tt-overlay: var(--dsw-alias-bg-layer-1, #232324);
  --tt-border: var(--dsw-alias-border-l1, rgba(127, 127, 127, .22));
  --tt-border-strong: var(--dsw-alias-border-l2, rgba(127, 127, 127, .38));
  --tt-text: var(--dsw-alias-label-primary, #f5f6f8);
  --tt-text2: var(--dsw-alias-label-secondary, #cfd6de);
  --tt-text3: var(--dsw-alias-label-tertiary, #9aa1aa);
  --tt-text4: var(--dsw-alias-label-caption, #7c838c);
  --tt-brand: #4d6bfe;
  --tt-brand-soft: color-mix(in srgb, var(--tt-brand) 14%, transparent);
  --tt-live: var(--dsw-alias-state-error-primary, #e5484d);
  --tt-live-soft: color-mix(in srgb, var(--tt-live) 12%, transparent);
  --tt-success: var(--dsw-alias-state-success-primary, #22c55e);
  --tt-success-soft: color-mix(in srgb, var(--tt-success) 12%, transparent);
  --tt-warn: var(--dsw-alias-state-warn-primary, #f0a020);
  --tt-warn-soft: color-mix(in srgb, var(--tt-warn) 12%, transparent);
  --tt-hover: var(--dsw-alias-interactive-bg-hover, rgba(127, 127, 127, .1));
  --tt-input: var(--dsw-specific-input-major, var(--dsw-alias-bg-layer-2, #2c2c2e));
  --tt-shadow: var(--dsw-elevation-prominent, 0 20px 60px rgba(0, 0, 0, .38));
  --tt-sans: var(--dsh-font-family-text, var(--dsw-font-family, -apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif));
  --tt-serif: "Source Han Serif SC", "Noto Serif SC", "Songti SC", "STSong", "SimSun", serif;
  --tt-mono: var(--ds-font-family-code, "SF Mono", "JetBrains Mono", Consolas, "Microsoft YaHei", monospace);
}

.tt-root {
  position: relative;
  height: 100%;
  min-height: 0;
  display: flex;
  flex-direction: column;
  overflow: hidden;
  background: var(--tt-bg);
  color: var(--tt-text);
  font-family: var(--tt-sans);
  font-size: 14px;
  line-height: 1.5;
  -webkit-font-smoothing: antialiased;
}
.tt-root *, .tt-root *::before, .tt-root *::after { box-sizing: border-box; }
.tt-root button, .tt-root input { font-family: inherit; }
.tt-root button { color: inherit; }
.tt-root button:disabled { cursor: default; }
.tt-root a { color: inherit; }
.tt-root ::selection { background: var(--tt-brand-soft); }
.tt-settings-section {
  min-height: 100%;
  padding: 18px 24px 30px;
  background: var(--tt-bg);
  color: var(--tt-text);
  font-family: var(--tt-sans);
}
.tt-settings-section *, .tt-settings-section *::before, .tt-settings-section *::after { box-sizing: border-box; }
.tt-settings-section button, .tt-settings-section input, .tt-settings-section select { font-family: inherit; }
.tt-settings-section-inner { width: 100%; max-width: 720px; margin: 0 auto; }
.tt-root button:focus-visible,
.tt-root a:focus-visible,
.tt-root input:focus-visible {
  outline: 2px solid var(--tt-brand);
  outline-offset: 2px;
}
.tt-settings-section button:focus-visible,
.tt-settings-section select:focus-visible {
  outline: 2px solid var(--tt-brand);
  outline-offset: 2px;
}

.tt-eyebrow {
  font-family: var(--tt-mono);
  font-size: 10px;
  font-weight: 500;
  letter-spacing: .14em;
  line-height: 1.4;
  text-transform: uppercase;
  color: var(--tt-text4);
}

.tt-topbar {
  flex: none;
  min-height: 58px;
  padding: 0 20px;
  display: flex;
  align-items: center;
  gap: 12px;
  border-bottom: 1px solid var(--tt-border);
  background: var(--tt-bg);
  min-width: 0;
}
.tt-brand {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
  flex: none;
}
.tt-brand-mark {
  width: 28px;
  height: 28px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 9px;
  background: var(--tt-live);
  color: #fff;
}
.tt-brand-name {
  font-size: 14px;
  font-weight: 650;
  letter-spacing: -.02em;
  white-space: nowrap;
}
.tt-brand-sub {
  color: var(--tt-text3);
  font-size: 12px;
  white-space: nowrap;
  padding-left: 9px;
  border-left: 1px solid var(--tt-border);
}
.tt-crumb {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  min-width: 0;
  color: var(--tt-text3);
  font-size: 12px;
  white-space: nowrap;
}
.tt-crumb-sep { color: var(--tt-text4); }
.tt-topbar-spacer { flex: 1 1 auto; min-width: 4px; }
.tt-top-btn {
  height: 32px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-top-btn:hover:not(:disabled) {
  background: var(--tt-surface2);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-top-btn:disabled { opacity: .55; }
.tt-top-icon {
  position: relative;
  width: 34px;
  height: 34px;
  padding: 0;
  border-radius: 10px;
}
.tt-top-icon.is-on {
  background: var(--tt-brand-soft);
  border-color: color-mix(in srgb, var(--tt-brand) 35%, var(--tt-border));
  color: var(--tt-brand);
}
.tt-icon-dot {
  position: absolute;
  top: 6px;
  right: 6px;
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tt-text4);
}
.tt-icon-dot.is-on {
  background: var(--tt-success);
  box-shadow: 0 0 0 2px var(--tt-bg);
}
.tt-account-btn {
  position: relative;
  width: 34px;
  height: 34px;
  padding: 0;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  line-height: 1;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-account-btn:hover {
  background: var(--tt-surface2);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-account-avatar {
  display: grid;
  place-items: center;
  overflow: hidden;
  flex: none;
  border-radius: 50%;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-account-avatar img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
  border-radius: 50%;
}
.tt-account-btn .tt-account-avatar {
  width: 24px;
  height: 24px;
}
.tt-account-dot {
  position: absolute;
  right: 4px;
  bottom: 4px;
  width: 7px;
  height: 7px;
  border-radius: 50%;
  background: var(--tt-text4);
  box-shadow: 0 0 0 2px var(--tt-surface1);
}
.tt-account-dot.is-on { background: var(--tt-success); }
.tt-account-btn.is-logged { color: var(--tt-text); }

.tt-body {
  flex: 1 1 auto;
  min-height: 0;
  display: grid;
  grid-template-columns: minmax(0, 1fr) clamp(380px, 36vw, 520px);
}
.tt-agent {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  position: relative;
  background: var(--tt-bg);
}
.tt-news {
  min-width: 0;
  min-height: 0;
  display: flex;
  flex-direction: column;
  border-left: 1px solid var(--tt-border);
  background: var(--tt-bg);
  background: color-mix(in srgb, var(--tt-bg) 94%, var(--tt-surface1));
}

/* Agent transcript */
.tt-agent-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 26px 36px 6px 40px;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-agent-scroll::-webkit-scrollbar,
.tt-news-scroll::-webkit-scrollbar { width: 9px; }
.tt-agent-scroll::-webkit-scrollbar-thumb,
.tt-news-scroll::-webkit-scrollbar-thumb {
  background: var(--tt-border-strong);
  border-radius: 999px;
  border: 2px solid transparent;
  background-clip: content-box;
}
.tt-thread {
  width: 100%;
  max-width: 720px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 18px;
}
.tt-request {
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;
}
.tt-request-label {
  font-size: 11px;
  color: var(--tt-text4);
}
.tt-user-msg {
  max-width: min(82%, 480px);
  padding: 10px 14px;
  border: 1px solid var(--tt-border);
  border-radius: 18px 18px 6px 18px;
  background: var(--tt-surface2);
  color: var(--tt-text);
  font-size: 13px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-goal {
  position: relative;
  padding: 17px 20px 18px 22px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
  overflow: hidden;
}
.tt-goal::before {
  content: "";
  position: absolute;
  left: 0;
  top: 0;
  bottom: 0;
  width: 3px;
  background: var(--tt-brand);
}
.tt-goal-title {
  margin: 6px 0 6px;
  font-family: var(--tt-serif);
  font-size: 23px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: -.01em;
  color: var(--tt-text);
  text-wrap: balance;
}
.tt-goal-body {
  margin: 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.75;
  max-width: 600px;
}
.tt-process {
  display: flex;
  flex-direction: column;
  gap: 1px;
  padding: 0 4px;
}
.tt-proc-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-height: 29px;
  min-width: 0;
  color: var(--tt-text2);
  font-size: 12.5px;
  line-height: 1.5;
}
.tt-proc-icon {
  width: 16px;
  height: 16px;
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-text3);
}
.tt-proc-title {
  flex: none;
  font-weight: 500;
  color: var(--tt-text2);
}
.tt-proc-detail {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text3);
  font-size: 12px;
}
.tt-proc-state {
  margin-left: auto;
  flex: none;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
  white-space: nowrap;
}
.tt-proc-state.is-error { color: var(--tt-live); }
.tt-proc-state.is-done { color: var(--tt-text3); }
.tt-check {
  width: 14px;
  height: 14px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 50%;
  background: var(--tt-success-soft);
  color: var(--tt-success);
}
.tt-proc-error-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  background: var(--tt-live);
}
.tt-spinner {
  width: 13px;
  height: 13px;
  display: inline-block;
  flex: none;
  border-radius: 50%;
  border: 1.6px solid currentColor;
  border-top-color: transparent;
  animation: tt-spin .75s linear infinite;
  opacity: .9;
}
.tt-spin { animation: tt-spin .9s linear infinite; }

.tt-agent-empty {
  margin-top: 4px;
  padding: 28px 24px 26px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  border: 1px dashed var(--tt-border-strong);
  border-radius: 16px;
  background: var(--tt-bg);
  background: color-mix(in srgb, var(--tt-surface1) 55%, transparent);
}
.tt-agent-empty-icon {
  width: 44px;
  height: 44px;
  margin-bottom: 11px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-agent-empty-title {
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
}
.tt-agent-empty-body {
  max-width: 360px;
  margin: 6px auto 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.75;
}
.tt-agent-empty-hint {
  margin-top: 14px;
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--tt-text4);
  font-size: 11.5px;
}

/* Detail */
.tt-detail {
  border: 1px solid var(--tt-border);
  border-radius: 18px;
  background: var(--tt-surface1);
  overflow: hidden;
  animation: tt-detail-in .22s ease both;
}
.tt-detail-head {
  padding: 20px 22px 16px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-detail-top {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-bottom: 10px;
}
.tt-detail-badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--tt-text2);
  font-family: var(--tt-mono);
  font-size: 10px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.tt-live-dot {
  width: 6px;
  height: 6px;
  display: inline-block;
  flex: none;
  border-radius: 50%;
  background: var(--tt-live);
  box-shadow: 0 0 0 3px var(--tt-live-soft);
}
.tt-pill {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 8px;
  border-radius: 6px;
  border: 1px solid var(--tt-border);
  background: var(--tt-surface2);
  color: var(--tt-text2);
  font-size: 10.5px;
  line-height: 1;
  white-space: nowrap;
}
.tt-detail-channel {
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-stale {
  margin-left: auto;
  color: var(--tt-warn);
  font-size: 11px;
  white-space: nowrap;
}
.tt-detail-title {
  margin: 0;
  color: var(--tt-text);
  font-family: var(--tt-serif);
  font-size: 26px;
  font-weight: 650;
  line-height: 1.42;
  letter-spacing: -.015em;
  text-wrap: balance;
  overflow-wrap: anywhere;
}
.tt-detail.is-title-small .tt-detail-title { font-size: 20px; }
.tt-detail.is-title-medium .tt-detail-title { font-size: 24px; }
.tt-detail.is-title-large .tt-detail-title { font-size: 28px; }
.tt-detail-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 6px 13px;
  margin-top: 12px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.5;
}
.tt-meta-item {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  min-width: 0;
}
.tt-detail-body { padding: 18px 22px 20px; }
.tt-detail-cover {
  margin: 0 0 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-detail-cover img {
  width: 100%;
  max-height: 280px;
  display: block;
  object-fit: cover;
}
.tt-detail-abstract {
  margin: 0;
  color: var(--tt-text2);
  font-size: 14.5px;
  line-height: 1.88;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-detail-body.is-body-small .tt-detail-abstract { font-size: 13px; }
.tt-detail-body.is-body-medium .tt-detail-abstract { font-size: 14.5px; }
.tt-detail-body.is-body-large .tt-detail-abstract { font-size: 16.5px; }
.tt-detail-body.is-body-small .tt-article-body p { font-size: 13px; }
.tt-detail-body.is-body-medium .tt-article-body p { font-size: 14.5px; }
.tt-detail-body.is-body-large .tt-article-body p { font-size: 16.5px; }
.tt-detail-abstract.is-empty {
  color: var(--tt-text3);
  font-size: 13px;
  line-height: 1.8;
}
.tt-detail-tags {
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
  margin-top: 14px;
}
.tt-tag {
  display: inline-flex;
  align-items: center;
  height: 24px;
  padding: 0 9px;
  border-radius: 7px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11px;
  white-space: nowrap;
}
.tt-detail-actions {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.tt-link-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  height: 30px;
  padding: 0 11px;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  text-decoration: none;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-link-btn:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}

/* In-app original article */
.tt-article {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--tt-border);
}
.tt-article-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}
.tt-article-icon {
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-text2);
}
.tt-article-title {
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-article-meta {
  margin-left: auto;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
}
.tt-article-body { margin-top: 12px; }
.tt-article-body p {
  margin: 0 0 14px;
  color: var(--tt-text);
  font-size: 14px;
  line-height: 1.9;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-article-body p:last-child { margin-bottom: 0; }
.tt-article-body.is-large .tt-article-figure { max-width: 100%; }
.tt-article-body.is-medium .tt-article-figure { max-width: 86%; margin-left: auto; margin-right: auto; }
.tt-article-body.is-small .tt-article-figure { max-width: 64%; margin-left: auto; margin-right: auto; }
.tt-image-block { margin: 4px 0 14px; }
.tt-image-toggle {
  min-height: 34px;
  margin: 0 0 14px;
  padding: 0 11px;
  display: flex;
  align-items: center;
  gap: 7px;
  width: 100%;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  cursor: pointer;
  transition: background .15s ease, border-color .15s ease, color .15s ease;
}
.tt-image-toggle:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-image-toggle span { flex: 1; text-align: left; }
.tt-image-toggle svg:first-child { color: var(--tt-brand); }
.tt-image-toggle.tt-image-inline {
  width: auto;
  min-height: 28px;
  margin: 0 0 8px;
  padding: 0 8px;
  display: inline-flex;
  justify-content: flex-start;
  gap: 5px;
  border-radius: 8px;
  background: var(--tt-surface1);
  font-size: 11.5px;
}
.tt-image-toggle.tt-image-inline span {
  flex: none;
  text-align: left;
}
.tt-image-toggle.tt-image-inline svg:last-child { color: var(--tt-text4); }
.tt-image-block .tt-article-figure { margin: 0 0 14px; }
.tt-video-wrap {
  margin: 12px 0 14px;
}
.tt-video {
  width: 100%;
  max-height: 420px;
  display: block;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: #000;
}
.tt-video-note {
  margin-top: 6px;
  color: var(--tt-text4);
  font-size: 10.5px;
  line-height: 1.5;
}
.tt-video-error {
  margin: 12px 0 14px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 8px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
}
.tt-article-images-note {
  margin: 0 0 14px;
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
}
.tt-article-figure {
  margin: 4px 0 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-article-figure img {
  width: 100%;
  height: auto;
  display: block;
}
.tt-article-end {
  margin-top: 16px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
  letter-spacing: .1em;
  text-align: center;
}
.tt-article-loading {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin-top: 12px;
}
.tt-article-loading-label {
  display: flex;
  align-items: center;
  gap: 7px;
  margin-bottom: 2px;
  color: var(--tt-text3);
  font-size: 12px;
}
.tt-article-loading > span {
  height: 10px;
  display: block;
  border-radius: 5px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-article-loading > span:nth-of-type(1) { width: 92%; }
.tt-article-loading > span:nth-of-type(2) { width: 76%; animation-delay: .16s; }
.tt-article-loading > span:nth-of-type(3) { width: 54%; animation-delay: .32s; }
.tt-article-error {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 6px;
  margin-top: 12px;
  padding: 11px 12px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
}
.tt-article-error-title { font-weight: 600; }
.tt-article-error-msg { color: var(--tt-text3); overflow-wrap: anywhere; }

/* Agent analysis */
.tt-analysis {
  margin-top: 20px;
  padding-top: 18px;
  border-top: 1px solid var(--tt-border);
}
.tt-analysis-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  min-width: 0;
}
.tt-analysis-icon {
  display: grid;
  place-items: center;
  flex: none;
  color: var(--tt-brand);
}
.tt-analysis-title {
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-analysis-model {
  margin-left: auto;
  max-width: 100%;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10px;
}
.tt-analysis-idle { margin-top: 10px; }
.tt-analysis-idle-title {
  color: var(--tt-text2);
  font-size: 13px;
  font-weight: 500;
}
.tt-analysis-idle-body {
  margin: 4px 0 11px;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.75;
}
.tt-primary-btn {
  min-height: 32px;
  padding: 0 12px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid transparent;
  border-radius: 9px;
  background: var(--tt-brand);
  color: #fff;
  font-size: 12px;
  font-weight: 500;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: filter .15s ease, opacity .15s ease;
}
.tt-primary-btn:hover:not(:disabled) { filter: brightness(1.08); }
.tt-primary-btn:disabled { opacity: .5; }
.tt-ghost-btn {
  min-height: 30px;
  padding: 0 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-ghost-btn:hover:not(:disabled) {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-ghost-btn:disabled { opacity: .5; }
.tt-ghost-btn.is-danger { color: var(--tt-live); }
.tt-ghost-btn.is-danger:hover:not(:disabled) { background: var(--tt-live-soft); border-color: color-mix(in srgb, var(--tt-live) 35%, var(--tt-border)); }
.tt-analysis-status-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 11px;
  color: var(--tt-text2);
  font-size: 12px;
}
.tt-analysis-question-inline {
  flex: 1 1 100%;
  min-width: 0;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
  overflow-wrap: anywhere;
}
.tt-analysis-answer {
  margin-top: 11px;
  color: var(--tt-text);
  font-size: 13.5px;
  line-height: 1.88;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-analysis-waiting {
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin-top: 13px;
}
.tt-analysis-waiting span {
  height: 9px;
  border-radius: 5px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-analysis-waiting span:nth-child(1) { width: 86%; }
.tt-analysis-waiting span:nth-child(2) { width: 68%; animation-delay: .18s; }
.tt-analysis-waiting span:nth-child(3) { width: 42%; animation-delay: .36s; }
.tt-analysis-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
  margin-top: 11px;
}
.tt-analysis-question {
  display: flex;
  flex-direction: column;
  gap: 2px;
  margin-top: 11px;
  padding: 8px 10px;
  border-left: 2px solid var(--tt-border-strong);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-analysis-question span:first-child {
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 9.5px;
  letter-spacing: .08em;
  text-transform: uppercase;
}
.tt-analysis-note {
  margin-top: 9px;
  padding: 8px 10px;
  border-radius: 9px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
  font-size: 11.5px;
  line-height: 1.65;
}
.tt-analysis-error {
  margin-top: 10px;
  padding: 9px 11px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 28%, transparent);
  border-radius: 10px;
  background: var(--tt-live-soft);
  color: var(--tt-text);
  font-size: 12px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}

/* Composer */
.tt-composer-dock {
  flex: none;
  padding: 8px 36px 14px 40px;
  background: linear-gradient(to top, var(--tt-bg) 78%, transparent);
  position: relative;
  z-index: 2;
}
.tt-quick-row {
  max-width: 720px;
  margin: 0 auto 8px;
  display: flex;
  flex-wrap: wrap;
  gap: 6px;
}
.tt-quick-chip {
  height: 28px;
  padding: 0 9px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: transparent;
  color: var(--tt-text2);
  font-size: 11.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-quick-chip:hover:not(:disabled) {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
  color: var(--tt-text);
}
.tt-quick-chip:disabled { opacity: .42; }
.tt-quick-chip svg { color: var(--tt-brand); }
.tt-composer {
  max-width: 720px;
  min-height: 48px;
  margin: 0 auto;
  padding: 0 8px 0 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--tt-border);
  border-radius: 18px;
  background: var(--tt-input);
  transition: border-color .15s ease, box-shadow .15s ease;
}
.tt-composer:focus-within {
  border-color: color-mix(in srgb, var(--tt-brand) 65%, var(--tt-border));
  box-shadow: 0 0 0 3px var(--tt-brand-soft);
}
.tt-composer input {
  flex: 1 1 auto;
  min-width: 0;
  height: 44px;
  padding: 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--tt-text);
  font-size: 13px;
}
.tt-composer input::placeholder { color: var(--tt-text3); }
.tt-composer input:disabled { opacity: .68; }
.tt-send-btn {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  flex: none;
  border: 0;
  border-radius: 50%;
  background: var(--tt-brand);
  color: #fff;
  cursor: pointer;
  transition: filter .15s ease, opacity .15s ease;
}
.tt-send-btn:hover:not(:disabled) { filter: brightness(1.08); }
.tt-send-btn:disabled { opacity: .35; }
.tt-clear-btn {
  width: 32px;
  height: 32px;
  display: grid;
  place-items: center;
  flex: none;
  border: 1px solid transparent;
  border-radius: 50%;
  background: transparent;
  color: var(--tt-text3);
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-clear-btn:hover:not(:disabled) {
  background: var(--tt-live-soft);
  border-color: color-mix(in srgb, var(--tt-live) 30%, transparent);
  color: var(--tt-live);
}
.tt-clear-btn:disabled {
  opacity: .3;
  cursor: default;
}
.tt-composer-hint {
  max-width: 720px;
  margin: 6px auto 0;
  color: var(--tt-text4);
  font-size: 10.5px;
  line-height: 1.5;
  text-align: center;
}

/* News pane */
.tt-news-head {
  flex: none;
  padding: 17px 18px 12px 20px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-news-eyebrow-row {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 6px 9px;
  margin-bottom: 5px;
}
.tt-news-source {
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-news-title-row {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}
.tt-news-live-dot {
  width: 7px;
  height: 7px;
  flex: none;
  border-radius: 50%;
  background: var(--tt-live);
  box-shadow: 0 0 0 4px var(--tt-live-soft);
}
.tt-news-title {
  margin: 0;
  color: var(--tt-text);
  font-size: 13px;
  font-weight: 650;
  letter-spacing: -.01em;
  line-height: 1.5;
  white-space: nowrap;
}
.tt-news-count {
  display: inline-flex;
  align-items: center;
  height: 21px;
  padding: 0 6px;
  border: 1px solid var(--tt-border);
  border-radius: 6px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-family: var(--tt-mono);
  font-size: 10px;
  line-height: 1;
  white-space: nowrap;
}
.tt-icon-btn {
  width: 30px;
  height: 30px;
  padding: 0;
  display: grid;
  place-items: center;
  flex: none;
  border: 1px solid transparent;
  border-radius: 8px;
  background: transparent;
  color: var(--tt-text3);
  cursor: pointer;
  transition: background .15s ease, color .15s ease, border-color .15s ease;
}
.tt-icon-btn:hover:not(:disabled) {
  background: var(--tt-hover);
  color: var(--tt-text);
}
.tt-icon-btn:disabled { opacity: .5; }
.tt-news-refresh { margin-left: auto; }
.tt-news-sub {
  margin-top: 5px;
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 5px 7px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.55;
}
.tt-news-sub .is-cookie { color: var(--tt-success); }
.tt-news-filter { color: var(--tt-brand); }
.tt-sub-dot { color: var(--tt-text4); }

.tt-news-banner {
  flex: none;
  margin: 11px 12px 0;
  padding: 11px 12px;
  display: flex;
  align-items: flex-start;
  gap: 9px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-news-banner.is-warning { background: var(--tt-warn-soft); border-color: color-mix(in srgb, var(--tt-warn) 28%, var(--tt-border)); }
.tt-news-banner.is-error { background: var(--tt-live-soft); border-color: color-mix(in srgb, var(--tt-live) 28%, var(--tt-border)); }
.tt-news-banner-icon {
  display: grid;
  place-items: center;
  flex: none;
  margin-top: 1px;
  color: var(--tt-live);
}
.tt-news-banner.is-warning .tt-news-banner-icon { color: var(--tt-warn); }
.tt-news-banner-main { flex: 1 1 auto; min-width: 0; }
.tt-news-banner-title {
  color: var(--tt-text);
  font-size: 12px;
  font-weight: 600;
  line-height: 1.5;
}
.tt-news-banner-body {
  margin-top: 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-news-banner-btn {
  flex: none;
  min-height: 28px;
  padding: 0 9px;
  border: 1px solid var(--tt-border-strong);
  border-radius: 8px;
  background: var(--tt-surface2);
  color: var(--tt-text);
  font-size: 11.5px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.tt-news-banner-btn:hover { background: var(--tt-hover); }
.tt-news-scroll {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  padding: 9px 10px 16px;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-news-list {
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tt-news-footer {
  min-height: 38px;
  padding: 10px 8px 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.5;
  text-align: center;
}
.tt-news-footer.is-error { color: var(--tt-live); }
.tt-news-footer-btn {
  height: 26px;
  padding: 0 9px;
  border: 1px solid color-mix(in srgb, var(--tt-live) 35%, var(--tt-border));
  border-radius: 7px;
  background: transparent;
  color: var(--tt-live);
  font-size: 11px;
  cursor: pointer;
}
.tt-news-footer-btn:hover { background: var(--tt-live-soft); }
.tt-news-card {
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: 28px minmax(0, 1fr) auto;
  gap: 8px;
  align-items: start;
  padding: 12px 10px 12px 7px;
  border: 1px solid transparent;
  border-radius: 13px;
  background: transparent;
  color: inherit;
  text-align: left;
  cursor: pointer;
  transition: background .16s ease, border-color .16s ease;
}
.tt-news-card.has-no-thumb { grid-template-columns: 28px minmax(0, 1fr); }
.tt-news-card:hover { background: var(--tt-hover); }
.tt-news-card.is-selected {
  background: var(--tt-surface1);
  border-color: var(--tt-border-strong);
}
.tt-news-card.is-selected::before {
  content: "";
  position: absolute;
  left: 0;
  top: 13px;
  bottom: 13px;
  width: 3px;
  border-radius: 3px;
  background: var(--tt-live);
}
.tt-news-card:focus-visible { outline-offset: -2px; }
.tt-rank {
  padding-top: 2px;
  color: var(--tt-text4);
  font-family: var(--tt-mono);
  font-size: 10.5px;
  line-height: 1.5;
  text-align: right;
}
.tt-news-card.is-selected .tt-rank { color: var(--tt-live); }
.tt-news-main {
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 6px;
}
.tt-news-card-title {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
  line-height: 1.56;
  letter-spacing: -.005em;
  overflow-wrap: anywhere;
}
.tt-news-card-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 7px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.45;
}
.tt-news-card-source {
  color: var(--tt-text2);
  font-weight: 500;
  max-width: 160px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.tt-news-card-dot { color: var(--tt-text4); }
.tt-news-card-channel { color: var(--tt-live); }
.tt-news-thumb {
  position: relative;
  width: 84px;
  height: 58px;
  display: block;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface2);
  overflow: hidden;
}
.tt-news-card.thumb-large .tt-news-thumb { width: 112px; height: 78px; }
.tt-news-card.thumb-small .tt-news-thumb { width: 64px; height: 46px; }
.tt-news-thumb img {
  width: 100%;
  height: 100%;
  display: block;
  object-fit: cover;
}
.tt-thumb-fallback {
  display: grid;
  place-items: center;
  color: var(--tt-text3);
  font-family: var(--tt-serif);
  font-size: 20px;
  font-weight: 650;
  background: var(--tt-surface2);
}
.tt-thumb-play {
  position: absolute;
  right: 5px;
  bottom: 5px;
  width: 21px;
  height: 21px;
  display: grid;
  place-items: center;
  border-radius: 50%;
  background: rgba(0, 0, 0, .64);
  color: #fff;
}
.tt-news-empty {
  padding: 42px 24px 36px;
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
}
.tt-news-empty-icon {
  width: 44px;
  height: 44px;
  margin-bottom: 11px;
  display: grid;
  place-items: center;
  border-radius: 14px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-news-empty-title {
  color: var(--tt-text);
  font-size: 14px;
  font-weight: 600;
}
.tt-news-empty-body {
  max-width: 300px;
  margin: 6px auto 13px;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.7;
  overflow-wrap: anywhere;
}
.tt-skeleton-card { cursor: default; pointer-events: none; }
.tt-skeleton {
  display: block;
  border-radius: 6px;
  background: var(--tt-surface3);
  animation: tt-pulse 1.6s ease-in-out infinite;
}
.tt-skeleton-rank { width: 18px; height: 9px; margin-top: 4px; margin-left: 6px; }
.tt-skeleton-main { display: flex; flex-direction: column; gap: 7px; min-width: 0; }
.tt-skeleton-title { width: 94%; height: 12px; }
.tt-skeleton-title.is-short { width: 66%; }
.tt-skeleton-meta { width: 42%; height: 8px; margin-top: 1px; }
.tt-skeleton-thumb { width: 84px; height: 58px; border-radius: 10px; }

/* Account modal */
.tt-modal-layer {
  position: fixed;
  inset: 0;
  z-index: 1200;
  padding: 24px;
  display: grid;
  place-items: center;
  background: var(--dsw-alias-bg-mask-1, rgba(0, 0, 0, .5));
  backdrop-filter: blur(5px);
}
.tt-modal {
  width: min(470px, 100%);
  max-height: min(680px, calc(100vh - 48px));
  overflow: auto;
  border: 1px solid var(--tt-border-strong);
  border-radius: 18px;
  background: var(--tt-bg);
  color: var(--tt-text);
  box-shadow: var(--tt-shadow);
  animation: tt-modal-in .18s ease both;
  scrollbar-width: thin;
  scrollbar-color: var(--tt-border-strong) transparent;
}
.tt-modal-head {
  padding: 18px 20px 14px;
  display: flex;
  align-items: flex-start;
  gap: 12px;
  border-bottom: 1px solid var(--tt-border);
}
.tt-modal-title {
  margin: 0;
  color: var(--tt-text);
  font-family: var(--tt-serif);
  font-size: 21px;
  font-weight: 650;
  line-height: 1.35;
  letter-spacing: -.01em;
}
.tt-modal-sub {
  margin: 5px 0 0;
  color: var(--tt-text3);
  font-size: 12px;
  line-height: 1.65;
}
.tt-modal-close { margin-left: auto; margin-top: -2px; }
.tt-modal-body { padding: 18px 20px 20px; }
.tt-login-state {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 14px;
  border: 1px solid var(--tt-border);
  border-radius: 14px;
  background: var(--tt-surface1);
}
.tt-login-state.is-success {
  background: var(--tt-success-soft);
  border-color: color-mix(in srgb, var(--tt-success) 26%, var(--tt-border));
}
.tt-login-state.is-error {
  background: var(--tt-live-soft);
  border-color: color-mix(in srgb, var(--tt-live) 26%, var(--tt-border));
}
.tt-login-icon {
  width: 38px;
  height: 38px;
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 12px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-login-state.is-success .tt-login-icon { color: var(--tt-success); background: var(--tt-surface1); }
.tt-login-state.is-error .tt-login-icon { color: var(--tt-live); background: var(--tt-surface1); }
.tt-login-state.is-busy .tt-login-icon { color: var(--tt-brand); }
.tt-login-state-title {
  color: var(--tt-text);
  font-size: 13px;
  font-weight: 600;
  line-height: 1.5;
}
.tt-login-state-sub {
  margin-top: 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
  overflow-wrap: anywhere;
}
.tt-account-profile {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 14px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
}
.tt-account-profile-avatar {
  width: 56px;
  height: 56px;
  border: 1px solid var(--tt-border);
}
.tt-account-profile-main {
  min-width: 0;
  flex: 1;
}
.tt-account-profile-name {
  color: var(--tt-text);
  font-size: 16px;
  font-weight: 600;
  line-height: 1.4;
  overflow-wrap: anywhere;
}
.tt-account-profile-meta {
  margin-top: 4px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 6px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.5;
}
.tt-account-profile-note {
  margin-top: 10px;
  padding: 0 2px;
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.65;
}
.tt-modal-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-top: 16px;
}
.tt-modal-note {
  margin-top: 14px;
  padding: 10px 12px;
  border-radius: 10px;
  background: var(--tt-surface2);
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.72;
  overflow-wrap: anywhere;
}
.tt-modal-note + .tt-modal-note { margin-top: 8px; }
.tt-modal-note-sub { margin-top: 5px; color: var(--tt-text4); font-size: 10.5px; }

/* Toast */
.tt-toast {
  position: fixed;
  left: 50%;
  bottom: 26px;
  z-index: 1300;
  max-width: min(520px, calc(100vw - 32px));
  padding: 9px 13px;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  border: 1px solid var(--tt-border-strong);
  border-radius: 11px;
  background: var(--tt-overlay);
  color: var(--tt-text);
  box-shadow: var(--tt-shadow);
  font-size: 12px;
  line-height: 1.5;
  text-align: left;
  transform: translateX(-50%);
  cursor: pointer;
  animation: tt-toast-in .18s ease both;
}
.tt-toast-dot {
  width: 6px;
  height: 6px;
  flex: none;
  border-radius: 50%;
  background: var(--tt-brand);
}
.tt-toast.is-success .tt-toast-dot { background: var(--tt-success); }
.tt-toast.is-error .tt-toast-dot { background: var(--tt-live); }

/* Settings page and workspace settings sheet */
.tt-settings-page {
  width: 100%;
  display: flex;
  flex-direction: column;
  gap: 18px;
  color: var(--tt-text);
  font-family: var(--tt-sans);
}
.tt-set-head {
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
}
.tt-set-head-actions {
  display: flex;
  align-items: center;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  flex: none;
}
.tt-set-page-title {
  margin: 0;
  color: var(--tt-text);
  font-size: 18px;
  line-height: 26px;
  font-weight: 600;
  letter-spacing: -.01em;
}
.tt-set-page-desc {
  max-width: 520px;
  margin: 5px 0 0;
  color: var(--tt-text3);
  font-size: 12.5px;
  line-height: 1.65;
}
.tt-set-saved {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  color: var(--tt-text3);
  font-size: 11px;
  white-space: nowrap;
}
.tt-set-saved svg { color: var(--tt-success); }
.tt-set-open {
  height: 32px;
  padding: 0 11px;
  display: inline-flex;
  align-items: center;
  gap: 5px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
  line-height: 1;
  white-space: nowrap;
  cursor: pointer;
}
.tt-set-open:hover { background: var(--tt-hover); color: var(--tt-text); }
.tt-set-section {
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-width: 0;
}
.tt-set-section-title {
  margin: 0;
  display: flex;
  align-items: baseline;
  gap: 8px;
  color: var(--tt-text);
  font-size: 13px;
  line-height: 20px;
  font-weight: 600;
}
.tt-set-sub {
  color: var(--tt-text4);
  font-size: 11.5px;
  font-weight: 400;
}
.tt-set-hint {
  margin: 0;
  color: var(--tt-text4);
  font-size: 11px;
  line-height: 1.55;
}
.tt-entry-grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 8px;
}
.tt-choice {
  position: relative;
  min-width: 0;
  padding: 12px 12px 12px 13px;
  display: flex;
  flex-direction: column;
  gap: 6px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  text-align: left;
  cursor: pointer;
  transition: background .15s ease, border-color .15s ease;
}
.tt-choice:hover {
  background: var(--tt-hover);
  border-color: var(--tt-border-strong);
}
.tt-choice.is-selected {
  border-color: var(--tt-brand);
  background: var(--tt-brand-soft);
}
.tt-choice-title {
  display: flex;
  align-items: center;
  gap: 6px;
  padding-right: 16px;
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
}
.tt-choice-default {
  margin-left: 2px;
  color: var(--tt-text3);
  font-size: 10px;
  font-weight: 400;
}
.tt-choice-desc {
  color: var(--tt-text3);
  font-size: 11.5px;
  line-height: 1.6;
}
.tt-choice-radio {
  position: absolute;
  top: 12px;
  right: 11px;
  width: 14px;
  height: 14px;
  border: 1.5px solid var(--tt-border-strong);
  border-radius: 50%;
  background: transparent;
}
.tt-choice.is-selected .tt-choice-radio {
  border-color: var(--tt-brand);
  background: var(--tt-brand);
  box-shadow: inset 0 0 0 3px var(--tt-surface1);
}
.tt-set-card {
  padding: 0 14px;
  border: 1px solid var(--tt-border);
  border-radius: 16px;
  background: var(--tt-surface1);
}
.tt-set-row {
  min-height: 48px;
  padding: 6px 0;
  display: flex;
  align-items: center;
  gap: 16px;
}
.tt-set-row + .tt-set-row { border-top: 1px solid var(--tt-border); }
.tt-set-check-row {
  min-height: 54px;
  padding: 8px 0;
  display: flex;
  align-items: center;
  gap: 10px;
  cursor: pointer;
}
.tt-set-check-row + .tt-set-check-row { border-top: 1px solid var(--tt-border); }
.tt-set-check {
  width: 17px;
  height: 17px;
  flex: none;
  margin: 0;
  accent-color: var(--tt-brand);
  cursor: pointer;
}
.tt-set-check-icon {
  width: 28px;
  height: 28px;
  flex: none;
  display: grid;
  place-items: center;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: var(--tt-surface2);
  color: var(--tt-text2);
}
.tt-set-row-text {
  flex: 1;
  min-width: 0;
  display: flex;
  flex-direction: column;
  gap: 2px;
}
.tt-set-row-label {
  color: var(--tt-text);
  font-size: 13px;
  line-height: 19px;
  font-weight: 500;
}
.tt-set-row-sub {
  color: var(--tt-text3);
  font-size: 10.8px;
  line-height: 1.5;
}
.tt-set-select {
  height: 32px;
  min-width: 142px;
  padding: 0 9px 0 11px;
  flex: none;
  border: 1px solid var(--tt-border);
  border-radius: 9px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  font-size: 12.5px;
  white-space: nowrap;
  cursor: pointer;
}
.tt-set-select:hover:not(:disabled) { background: var(--tt-hover); }
.tt-set-select:disabled { opacity: .45; cursor: default; }
.tt-set-select option { background: var(--tt-surface2); color: var(--tt-text); }
.tt-set-switch {
  position: relative;
  width: 34px;
  height: 20px;
  padding: 0;
  flex: none;
  border: 0;
  border-radius: 999px;
  background: var(--tt-surface3);
  cursor: pointer;
}
.tt-set-switch::after {
  content: "";
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  background: var(--tt-surface1);
  box-shadow: 0 1px 2px rgba(0, 0, 0, .16);
  transition: left .15s;
}
.tt-set-switch.is-on { background: var(--tt-brand); }
.tt-set-switch.is-on::after { left: 16px; background: #fff; }
.tt-set-reset-row {
  padding: 12px 14px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-set-reset-row .tt-set-hint { flex: 1; }
.tt-settings-layer { z-index: 1250; }
.tt-settings-modal {
  width: min(780px, 100%);
  max-height: min(820px, calc(100vh - 48px));
  overflow: auto;
}
.tt-settings-sheet-body { padding: 20px 22px 24px; }

/* Image lightbox */
.tt-lightbox {
  position: fixed;
  inset: 0;
  z-index: 1600;
  padding: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, .86);
}
.tt-lightbox-img {
  max-width: 100%;
  max-height: 100%;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 18px 60px rgba(0, 0, 0, .45);
}
.tt-lightbox-close {
  position: absolute;
  top: 18px;
  right: 18px;
  width: 36px;
  height: 36px;
  display: grid;
  place-items: center;
  border: 1px solid rgba(255, 255, 255, .25);
  border-radius: 50%;
  background: rgba(0, 0, 0, .35);
  color: #fff;
  cursor: pointer;
}
.tt-lightbox-close:hover { background: rgba(255, 255, 255, .16); }

/* Comments */
.tt-comments-layer { z-index: 1240; }
.tt-comments-modal {
  width: min(720px, 100%);
  max-height: min(820px, calc(100vh - 48px));
  display: flex;
  flex-direction: column;
  overflow: hidden;
}
.tt-comments-body {
  padding: 0 20px 20px;
  overflow-y: auto;
}
.tt-comment-form {
  margin: 0 0 14px;
  padding: 12px;
  border: 1px solid var(--tt-border);
  border-radius: 12px;
  background: var(--tt-surface1);
}
.tt-comment-form-title {
  margin-bottom: 8px;
  color: var(--tt-text);
  font-size: 12.5px;
  font-weight: 600;
}
.tt-comment-form-actions {
  margin-top: 8px;
  display: flex;
  justify-content: flex-end;
}
.tt-comments-login {
  margin: 0 0 12px;
  padding: 10px 12px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 10px;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface1);
  color: var(--tt-text2);
  font-size: 12px;
}
.tt-comments-state {
  min-height: 90px;
  padding: 22px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 8px;
  color: var(--tt-text3);
  font-size: 12px;
  text-align: center;
}
.tt-comments-state.is-error { color: var(--tt-live); }
.tt-comment {
  display: flex;
  gap: 10px;
  padding: 14px 0;
  border-bottom: 1px solid var(--tt-border);
}
.tt-comment:last-child { border-bottom: 0; }
.tt-comment-avatar {
  width: 30px;
  height: 30px;
  border: 1px solid var(--tt-border);
}
.tt-comment-avatar.is-small {
  width: 24px;
  height: 24px;
}
.tt-comment-main {
  min-width: 0;
  flex: 1;
}
.tt-comment-head {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 4px 8px;
  color: var(--tt-text3);
  font-size: 11px;
  line-height: 1.4;
}
.tt-comment-author {
  color: var(--tt-text2);
  font-weight: 600;
}
.tt-comment-time, .tt-comment-location { color: var(--tt-text4); }
.tt-comment-content {
  margin-top: 5px;
  color: var(--tt-text);
  font-size: 13px;
  line-height: 1.72;
  white-space: pre-wrap;
  overflow-wrap: anywhere;
}
.tt-comment-actions {
  margin-top: 6px;
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 4px 12px;
  color: var(--tt-text4);
  font-size: 11px;
}
.tt-comment-action {
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--tt-brand);
  font-size: 11px;
  cursor: pointer;
}
.tt-comment-action:hover { text-decoration: underline; }
.tt-comment-likes { color: var(--tt-text4); }
.tt-replies {
  margin-top: 8px;
  padding-left: 10px;
  border-left: 2px solid var(--tt-border);
}
.tt-reply {
  display: flex;
  gap: 8px;
  padding: 8px 0;
}
.tt-reply + .tt-reply { border-top: 1px solid color-mix(in srgb, var(--tt-border) 60%, transparent); }
.tt-reply-main {
  min-width: 0;
  flex: 1;
}
.tt-reply-to { color: var(--tt-text4); }
.tt-replies-state {
  padding: 8px 0;
  display: flex;
  align-items: center;
  gap: 7px;
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-replies-state.is-error { color: var(--tt-live); }
.tt-comment-more, .tt-comments-more {
  margin: 8px 0 0;
  padding: 0;
  border: 0;
  background: transparent;
  color: var(--tt-brand);
  font-size: 11.5px;
  cursor: pointer;
}
.tt-comment-more:disabled, .tt-comments-more:disabled {
  opacity: .55;
  cursor: default;
}
.tt-reply-editor {
  margin-top: 8px;
  padding: 10px;
  border: 1px solid var(--tt-border);
  border-radius: 10px;
  background: var(--tt-surface2);
}
.tt-reply-target {
  margin-bottom: 6px;
  color: var(--tt-text3);
  font-size: 11px;
}
.tt-reply-textarea {
  width: 100%;
  min-height: 72px;
  padding: 8px 9px;
  resize: vertical;
  border: 1px solid var(--tt-border);
  border-radius: 8px;
  background: var(--tt-surface1);
  color: var(--tt-text);
  font: inherit;
  font-size: 12px;
  line-height: 1.6;
  outline: none;
}
.tt-reply-textarea:focus { border-color: var(--tt-brand); }
.tt-reply-error {
  margin-top: 6px;
  color: var(--tt-live);
  font-size: 11px;
  line-height: 1.5;
}
.tt-reply-actions {
  margin-top: 8px;
  display: flex;
  gap: 8px;
}

@keyframes tt-spin { to { transform: rotate(360deg); } }
@keyframes tt-pulse {
  0%, 100% { opacity: .46; }
  50% { opacity: .9; }
}
@keyframes tt-detail-in {
  from { opacity: 0; transform: translateY(7px); }
  to { opacity: 1; transform: translateY(0); }
}
@keyframes tt-modal-in {
  from { opacity: 0; transform: translateY(6px) scale(.985); }
  to { opacity: 1; transform: translateY(0) scale(1); }
}
@keyframes tt-toast-in {
  from { opacity: 0; transform: translate(-50%, 6px); }
  to { opacity: 1; transform: translate(-50%, 0); }
}

@media (max-width: 1120px) {
  .tt-body { grid-template-columns: minmax(0, 1fr) clamp(350px, 40vw, 470px); }
  .tt-agent-scroll { padding: 22px 24px 6px 28px; }
  .tt-composer-dock { padding: 8px 24px 14px 28px; }
  .tt-detail-title { font-size: 24px; }
}
@media (max-width: 900px) {
  .tt-body {
    grid-template-columns: minmax(0, 1fr);
    grid-template-rows: minmax(0, 46%) minmax(0, 54%);
  }
  .tt-news {
    order: 1;
    border-left: 0;
    border-bottom: 1px solid var(--tt-border);
  }
  .tt-agent { order: 2; }
  .tt-crumb { display: none; }
  .tt-agent-scroll { padding: 18px 22px 4px 24px; }
  .tt-composer-dock { padding: 6px 22px 10px 24px; }
  .tt-goal-title { font-size: 20px; }
  .tt-detail-title { font-size: 22px; }
  .tt-detail.is-title-small .tt-detail-title { font-size: 19px; }
  .tt-detail.is-title-medium .tt-detail-title { font-size: 22px; }
  .tt-detail.is-title-large .tt-detail-title { font-size: 26px; }
  .tt-detail-cover img { max-height: 220px; }
  .tt-news-head { padding: 11px 14px 9px 16px; }
  .tt-news-banner { margin: 9px 10px 0; }
  .tt-news-thumb { width: 72px; height: 50px; }
  .tt-news-card.thumb-large .tt-news-thumb { width: 96px; height: 66px; }
  .tt-news-card.thumb-small .tt-news-thumb { width: 56px; height: 40px; }
  .tt-skeleton-thumb { width: 72px; height: 50px; }
  .tt-brand-sub { display: none; }
}
@media (max-width: 760px) {
  .tt-entry-grid { grid-template-columns: minmax(0, 1fr); }
  .tt-set-head { flex-direction: column; }
  .tt-set-head-actions { justify-content: flex-start; }
  .tt-settings-section { padding: 14px; }
  .tt-settings-sheet-body { padding: 16px; }
}
@media (max-width: 640px) {
  .tt-topbar { padding: 0 12px; gap: 7px; }
  .tt-top-icon { padding: 0; }
  .tt-agent-scroll { padding: 14px 14px 4px; }
  .tt-composer-dock { padding: 6px 14px 10px; }
  .tt-thread { gap: 14px; }
  .tt-user-msg { max-width: 92%; }
  .tt-goal { padding: 14px 15px 15px 17px; }
  .tt-goal-title { font-size: 19px; }
  .tt-goal-body { font-size: 12px; }
  .tt-proc-row { font-size: 12px; }
  .tt-proc-detail { font-size: 11px; }
  .tt-detail-head { padding: 16px 15px 13px; }
  .tt-detail-body { padding: 15px; }
  .tt-detail-title { font-size: 20px; }
  .tt-detail.is-title-small .tt-detail-title { font-size: 18px; }
  .tt-detail.is-title-medium .tt-detail-title { font-size: 21px; }
  .tt-detail.is-title-large .tt-detail-title { font-size: 24px; }
  .tt-detail-abstract { font-size: 13.5px; }
  .tt-detail-cover img { max-height: 190px; }
  .tt-article-body p { font-size: 13.5px; }
  .tt-article-body.is-medium .tt-article-figure { max-width: 92%; }
  .tt-article-body.is-small .tt-article-figure { max-width: 78%; }
  .tt-news-head { padding: 10px 12px 8px 14px; }
  .tt-news-source { display: none; }
  .tt-news-banner { margin: 8px 8px 0; padding: 9px 10px; }
  .tt-news-scroll { padding: 6px 7px 12px; }
  .tt-news-card { padding: 10px 8px 10px 5px; }
  .tt-news-card-title { font-size: 13.5px; }
  .tt-news-thumb { width: 64px; height: 46px; }
  .tt-news-card.thumb-large .tt-news-thumb { width: 84px; height: 58px; }
  .tt-news-card.thumb-small .tt-news-thumb { width: 52px; height: 38px; }
  .tt-skeleton-thumb { width: 64px; height: 46px; }
  .tt-modal-layer { padding: 12px; }
  .tt-modal-head { padding: 16px 16px 12px; }
  .tt-modal-body { padding: 15px 16px 17px; }
  .tt-quick-chip { height: 27px; padding: 0 8px; font-size: 11px; }
  .tt-set-row { gap: 10px; }
  .tt-set-select { min-width: 118px; }
  .tt-set-reset-row { flex-direction: column; align-items: flex-start; }
  .tt-lightbox { padding: 16px; }
  .tt-comments-body { padding: 0 14px 16px; }
  .tt-comment-content { font-size: 12.5px; }
}

@media (prefers-reduced-motion: reduce) {
  .tt-root *, .tt-root *::before, .tt-root *::after,
  .tt-settings-section *, .tt-settings-section *::before, .tt-settings-section *::after {
    animation-duration: .001ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: .001ms !important;
    scroll-behavior: auto !important;
  }
}
`;

  // src/client/common.jsx
  function PluginStyles() {
    return /* @__PURE__ */ React.createElement("style", null, CSS);
  }
  function useStoreState(store) {
    return React.useSyncExternalStore(store.subscribe, store.getState, store.getState);
  }
  function useTick(active, intervalMs = 1e3) {
    const [now, setNow] = React.useState(() => Date.now());
    React.useEffect(() => {
      if (!active) return void 0;
      setNow(Date.now());
      const timer = setInterval(() => setNow(Date.now()), intervalMs);
      return () => clearInterval(timer);
    }, [active, intervalMs]);
    return now;
  }

  // src/client/settings.jsx
  var ENTRY_OPTIONS = [
    {
      id: "sidebar",
      titleKey: "settingsEntrySidebar",
      descKey: "settingsEntrySidebarDesc",
      icon: "menu"
    },
    {
      id: "settings",
      titleKey: "settingsEntrySettings",
      descKey: "settingsEntrySettingsDesc",
      icon: "gear"
    },
    {
      id: "both",
      titleKey: "settingsEntryBoth",
      descKey: "settingsEntryBothDesc",
      icon: "both",
      isDefault: true
    }
  ];
  var LIST_IMAGE_OPTIONS = [
    { id: "large", labelKey: "settingsImageLarge" },
    { id: "medium", labelKey: "settingsImageMedium" },
    { id: "small", labelKey: "settingsImageSmall" },
    { id: "hidden", labelKey: "settingsImageHidden" }
  ];
  var ARTICLE_IMAGE_DISPLAY_OPTIONS = [
    { id: "visible", labelKey: "settingsArticleImageVisible" },
    { id: "collapsed", labelKey: "settingsArticleImageCollapsed" },
    { id: "hidden", labelKey: "settingsArticleImageHidden" }
  ];
  var ARTICLE_IMAGE_SIZE_OPTIONS = [
    { id: "large", labelKey: "settingsImageLarge" },
    { id: "medium", labelKey: "settingsImageMedium" },
    { id: "small", labelKey: "settingsImageSmall" }
  ];
  var FONT_SIZE_OPTIONS = [
    { id: "small", labelKey: "settingsFontSmall" },
    { id: "medium", labelKey: "settingsFontMedium" },
    { id: "large", labelKey: "settingsFontLarge" }
  ];
  var CONTENT_TYPE_OPTIONS = [
    { id: "text", titleKey: "settingsContentText", hintKey: "settingsContentTextHint", icon: "news" },
    { id: "image", titleKey: "settingsContentImage", hintKey: "settingsContentImageHint", icon: "image" },
    { id: "video", titleKey: "settingsContentVideo", hintKey: "settingsContentVideoHint", icon: "play" }
  ];
  function SelectRow({ label, hint, value, options, onChange, c, disabled = false }) {
    return /* @__PURE__ */ React.createElement("div", { className: "tt-set-row" }, /* @__PURE__ */ React.createElement("div", { className: "tt-set-row-text" }, /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-label" }, label), /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-sub" }, hint)), /* @__PURE__ */ React.createElement(
      "select",
      {
        className: "tt-set-select",
        "aria-label": label,
        value,
        disabled,
        onChange: (event) => onChange(event.target.value)
      },
      options.map((option) => /* @__PURE__ */ React.createElement("option", { key: option.id, value: option.id }, option.label ?? c[option.labelKey]))
    ));
  }
  function ToggleRow({ label, hint, checked, onChange, c }) {
    return /* @__PURE__ */ React.createElement("div", { className: "tt-set-row" }, /* @__PURE__ */ React.createElement("div", { className: "tt-set-row-text" }, /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-label" }, label), /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-sub" }, hint)), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        role: "switch",
        "aria-checked": checked,
        "aria-label": label,
        className: `tt-set-switch${checked ? " is-on" : ""}`,
        onClick: () => onChange(!checked)
      }
    ));
  }
  function CheckRow({ label, hint, icon, checked, onChange }) {
    return /* @__PURE__ */ React.createElement("label", { className: "tt-set-check-row" }, /* @__PURE__ */ React.createElement(
      "input",
      {
        type: "checkbox",
        className: "tt-set-check",
        checked,
        onChange: (event) => onChange(event.target.checked)
      }
    ), /* @__PURE__ */ React.createElement("span", { className: "tt-set-check-icon", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 14 })), /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-text" }, /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-label" }, label), /* @__PURE__ */ React.createElement("span", { className: "tt-set-row-sub" }, hint)));
  }
  function SettingsContent({ store, variant = "section", onClose }) {
    const state = useStoreState(store);
    const c = getCopy(state.lang);
    const prefs = state.prefs;
    const openWorkspace = () => {
      store.setSettingsOpen(false);
      if (variant === "section" && typeof onClose === "function") {
        try {
          onClose();
        } catch {
        }
        setTimeout(() => store.openWorkspace(), 0);
      } else {
        store.openWorkspace();
      }
    };
    const secondsLabel = (seconds) => formatTemplate(c.settingsSeconds, { n: seconds });
    return /* @__PURE__ */ React.createElement("div", { className: "tt-settings-page" }, /* @__PURE__ */ React.createElement("div", { className: "tt-set-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "tt-set-page-title" }, c.settingsTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-set-page-desc" }, c.settingsDesc)), /* @__PURE__ */ React.createElement("div", { className: "tt-set-head-actions" }, /* @__PURE__ */ React.createElement("span", { className: "tt-set-saved" }, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 12 }), c.settingsAutoSave), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-set-open", onClick: openWorkspace }, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 14 }), c.settingsOpenWorkspace), variant === "sheet" ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-icon-btn",
        "aria-label": c.accountCloseAria,
        title: c.accountCloseAria,
        onClick: () => store.setSettingsOpen(false)
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 16 })
    ) : null)), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-entry-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-entry-title" }, c.settingsEntryTitle, /* @__PURE__ */ React.createElement("span", { className: "tt-set-sub" }, c.settingsEntryImmediate)), /* @__PURE__ */ React.createElement("div", { className: "tt-entry-grid", role: "radiogroup", "aria-label": c.settingsEntryTitle }, ENTRY_OPTIONS.map((option) => {
      const selected = prefs.entryPlacement === option.id;
      return /* @__PURE__ */ React.createElement(
        "button",
        {
          key: option.id,
          type: "button",
          role: "radio",
          "aria-checked": selected,
          className: `tt-choice${selected ? " is-selected" : ""}`,
          onClick: () => store.setPrefs({ entryPlacement: option.id })
        },
        /* @__PURE__ */ React.createElement("span", { className: "tt-choice-title" }, /* @__PURE__ */ React.createElement(Icon, { name: option.icon, size: 14 }), c[option.titleKey], option.isDefault ? /* @__PURE__ */ React.createElement("span", { className: "tt-choice-default" }, c.settingsEntryDefault) : null),
        /* @__PURE__ */ React.createElement("span", { className: "tt-choice-desc" }, c[option.descKey]),
        /* @__PURE__ */ React.createElement("span", { className: "tt-choice-radio", "aria-hidden": "true" })
      );
    })), /* @__PURE__ */ React.createElement("p", { className: "tt-set-hint" }, c.settingsEntryHint)), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-images-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-images-title" }, c.settingsImagesTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-set-card" }, /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsListImageTitle,
        hint: c.settingsListImageHint,
        value: prefs.listImageSize,
        options: LIST_IMAGE_OPTIONS,
        onChange: (value) => store.setPrefs({ listImageSize: value }),
        c
      }
    ), /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsArticleImageTitle,
        hint: c.settingsArticleImageHint,
        value: prefs.articleImageDisplay,
        options: ARTICLE_IMAGE_DISPLAY_OPTIONS,
        onChange: (value) => store.setPrefs({ articleImageDisplay: value }),
        c
      }
    ), /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsArticleImageSizeTitle,
        hint: c.settingsArticleImageSizeHint,
        value: prefs.articleImageSize,
        options: ARTICLE_IMAGE_SIZE_OPTIONS,
        onChange: (value) => store.setPrefs({ articleImageSize: value }),
        c,
        disabled: prefs.articleImageDisplay === "hidden"
      }
    ), /* @__PURE__ */ React.createElement(
      ToggleRow,
      {
        label: c.settingsDetailCoverTitle,
        hint: c.settingsDetailCoverHint,
        checked: prefs.showDetailCover,
        onChange: (checked) => store.setPrefs({ showDetailCover: checked }),
        c
      }
    ), /* @__PURE__ */ React.createElement(
      ToggleRow,
      {
        label: c.settingsShowAbstractTitle,
        hint: c.settingsShowAbstractHint,
        checked: prefs.showAbstract,
        onChange: (checked) => store.setPrefs({ showAbstract: checked }),
        c
      }
    ))), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-reading-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-reading-title" }, c.settingsReadingTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-set-card" }, /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsTitleSizeTitle,
        hint: c.settingsTitleSizeHint,
        value: prefs.titleSize,
        options: FONT_SIZE_OPTIONS,
        onChange: (value) => store.setPrefs({ titleSize: value }),
        c
      }
    ), /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsBodySizeTitle,
        hint: c.settingsBodySizeHint,
        value: prefs.bodySize,
        options: FONT_SIZE_OPTIONS,
        onChange: (value) => store.setPrefs({ bodySize: value }),
        c
      }
    ))), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-content-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-content-title" }, c.settingsContentTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-set-card" }, CONTENT_TYPE_OPTIONS.map((option) => {
      const checked = prefs.contentTypes.includes(option.id);
      return /* @__PURE__ */ React.createElement(
        CheckRow,
        {
          key: option.id,
          label: c[option.titleKey],
          hint: c[option.hintKey],
          icon: option.icon,
          checked,
          onChange: (nextChecked) => {
            const next = nextChecked ? CONTENT_TYPES.filter((type) => type === option.id || prefs.contentTypes.includes(type)) : prefs.contentTypes.filter((type) => type !== option.id);
            store.setPrefs({ contentTypes: next });
          }
        }
      );
    })), /* @__PURE__ */ React.createElement("p", { className: "tt-set-hint" }, c.settingsContentHint)), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-refresh-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-refresh-title" }, c.settingsRefreshTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-set-card" }, /* @__PURE__ */ React.createElement(
      ToggleRow,
      {
        label: c.settingsAutoRefreshTitle,
        hint: c.settingsAutoRefreshHint,
        checked: prefs.autoRefresh,
        onChange: (checked) => store.setPrefs({ autoRefresh: checked }),
        c
      }
    ), /* @__PURE__ */ React.createElement(
      SelectRow,
      {
        label: c.settingsRefreshIntervalTitle,
        hint: c.settingsRefreshIntervalHint,
        value: String(prefs.refreshInterval),
        options: REFRESH_INTERVALS.map((seconds) => ({
          id: String(seconds),
          label: secondsLabel(seconds)
        })),
        onChange: (value) => store.setPrefs({ refreshInterval: Number(value) }),
        c,
        disabled: !prefs.autoRefresh
      }
    ))), /* @__PURE__ */ React.createElement("section", { className: "tt-set-section", "aria-labelledby": "tt-reset-title" }, /* @__PURE__ */ React.createElement("h3", { className: "tt-set-section-title", id: "tt-reset-title" }, c.settingsResetTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-set-reset-row" }, /* @__PURE__ */ React.createElement("p", { className: "tt-set-hint" }, c.settingsResetHint), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => store.resetPrefs() }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.settingsReset)))));
  }
  function TTSettingsSection({ store, slotProps }) {
    const state = useStoreState(store);
    const c = getCopy(state.lang);
    return /* @__PURE__ */ React.createElement("div", { className: "tt-settings-section", "aria-label": c.settingsTitle }, /* @__PURE__ */ React.createElement(PluginStyles, null), /* @__PURE__ */ React.createElement("div", { className: "tt-settings-section-inner" }, /* @__PURE__ */ React.createElement(SettingsContent, { store, variant: "section", onClose: slotProps?.close })));
  }
  function SettingsSheet({ store }) {
    const state = useStoreState(store);
    const c = getCopy(state.lang);
    React.useEffect(() => {
      if (!state.settingsOpen) return void 0;
      const onKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          store.setSettingsOpen(false);
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [state.settingsOpen, store]);
    if (!state.settingsOpen) return null;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "tt-modal-layer tt-settings-layer",
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) store.setSettingsOpen(false);
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "tt-modal tt-settings-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": c.settingsTitle
        },
        /* @__PURE__ */ React.createElement("div", { className: "tt-settings-sheet-body" }, /* @__PURE__ */ React.createElement(PluginStyles, null), /* @__PURE__ */ React.createElement(SettingsContent, { store, variant: "sheet", onClose: () => store.setSettingsOpen(false) }))
      )
    );
  }

  // src/client/workbench.jsx
  var QUICK_QUESTIONS = ["quickSummary", "quickWhy", "quickFacts"];
  var QUICK_ASK = {
    quickSummary: "quickQuestionSummary",
    quickWhy: "quickQuestionWhy",
    quickFacts: "quickQuestionFacts"
  };
  var COVER_BASE = "/dsh-my-toutiao/cover?id=";
  var VIDEO_BASE = "/dsh-my-toutiao/video?id=";
  function processState(account, feed) {
    if (account.status === "loading") return "running";
    if (account.status === "error") return "error";
    if (account.status === "idle") return "waiting";
    return "done";
  }
  function processRowState(icon, title, detail, state, c) {
    const label = state === "done" ? c.processDone : state === "running" ? c.processRunning : state === "error" ? c.processError : c.processWaiting;
    return /* @__PURE__ */ React.createElement("div", { className: "tt-proc-row" }, /* @__PURE__ */ React.createElement("span", { className: "tt-proc-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: icon, size: 14 })), /* @__PURE__ */ React.createElement("span", { className: "tt-proc-title" }, title), /* @__PURE__ */ React.createElement("span", { className: "tt-proc-detail", title: detail }, detail), /* @__PURE__ */ React.createElement("span", { className: `tt-proc-state is-${state}` }, state === "running" ? /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }) : null, state === "done" ? /* @__PURE__ */ React.createElement("span", { className: "tt-check" }, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 10 })) : null, state === "error" ? /* @__PURE__ */ React.createElement("span", { className: "tt-proc-error-dot" }) : null, /* @__PURE__ */ React.createElement("span", null, label)));
  }
  function GoalCard({ c }) {
    return /* @__PURE__ */ React.createElement("section", { className: "tt-goal", "aria-label": c.goalAria }, /* @__PURE__ */ React.createElement("div", { className: "tt-eyebrow" }, c.goalEyebrow), /* @__PURE__ */ React.createElement("h1", { className: "tt-goal-title" }, c.goalTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-goal-body" }, c.goalBody));
  }
  function ProcessRows({ state, c, now }) {
    const { account, feed, selectedItem, selectedStale } = state;
    const accountState = processState(account, feed);
    const accountDetail = account.status === "loading" ? c.loadingStatus : account.loggedIn ? `${c.goalAccountLogged}${account.cookieCount ? ` \xB7 ${account.cookieCount}` : ""}` : c.goalAccountGuest;
    const feedState = feed.status === "loading" || feed.status === "refreshing" ? "running" : feed.error ? "error" : feed.status === "ready" ? "done" : "waiting";
    let feedDetail = c.goalFeedPending;
    if (feedState === "running") feedDetail = c.goalFeedLoading;
    else if (feedState === "error") feedDetail = feed.error || c.goalFeedError;
    else if (feedState === "done") {
      feedDetail = formatTemplate(c.goalFeedDone, { count: feed.items.length });
      if (feed.fetchedAt) feedDetail += ` \xB7 ${formatRelativeTime(feed.fetchedAt, now, state.lang)}`;
    }
    const detailState = selectedItem ? "done" : "waiting";
    const detailText = selectedItem ? selectedStale ? c.goalDetailStale : c.goalDetailDone : c.goalDetailWaiting;
    return /* @__PURE__ */ React.createElement("div", { className: "tt-process", role: "list", "aria-label": c.leftPaneLabel }, processRowState("key", c.agentProcessAccount, accountDetail, accountState, c), processRowState("stream", c.agentProcessFeed, feedDetail, feedState, c), processRowState("news", c.agentProcessDetail, detailText, detailState, c));
  }
  function AgentEmpty({ c }) {
    return /* @__PURE__ */ React.createElement("div", { className: "tt-agent-empty" }, /* @__PURE__ */ React.createElement("div", { className: "tt-agent-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "news", size: 22 })), /* @__PURE__ */ React.createElement("div", { className: "tt-agent-empty-title" }, c.emptyTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-agent-empty-body" }, c.emptyBody), /* @__PURE__ */ React.createElement("div", { className: "tt-agent-empty-hint" }, /* @__PURE__ */ React.createElement(Icon, { name: "arrowRight", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.emptyHint)));
  }
  function CopyButton({ text, c }) {
    const { useEffect, useRef, useState } = React;
    const [copied, setCopied] = useState(false);
    const timerRef = useRef(null);
    useEffect(() => () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    }, []);
    const copy = async () => {
      try {
        await navigator.clipboard.writeText(String(text ?? ""));
        setCopied(true);
        if (timerRef.current) clearTimeout(timerRef.current);
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          setCopied(false);
        }, 1500);
      } catch {
      }
    };
    return /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: copy, title: c.analysisCopy }, /* @__PURE__ */ React.createElement(Icon, { name: copied ? "check" : "copy", size: 13 }), /* @__PURE__ */ React.createElement("span", null, copied ? c.analysisCopied : c.analysisCopy));
  }
  function AnalysisBlock({ store, item, analysis, c, lang }) {
    const a = analysis || {};
    const status = a.status || "idle";
    const running = status === "running";
    const hasText = typeof a.text === "string" && a.text.trim().length > 0;
    const modelLabel = [a.provider, a.model].filter(Boolean).join(" / ");
    const run = (question) => {
      void store.startAnalysis(typeof question === "string" ? question : "");
    };
    return /* @__PURE__ */ React.createElement("section", { className: `tt-analysis is-${status}`, "aria-label": c.analysisAria }, /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-head" }, /* @__PURE__ */ React.createElement("span", { className: "tt-analysis-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "sparkles", size: 15 })), /* @__PURE__ */ React.createElement("span", { className: "tt-analysis-title" }, c.analysisTitle), modelLabel ? /* @__PURE__ */ React.createElement("span", { className: "tt-analysis-model", title: modelLabel }, modelLabel) : null), status === "idle" ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-idle" }, /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-idle-title" }, c.analysisIdleTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-analysis-idle-body" }, c.analysisIdleBody), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-primary-btn", onClick: () => run("") }, /* @__PURE__ */ React.createElement(Icon, { name: "sparkles", size: 14 }), /* @__PURE__ */ React.createElement("span", null, c.analysisRun))) : null, running ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-status-row" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.analysisRunning), a.question ? /* @__PURE__ */ React.createElement("span", { className: "tt-analysis-question-inline" }, a.question) : null), hasText ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-answer" }, a.text) : /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-waiting", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null)), /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-actions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => store.stopAnalysis() }, /* @__PURE__ */ React.createElement(Icon, { name: "stop", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.analysisStop)))) : null, status === "done" || status === "stopped" ? /* @__PURE__ */ React.createElement(React.Fragment, null, a.question ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-question" }, /* @__PURE__ */ React.createElement("span", null, c.analysisQuestion), /* @__PURE__ */ React.createElement("span", null, a.question)) : null, hasText ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-answer" }, a.text) : null, status === "stopped" ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-note" }, c.analysisStopped) : null, a.truncated ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-note" }, c.analysisTruncated) : null, /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-actions" }, hasText ? /* @__PURE__ */ React.createElement(CopyButton, { text: a.text, c }) : null, /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => run(a.ask || "") }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.analysisRetry)))) : null, status === "error" ? /* @__PURE__ */ React.createElement(React.Fragment, null, a.question ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-question" }, /* @__PURE__ */ React.createElement("span", null, c.analysisQuestion), /* @__PURE__ */ React.createElement("span", null, a.question)) : null, hasText ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-answer" }, a.text) : null, /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-error", role: "alert" }, a.error || c.analysisEmptyError), /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-actions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => run(a.ask || "") }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.analysisRetry)))) : null);
  }
  function ImageLightbox({ src, alt, c, onClose }) {
    React.useEffect(() => {
      const onKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => document.removeEventListener("keydown", onKeyDown);
    }, [onClose]);
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "tt-lightbox",
        role: "dialog",
        "aria-modal": "true",
        "aria-label": c.imagePreviewAria,
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) onClose();
        }
      },
      /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "tt-lightbox-close",
          "aria-label": c.imageCloseAria,
          title: c.imageCloseAria,
          onClick: onClose
        },
        /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 18 })
      ),
      /* @__PURE__ */ React.createElement("img", { className: "tt-lightbox-img", src, alt: alt || "", referrerPolicy: "no-referrer" })
    );
  }
  function DetailCover({ item, article, c, show }) {
    const { useEffect, useState } = React;
    const proxy = `${COVER_BASE}${encodeURIComponent(item.id)}`;
    const [src, setSrc] = useState(article?.cover || proxy);
    const [failed, setFailed] = useState(false);
    const [previewOpen, setPreviewOpen] = useState(false);
    useEffect(() => {
      setSrc(article?.cover || proxy);
      setFailed(false);
      setPreviewOpen(false);
    }, [item.id, article?.cover, proxy]);
    if (!show || failed) return null;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-detail-cover" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src,
        alt: c.detailCoverAlt,
        title: c.imageZoomHint,
        loading: "lazy",
        referrerPolicy: "no-referrer",
        onDoubleClick: () => setPreviewOpen(true),
        onError: () => {
          if (article?.cover && src !== proxy) setSrc(proxy);
          else setFailed(true);
        }
      }
    )), previewOpen ? /* @__PURE__ */ React.createElement(ImageLightbox, { src, alt: c.detailCoverAlt, c, onClose: () => setPreviewOpen(false) }) : null);
  }
  function ArticleImage({ url, c }) {
    const [failed, setFailed] = React.useState(false);
    const [previewOpen, setPreviewOpen] = React.useState(false);
    React.useEffect(() => {
      setPreviewOpen(false);
    }, [url]);
    if (failed) return null;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("figure", { className: "tt-article-figure" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src: url,
        alt: "",
        title: c.imageZoomHint,
        loading: "lazy",
        referrerPolicy: "no-referrer",
        onDoubleClick: () => setPreviewOpen(true),
        onError: () => setFailed(true)
      }
    )), previewOpen ? /* @__PURE__ */ React.createElement(ImageLightbox, { src: url, alt: "", c, onClose: () => setPreviewOpen(false) }) : null);
  }
  function ArticleImageBlock({ url, display, c }) {
    const [open, setOpen] = React.useState(false);
    if (display === "hidden") return null;
    if (display === "collapsed") {
      return /* @__PURE__ */ React.createElement("div", { className: "tt-image-block" }, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "tt-image-toggle tt-image-inline",
          "aria-expanded": open,
          onClick: () => setOpen((value) => !value)
        },
        /* @__PURE__ */ React.createElement(Icon, { name: "image", size: 12 }),
        /* @__PURE__ */ React.createElement("span", null, open ? c.articleImageCollapse : c.articleImageExpand),
        /* @__PURE__ */ React.createElement(Icon, { name: open ? "chevronUp" : "chevronDown", size: 12 })
      ), open ? /* @__PURE__ */ React.createElement(ArticleImage, { url, c }) : null);
    }
    return /* @__PURE__ */ React.createElement(ArticleImage, { url, c });
  }
  function VideoPlayer({ item, article, c }) {
    const [failed, setFailed] = React.useState(false);
    const src = `${VIDEO_BASE}${encodeURIComponent(item.id)}`;
    const poster = article?.video?.poster || article?.cover || item.cover || "";
    React.useEffect(() => {
      setFailed(false);
    }, [item.id]);
    if (failed) {
      return /* @__PURE__ */ React.createElement("div", { className: "tt-video-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, c.videoError), /* @__PURE__ */ React.createElement("a", { className: "tt-link-btn", href: item.url, target: "_blank", rel: "noopener noreferrer" }, /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.detailReadOriginal)));
    }
    return /* @__PURE__ */ React.createElement("div", { className: "tt-video-wrap" }, /* @__PURE__ */ React.createElement(
      "video",
      {
        className: "tt-video",
        controls: true,
        playsInline: true,
        preload: "metadata",
        poster: poster || void 0,
        "aria-label": c.videoAria,
        onError: () => setFailed(true)
      },
      /* @__PURE__ */ React.createElement("source", { src, type: "video/mp4" })
    ), /* @__PURE__ */ React.createElement("div", { className: "tt-video-note" }, c.videoPlaybackNote));
  }
  function ArticleSection({ store, item, articleState, prefs, c }) {
    const status = articleState?.status || "loading";
    const article = articleState?.data;
    const title = item.kind === "video" ? c.articleVideoTitle : c.articleTitle;
    const blocks = article?.blocks || [];
    const imageCount = blocks.filter((block) => block.type === "image").length;
    const imageDisplay = prefs.articleImageDisplay;
    const imageSize = prefs.articleImageSize;
    return /* @__PURE__ */ React.createElement("section", { className: "tt-article", "aria-label": title }, /* @__PURE__ */ React.createElement("div", { className: "tt-article-head" }, /* @__PURE__ */ React.createElement("span", { className: "tt-article-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "news", size: 15 })), /* @__PURE__ */ React.createElement("span", { className: "tt-article-title" }, title), status === "ready" && article?.textLength > 0 ? /* @__PURE__ */ React.createElement("span", { className: "tt-article-meta" }, c.articleSourceNote) : null), status === "loading" ? /* @__PURE__ */ React.createElement("div", { className: "tt-article-loading", "aria-busy": "true" }, /* @__PURE__ */ React.createElement("div", { className: "tt-article-loading-label" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.articleLoading)), /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null), /* @__PURE__ */ React.createElement("span", null)) : null, status === "error" ? /* @__PURE__ */ React.createElement("div", { className: "tt-article-error", role: "alert" }, /* @__PURE__ */ React.createElement("div", { className: "tt-article-error-title" }, c.articleErrorTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-article-error-msg" }, articleState?.error || c.articleUnavailable), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => void store.loadArticle(item.id) }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.articleRetry))) : null, status === "ready" ? /* @__PURE__ */ React.createElement(React.Fragment, null, article?.video?.available ? /* @__PURE__ */ React.createElement(VideoPlayer, { item, article, c }) : null, article?.contentUnavailable ? /* @__PURE__ */ React.createElement("div", { className: "tt-analysis-note" }, item.kind === "video" ? c.articleVideoUnavailable : c.articleUnavailable) : /* @__PURE__ */ React.createElement(React.Fragment, null, blocks.length > 0 ? /* @__PURE__ */ React.createElement("div", { className: `tt-article-body is-${imageSize}` }, imageDisplay === "hidden" && imageCount > 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-article-images-note" }, c.articleImagesHidden) : null, blocks.map((block, index) => block.type === "image" ? /* @__PURE__ */ React.createElement(
      ArticleImageBlock,
      {
        key: `img-${item.id}-${index}-${imageDisplay}`,
        url: block.url,
        display: imageDisplay,
        c
      }
    ) : /* @__PURE__ */ React.createElement("p", { key: `p-${index}` }, block.text))) : null, blocks.length > 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-article-end" }, c.articleEnd) : null)) : null);
  }
  function DetailCard({ store, item, analysis, articleState, prefs, c, lang, now, stale }) {
    const kindLabel = item.kind === "video" ? c.detailKindVideo : c.detailKindArticle;
    const channelLabel = item.channelId === "hot" ? c.channelHot : c.channelRecommend;
    const timeText = item.rankedAt ? formatRelativeTime(item.rankedAt, now, lang) : "";
    const timeTitle = item.rankedAt ? formatDateTime(item.rankedAt, lang) : "";
    return /* @__PURE__ */ React.createElement("article", { className: `tt-detail is-title-${prefs.titleSize}`, key: item.id, "aria-label": c.detailAria }, /* @__PURE__ */ React.createElement("div", { className: "tt-detail-head" }, /* @__PURE__ */ React.createElement("div", { className: "tt-detail-top" }, /* @__PURE__ */ React.createElement("span", { className: "tt-detail-badge" }, /* @__PURE__ */ React.createElement("span", { className: "tt-live-dot" }), c.detailEyebrow), /* @__PURE__ */ React.createElement("span", { className: "tt-pill" }, kindLabel), /* @__PURE__ */ React.createElement("span", { className: "tt-detail-channel" }, channelLabel), stale ? /* @__PURE__ */ React.createElement("span", { className: "tt-stale" }, c.detailStale) : null), /* @__PURE__ */ React.createElement("h2", { className: "tt-detail-title" }, item.title), /* @__PURE__ */ React.createElement("div", { className: "tt-detail-meta" }, /* @__PURE__ */ React.createElement("span", { className: "tt-meta-item" }, /* @__PURE__ */ React.createElement(Icon, { name: "user", size: 12 }), item.source), timeText ? /* @__PURE__ */ React.createElement("span", { className: "tt-meta-item", title: timeTitle }, /* @__PURE__ */ React.createElement(Icon, { name: "clock", size: 12 }), timeText) : null, item.commentsCount > 0 ? /* @__PURE__ */ React.createElement("span", { className: "tt-meta-item" }, /* @__PURE__ */ React.createElement(Icon, { name: "message", size: 12 }), formatCount(item.commentsCount, lang)) : null, item.kind === "video" && item.videoDuration ? /* @__PURE__ */ React.createElement("span", { className: "tt-meta-item" }, /* @__PURE__ */ React.createElement(Icon, { name: "play", size: 11 }), item.videoDuration) : null)), /* @__PURE__ */ React.createElement("div", { className: `tt-detail-body is-body-${prefs.bodySize}` }, /* @__PURE__ */ React.createElement(
      DetailCover,
      {
        item,
        article: articleState?.data,
        c,
        show: prefs.showDetailCover && prefs.articleImageDisplay !== "hidden" && !articleState?.data?.video?.available
      }
    ), prefs.showAbstract ? /* @__PURE__ */ React.createElement("p", { className: `tt-detail-abstract${item.abstract ? "" : " is-empty"}` }, item.abstract || c.detailNoAbstract) : null, item.tag ? /* @__PURE__ */ React.createElement("div", { className: "tt-detail-tags" }, /* @__PURE__ */ React.createElement("span", { className: "tt-tag" }, "#", item.tag)) : null, /* @__PURE__ */ React.createElement("div", { className: "tt-detail-actions" }, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-link-btn",
        title: c.commentsOpenAria,
        onClick: () => store.openComments(item.id)
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "message", size: 13 }),
      /* @__PURE__ */ React.createElement("span", null, item.commentsCount > 0 ? formatTemplate(c.detailComments, { count: item.commentsCount }) : c.commentsTitle)
    ), /* @__PURE__ */ React.createElement(
      "a",
      {
        className: "tt-link-btn",
        href: item.url,
        target: "_blank",
        rel: "noopener noreferrer",
        title: c.detailOriginalHint
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "external", size: 13 }),
      /* @__PURE__ */ React.createElement("span", null, c.detailReadOriginal)
    )), /* @__PURE__ */ React.createElement(ArticleSection, { store, item, articleState, prefs, c }), /* @__PURE__ */ React.createElement(AnalysisBlock, { store, item, analysis, c, lang })));
  }
  function Composer({ store, state, c }) {
    const { useState } = React;
    const [value, setValue] = useState("");
    const item = state.selectedItem;
    const analysis = item ? state.analyses[item.id] : null;
    const running = analysis?.status === "running";
    const disabled = !item || running;
    const hasAgentContent = Boolean(item) || Object.keys(state.analyses).length > 0 || Object.keys(state.articles).length > 0;
    const submit = (event) => {
      event.preventDefault();
      const text = value.trim();
      if (disabled || !text) return;
      setValue("");
      void store.startAnalysis(text);
    };
    const placeholder = !item ? c.composerDisabled : running ? `${c.analysisRunning}\u2026` : c.composerPlaceholder;
    return /* @__PURE__ */ React.createElement("div", { className: "tt-composer-dock" }, item ? /* @__PURE__ */ React.createElement("div", { className: "tt-quick-row", "aria-label": c.quickAria }, QUICK_QUESTIONS.map((key) => /* @__PURE__ */ React.createElement(
      "button",
      {
        key,
        type: "button",
        className: "tt-quick-chip",
        disabled,
        onClick: () => void store.startAnalysis(c[QUICK_ASK[key]])
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "sparkles", size: 12 }),
      /* @__PURE__ */ React.createElement("span", null, c[key])
    ))) : null, /* @__PURE__ */ React.createElement("form", { className: "tt-composer", onSubmit: submit }, /* @__PURE__ */ React.createElement(
      "input",
      {
        value,
        onChange: (event) => setValue(event.target.value),
        placeholder,
        "aria-label": c.composerAria,
        disabled,
        autoComplete: "off",
        spellCheck: "false"
      }
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "submit",
        className: "tt-send-btn",
        "aria-label": c.send,
        title: c.send,
        disabled: disabled || !value.trim()
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "arrowUp", size: 17 })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-clear-btn",
        "aria-label": c.clearAgentAria,
        title: c.clearAgentAria,
        disabled: !hasAgentContent,
        onClick: () => store.clearAgent()
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "trash", size: 15 })
    )), /* @__PURE__ */ React.createElement("div", { className: "tt-composer-hint" }, c.composerHint));
  }
  function AgentPane({ store, state, c, now }) {
    const item = state.selectedItem;
    const analysis = item ? state.analyses[item.id] : null;
    const articleState = item ? state.articles[item.id] : null;
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-agent-scroll" }, /* @__PURE__ */ React.createElement("div", { className: "tt-thread" }, /* @__PURE__ */ React.createElement("div", { className: "tt-request" }, /* @__PURE__ */ React.createElement("div", { className: "tt-request-label" }, c.brand), /* @__PURE__ */ React.createElement("div", { className: "tt-user-msg" }, c.userGoal)), /* @__PURE__ */ React.createElement(GoalCard, { c }), /* @__PURE__ */ React.createElement(ProcessRows, { state, c, now }), item ? /* @__PURE__ */ React.createElement(
      DetailCard,
      {
        store,
        item,
        analysis,
        articleState,
        prefs: state.prefs,
        c,
        lang: state.lang,
        now,
        stale: state.selectedStale
      }
    ) : /* @__PURE__ */ React.createElement(AgentEmpty, { c }))), /* @__PURE__ */ React.createElement(Composer, { store, state, c }));
  }
  function NewsSkeleton({ c }) {
    return /* @__PURE__ */ React.createElement("div", { className: "tt-news-list", "aria-label": c.newsSkeleton, "aria-busy": "true" }, Array.from({ length: 6 }).map((_, index) => /* @__PURE__ */ React.createElement("div", { key: index, className: "tt-news-card tt-skeleton-card", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton tt-skeleton-rank" }), /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton-main" }, /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton tt-skeleton-title" }), /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton tt-skeleton-title is-short" }), /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton tt-skeleton-meta" })), /* @__PURE__ */ React.createElement("span", { className: "tt-skeleton tt-skeleton-thumb" }))));
  }
  function NewsThumb({ item, c }) {
    const { useEffect, useState } = React;
    const proxy = `${COVER_BASE}${encodeURIComponent(item.id)}`;
    const [src, setSrc] = useState(proxy);
    const [failed, setFailed] = useState(false);
    useEffect(() => {
      setSrc(proxy);
      setFailed(false);
    }, [proxy, item.avatar]);
    if (failed) {
      return /* @__PURE__ */ React.createElement("span", { className: "tt-news-thumb tt-thumb-fallback", "aria-hidden": "true" }, /* @__PURE__ */ React.createElement("span", null, Array.from(item.source || c.brand)[0]));
    }
    return /* @__PURE__ */ React.createElement("span", { className: "tt-news-thumb" }, /* @__PURE__ */ React.createElement(
      "img",
      {
        src,
        alt: "",
        loading: "lazy",
        referrerPolicy: "no-referrer",
        onError: () => {
          if (item.avatar && src !== item.avatar) setSrc(item.avatar);
          else setFailed(true);
        }
      }
    ), item.kind === "video" ? /* @__PURE__ */ React.createElement("span", { className: "tt-thumb-play" }, /* @__PURE__ */ React.createElement(Icon, { name: "play", size: 10 })) : null);
  }
  function NewsCard({ store, item, selected, imageSize, c, now, lang }) {
    const timeText = item.rankedAt ? formatRelativeTime(item.rankedAt, now, lang) : "";
    const hideThumb = imageSize === "hidden";
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: `tt-news-card thumb-${imageSize}${selected ? " is-selected" : ""}${hideThumb ? " has-no-thumb" : ""}`,
        "aria-pressed": selected,
        "aria-label": formatTemplate(c.selectNewsAria, { title: item.title }),
        onClick: () => store.selectItem(item.id)
      },
      /* @__PURE__ */ React.createElement("span", { className: "tt-rank" }, String(item.rank || 0).padStart(2, "0")),
      /* @__PURE__ */ React.createElement("span", { className: "tt-news-main" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-title" }, item.title), /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-meta" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-source" }, item.source), timeText ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, timeText)) : null, item.kind === "video" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, c.detailKindVideo, item.videoDuration ? ` ${item.videoDuration}` : "")) : null, item.commentsCount > 0 ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, formatCount(item.commentsCount, lang), " ", c.detailMetaComments)) : null, item.channelId === "hot" ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: "tt-news-card-channel" }, c.channelHot)) : null)),
      hideThumb ? null : /* @__PURE__ */ React.createElement(NewsThumb, { item, c })
    );
  }
  function NewsBanner({ store, state, c }) {
    const { account, feed } = state;
    if (feed.guestFallback && feed.warning) {
      return /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner is-warning" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-banner-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 15 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-title" }, c.newsGuestFallback), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-body" }, feed.warning)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-news-banner-btn", onClick: () => store.setAccountModalOpen(true) }, c.newsBannerManage));
    }
    if (feed.error && feed.items.length > 0) {
      return /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner is-error" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-banner-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 15 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-title" }, c.newsErrorTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-body" }, feed.error)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-news-banner-btn", onClick: () => void store.refreshFeed({ notify: true }) }, c.newsRetry));
    }
    if (account.status !== "loading" && !account.loggedIn) {
      return /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-banner-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "key", size: 15 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-title" }, c.newsBannerGuestTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-news-banner-body" }, c.newsBannerGuestBody)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-news-banner-btn", onClick: () => store.setAccountModalOpen(true) }, c.newsBannerLogin));
    }
    return null;
  }
  function NewsPane({ store, state, c, now }) {
    const { feed, account } = state;
    const scrollRef = React.useRef(null);
    const allItems = feed.items;
    const items = filterFeedItems(allItems, state.prefs.contentTypes);
    const refreshing = feed.status === "loading" || feed.status === "refreshing";
    const hasFilter = state.prefs.contentTypes.length < CONTENT_TYPES.length;
    const updatedText = feed.fetchedAt ? formatTemplate(c.newsUpdated, { time: formatClock(feed.fetchedAt, state.lang) }) : c.loadingFeed;
    const onScroll = () => {
      const el = scrollRef.current;
      if (!el) return;
      if (el.scrollHeight - el.scrollTop - el.clientHeight < 220) void store.loadMoreFeed();
    };
    React.useEffect(() => {
      if (!feed.hasMore || feed.loadingMore || refreshing || feed.loadMoreError) return;
      if (state.prefs.contentTypes.length === 0) return;
      if (items.length >= 6) return;
      void store.loadMoreFeed();
    }, [
      feed.hasMore,
      feed.loadingMore,
      feed.loadMoreError,
      refreshing,
      items.length,
      state.prefs.contentTypes.length,
      store
    ]);
    return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-news-head" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-eyebrow-row" }, /* @__PURE__ */ React.createElement("span", { className: "tt-eyebrow" }, c.newsEyebrow), /* @__PURE__ */ React.createElement("span", { className: "tt-news-source" }, c.newsSource)), /* @__PURE__ */ React.createElement("div", { className: "tt-news-title-row" }, /* @__PURE__ */ React.createElement("span", { className: "tt-news-live-dot" }), /* @__PURE__ */ React.createElement("h2", { className: "tt-news-title" }, c.newsTitle), /* @__PURE__ */ React.createElement("span", { className: "tt-news-count", "aria-label": formatTemplate(c.newsCountAria, { count: items.length }) }, formatTemplate(c.newsCount, { count: items.length })), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-icon-btn tt-news-refresh",
        "aria-label": c.newsRefresh,
        title: c.newsRefresh,
        disabled: refreshing,
        onClick: () => void store.refreshFeed({ notify: true })
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 15, className: refreshing ? "tt-spin" : "" })
    )), /* @__PURE__ */ React.createElement("div", { className: "tt-news-sub" }, /* @__PURE__ */ React.createElement("span", null, updatedText), feed.supplemented ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-sub-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", null, c.newsSupplemented)) : null, hasFilter ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("span", { className: "tt-sub-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: "tt-news-filter" }, c.newsFiltered)) : null, /* @__PURE__ */ React.createElement("span", { className: "tt-sub-dot" }, "\xB7"), /* @__PURE__ */ React.createElement("span", { className: feed.loggedIn ? "is-cookie" : "" }, feed.loggedIn ? c.newsUsingCookies : c.newsGuest))), /* @__PURE__ */ React.createElement(NewsBanner, { store, state, c }), /* @__PURE__ */ React.createElement("div", { className: "tt-news-scroll", ref: scrollRef, onScroll }, refreshing && allItems.length === 0 ? /* @__PURE__ */ React.createElement(NewsSkeleton, { c }) : null, !refreshing && feed.status === "error" && allItems.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty", role: "alert" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 24 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-title" }, c.newsErrorTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-news-empty-body" }, feed.error || c.feedErrorNetwork), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-primary-btn", onClick: () => void store.refreshFeed({ notify: true }) }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14 }), /* @__PURE__ */ React.createElement("span", null, c.newsRetry))) : null, !refreshing && feed.status !== "error" && allItems.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "news", size: 24 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-title" }, c.newsEmptyTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-news-empty-body" }, c.newsEmptyBody), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-primary-btn", onClick: () => void store.refreshFeed({ notify: true }) }, /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14 }), /* @__PURE__ */ React.createElement("span", null, c.newsEmptyRetry))) : null, !refreshing && allItems.length > 0 && items.length === 0 && !feed.loadingMore && !feed.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty" }, /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "news", size: 24 })), /* @__PURE__ */ React.createElement("div", { className: "tt-news-empty-title" }, c.newsFilterEmptyTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-news-empty-body" }, c.newsFilterEmptyBody), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-primary-btn", onClick: () => store.setSettingsOpen(true) }, /* @__PURE__ */ React.createElement(Icon, { name: "gear", size: 14 }), /* @__PURE__ */ React.createElement("span", null, c.newsFilterEmptyAction))) : null, items.length > 0 ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-news-list", role: "feed", "aria-label": c.rightPaneLabel, "aria-busy": refreshing || feed.loadingMore }, items.map((item) => /* @__PURE__ */ React.createElement(
      NewsCard,
      {
        key: item.id,
        store,
        item,
        selected: state.selectedId === item.id,
        imageSize: state.prefs.listImageSize,
        c,
        now,
        lang: state.lang
      }
    ))), feed.loadingMore ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-footer", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.newsLoadingMore)) : null, feed.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-footer is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, c.newsLoadMoreError), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-news-footer-btn", onClick: () => void store.loadMoreFeed() }, c.newsLoadMoreRetry)) : null, !feed.hasMore && !feed.loadingMore && !feed.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-footer" }, c.newsNoMore) : null) : null, items.length === 0 && feed.loadingMore ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-footer", role: "status" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.newsLoadingMore)) : null, items.length === 0 && feed.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-news-footer is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, c.newsLoadMoreError), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-news-footer-btn", onClick: () => void store.loadMoreFeed() }, c.newsLoadMoreRetry)) : null));
  }
  function browserStateCopy(browser, c) {
    switch (browser.state) {
      case "opening":
        return { title: c.accountOpening, body: c.accountModalSub, tone: "busy" };
      case "waiting":
        return { title: c.accountWaiting, body: c.accountModalSub, tone: "busy" };
      case "confirming":
        return { title: c.accountConfirming, body: c.accountModalSub, tone: "busy" };
      case "confirmed":
        return { title: c.accountConfirmed, body: c.accountModalSub, tone: "success" };
      case "closed":
        return { title: c.accountClosed, body: c.accountModalSub, tone: "idle" };
      case "error":
        return { title: browser.error || c.accountError, body: c.accountModalSub, tone: "error" };
      default:
        return null;
    }
  }
  function AccountAvatar({ user, size = 16, className = "" }) {
    const [failed, setFailed] = React.useState(false);
    React.useEffect(() => {
      setFailed(false);
    }, [user?.avatar]);
    const hasAvatar = Boolean(user?.avatar) && !failed;
    return /* @__PURE__ */ React.createElement("span", { className: `tt-account-avatar${className ? ` ${className}` : ""}` }, hasAvatar ? /* @__PURE__ */ React.createElement(
      "img",
      {
        src: user.avatar,
        alt: "",
        referrerPolicy: "no-referrer",
        onError: () => setFailed(true)
      }
    ) : /* @__PURE__ */ React.createElement(Icon, { name: "user", size }));
  }
  function AccountModal({ store, state, c }) {
    const { account } = state;
    const browser = account.browser || { state: "idle", error: "", openedAt: 0, user: null };
    const running = ["opening", "waiting", "confirming"].includes(browser.state);
    const browserCopy = browserStateCopy(browser, c);
    const closeRef = React.useRef(null);
    React.useEffect(() => {
      if (!state.accountModalOpen) return void 0;
      const previous = document.activeElement;
      const timer = setTimeout(() => {
        try {
          closeRef.current?.focus();
        } catch {
        }
      }, 0);
      const onKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          store.setAccountModalOpen(false);
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        clearTimeout(timer);
        document.removeEventListener("keydown", onKeyDown);
        try {
          if (previous && typeof previous.focus === "function") previous.focus();
        } catch {
        }
      };
    }, [state.accountModalOpen, store]);
    if (!state.accountModalOpen) return null;
    const showLoggedIn = account.loggedIn && !running && (browser.state === "idle" || browser.state === "confirmed");
    const showGuest = !account.loggedIn && !running && browser.state === "idle";
    const showConfirmed = browser.state === "confirmed" && !account.loggedIn;
    const showError = browser.state === "error";
    const showClosed = browser.state === "closed";
    const bodyClass = `tt-login-state${browserCopy ? ` is-${browserCopy.tone}` : ""}`;
    const modalTitle = showLoggedIn ? c.accountModalProfileTitle : c.accountModalTitle;
    const modalSub = showLoggedIn ? c.accountModalProfileSub : c.accountModalSub;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "tt-modal-layer",
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) store.setAccountModalOpen(false);
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "tt-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-label": c.accountDialogAria,
          "aria-labelledby": "tt-account-modal-title"
        },
        /* @__PURE__ */ React.createElement("div", { className: "tt-modal-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "tt-modal-title", id: "tt-account-modal-title" }, modalTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-modal-sub" }, modalSub)), /* @__PURE__ */ React.createElement(
          "button",
          {
            ref: closeRef,
            type: "button",
            className: "tt-icon-btn tt-modal-close",
            "aria-label": c.accountCloseAria,
            title: c.accountCloseAria,
            onClick: () => store.setAccountModalOpen(false)
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 16 })
        )),
        /* @__PURE__ */ React.createElement("div", { className: "tt-modal-body" }, running && browserCopy ? /* @__PURE__ */ React.createElement("div", { className: bodyClass }, /* @__PURE__ */ React.createElement("div", { className: "tt-login-icon" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-title" }, browserCopy.title), /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-sub" }, browserCopy.body))) : null, showConfirmed ? /* @__PURE__ */ React.createElement("div", { className: bodyClass }, /* @__PURE__ */ React.createElement("div", { className: "tt-login-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 18 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-title" }, c.accountConfirmed), /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-sub" }, formatTemplate(c.accountLoggedSub, {
          count: account.cookieCount,
          session: account.sessionCookieCount
        })))) : null, showLoggedIn ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-account-profile" }, /* @__PURE__ */ React.createElement(AccountAvatar, { user: account.user, size: 24, className: "tt-account-profile-avatar" }), /* @__PURE__ */ React.createElement("div", { className: "tt-account-profile-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-account-profile-name" }, account.user?.nickname || c.accountLoggedTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-account-profile-meta" }, account.user?.uid ? /* @__PURE__ */ React.createElement("span", null, c.accountUserId, " ", account.user.uid) : null, account.user?.followingCount > 0 ? /* @__PURE__ */ React.createElement(React.Fragment, null, account.user?.uid ? /* @__PURE__ */ React.createElement("span", { className: "tt-sub-dot" }, "\xB7") : null, /* @__PURE__ */ React.createElement("span", null, formatTemplate(c.accountFollowing, { n: account.user.followingCount }))) : null))), /* @__PURE__ */ React.createElement("div", { className: "tt-account-profile-note" }, formatTemplate(c.accountLoggedSub, {
          count: account.cookieCount,
          session: account.sessionCookieCount
        })), account.profileError ? /* @__PURE__ */ React.createElement("div", { className: "tt-modal-note" }, account.profileError) : null) : null, showGuest ? /* @__PURE__ */ React.createElement("div", { className: bodyClass }, /* @__PURE__ */ React.createElement("div", { className: "tt-login-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "key", size: 18 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-title" }, c.accountGuestTitle), /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-sub" }, c.accountGuestSub))) : null, showError && browserCopy ? /* @__PURE__ */ React.createElement("div", { className: bodyClass, role: "alert" }, /* @__PURE__ */ React.createElement("div", { className: "tt-login-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "alert", size: 18 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-title" }, c.accountError), /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-sub" }, browserCopy.title))) : null, showClosed && browserCopy ? /* @__PURE__ */ React.createElement("div", { className: bodyClass }, /* @__PURE__ */ React.createElement("div", { className: "tt-login-icon" }, /* @__PURE__ */ React.createElement(Icon, { name: "globe", size: 18 })), /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-title" }, browserCopy.title), /* @__PURE__ */ React.createElement("div", { className: "tt-login-state-sub" }, browserCopy.body))) : null, showGuest || showClosed || showError ? /* @__PURE__ */ React.createElement("div", { className: "tt-modal-actions" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "tt-primary-btn",
            onClick: () => void store.startBrowserLogin()
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "globe", size: 14 }),
          /* @__PURE__ */ React.createElement("span", null, showError ? c.accountRetry : showClosed && account.loggedIn ? c.accountRelogin : c.accountOpenBrowser)
        ), showClosed ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => store.setAccountModalOpen(false) }, c.accountDone) : null) : null, running ? /* @__PURE__ */ React.createElement("div", { className: "tt-modal-actions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => void store.cancelBrowserLogin() }, /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.accountCancel))) : null, showConfirmed ? /* @__PURE__ */ React.createElement("div", { className: "tt-modal-actions" }, /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-primary-btn", onClick: () => store.setAccountModalOpen(false) }, /* @__PURE__ */ React.createElement(Icon, { name: "check", size: 14 }), /* @__PURE__ */ React.createElement("span", null, c.accountDone))) : null, showLoggedIn ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement("div", { className: "tt-modal-actions" }, /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "tt-primary-btn",
            onClick: () => void store.startBrowserLogin()
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14 }),
          /* @__PURE__ */ React.createElement("span", null, c.accountRelogin)
        ), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "tt-ghost-btn is-danger",
            onClick: () => void store.logout()
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "logout", size: 13 }),
          /* @__PURE__ */ React.createElement("span", null, c.accountLogout)
        )), /* @__PURE__ */ React.createElement("div", { className: "tt-modal-note" }, c.accountReloginHint), /* @__PURE__ */ React.createElement("div", { className: "tt-modal-note" }, c.accountClearNote)) : null, /* @__PURE__ */ React.createElement("div", { className: "tt-modal-note" }, /* @__PURE__ */ React.createElement("div", null, c.accountPrivacy), /* @__PURE__ */ React.createElement("div", { className: "tt-modal-note-sub" }, c.accountBrowserPathNote)))
      )
    );
  }
  function CommentAvatar({ comment, small = false }) {
    return /* @__PURE__ */ React.createElement(
      AccountAvatar,
      {
        user: { avatar: comment?.avatar || "" },
        size: small ? 12 : 14,
        className: `tt-comment-avatar${small ? " is-small" : ""}`
      }
    );
  }
  function ReplyEditor({ target, value, busy, error, c, onChange, onSubmit, onCancel }) {
    return /* @__PURE__ */ React.createElement(
      "form",
      {
        className: "tt-reply-editor",
        onSubmit: (event) => {
          event.preventDefault();
          onSubmit();
        }
      },
      /* @__PURE__ */ React.createElement("div", { className: "tt-reply-target" }, formatTemplate(c.commentsReplyTo, { name: target.author || c.commentsAnonymous })),
      /* @__PURE__ */ React.createElement(
        "textarea",
        {
          className: "tt-reply-textarea",
          value,
          rows: 3,
          maxLength: 1e3,
          disabled: busy,
          placeholder: c.commentsReplyPlaceholder,
          "aria-label": c.commentsReplyPlaceholder,
          onChange: (event) => onChange(event.target.value)
        }
      ),
      error ? /* @__PURE__ */ React.createElement("div", { className: "tt-reply-error", role: "alert" }, error) : null,
      /* @__PURE__ */ React.createElement("div", { className: "tt-reply-actions" }, /* @__PURE__ */ React.createElement("button", { type: "submit", className: "tt-primary-btn", disabled: busy || !value.trim() }, busy ? /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }) : /* @__PURE__ */ React.createElement(Icon, { name: "arrowUp", size: 13 }), /* @__PURE__ */ React.createElement("span", null, c.commentsReplySubmit)), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", disabled: busy, onClick: onCancel }, c.commentsReplyCancel))
    );
  }
  function CommentItem({
    store,
    comment,
    replies,
    expanded,
    replyTarget,
    replyText,
    replyBusy,
    replyError,
    c,
    lang,
    onReply,
    onReplyText,
    onSubmitReply,
    onCancelReply,
    onToggleReplies
  }) {
    const timeText = comment.createdAt ? formatRelativeTime(comment.createdAt, Date.now(), lang) : "";
    const repliesState = replies || {
      status: "idle",
      items: [],
      hasMore: false,
      nextOffset: 0,
      error: "",
      loadingMore: false,
      loadMoreError: ""
    };
    const isTopReply = replyTarget && replyTarget.commentId === comment.id && !replyTarget.replyId;
    const showReplies = expanded && comment.replyCount > 0;
    return /* @__PURE__ */ React.createElement("article", { className: "tt-comment" }, /* @__PURE__ */ React.createElement(CommentAvatar, { comment }), /* @__PURE__ */ React.createElement("div", { className: "tt-comment-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-comment-head" }, /* @__PURE__ */ React.createElement("span", { className: "tt-comment-author" }, comment.author || c.commentsAnonymous), timeText ? /* @__PURE__ */ React.createElement("span", { className: "tt-comment-time" }, timeText) : null, comment.ipLocation ? /* @__PURE__ */ React.createElement("span", { className: "tt-comment-location" }, comment.ipLocation) : null), /* @__PURE__ */ React.createElement("div", { className: "tt-comment-content" }, comment.content), /* @__PURE__ */ React.createElement("div", { className: "tt-comment-actions" }, comment.diggCount > 0 ? /* @__PURE__ */ React.createElement("span", { className: "tt-comment-likes" }, formatTemplate(c.commentsLikes, { count: comment.diggCount })) : null, /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-comment-action",
        onClick: () => onReply({ commentId: comment.id, author: comment.author })
      },
      c.commentsReply
    ), comment.replyCount > 0 ? /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-comment-action", onClick: () => onToggleReplies(comment.id) }, expanded ? c.commentsHideReplies : formatTemplate(c.commentsViewReplies, { count: comment.replyCount })) : null), isTopReply ? /* @__PURE__ */ React.createElement(
      ReplyEditor,
      {
        target: replyTarget,
        value: replyText,
        busy: replyBusy,
        error: replyError,
        c,
        onChange: onReplyText,
        onSubmit: onSubmitReply,
        onCancel: onCancelReply
      }
    ) : null, showReplies ? /* @__PURE__ */ React.createElement("div", { className: "tt-replies" }, repliesState.status === "loading" ? /* @__PURE__ */ React.createElement("div", { className: "tt-replies-state" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.commentsRepliesLoading)) : null, repliesState.status === "error" ? /* @__PURE__ */ React.createElement("div", { className: "tt-replies-state is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, repliesState.error || c.commentsRepliesError), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-comment-action",
        onClick: () => void store.loadCommentReplies(comment.id, 0, false)
      },
      c.commentsRetry
    )) : null, repliesState.status === "ready" && repliesState.items.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-replies-state" }, c.commentsRepliesEmpty) : null, repliesState.items.map((reply) => {
      const replyTime = reply.createdAt ? formatRelativeTime(reply.createdAt, Date.now(), lang) : "";
      const isReplyReply = replyTarget && replyTarget.commentId === comment.id && replyTarget.replyId === reply.id;
      return /* @__PURE__ */ React.createElement("div", { className: "tt-reply", key: reply.id }, /* @__PURE__ */ React.createElement(CommentAvatar, { comment: reply, small: true }), /* @__PURE__ */ React.createElement("div", { className: "tt-reply-main" }, /* @__PURE__ */ React.createElement("div", { className: "tt-comment-head" }, /* @__PURE__ */ React.createElement("span", { className: "tt-comment-author" }, reply.author || c.commentsAnonymous), reply.replyToUserName ? /* @__PURE__ */ React.createElement("span", { className: "tt-reply-to" }, formatTemplate(c.commentsReplyTo, { name: reply.replyToUserName })) : null, replyTime ? /* @__PURE__ */ React.createElement("span", { className: "tt-comment-time" }, replyTime) : null), /* @__PURE__ */ React.createElement("div", { className: "tt-comment-content" }, reply.content), /* @__PURE__ */ React.createElement("div", { className: "tt-comment-actions" }, reply.diggCount > 0 ? /* @__PURE__ */ React.createElement("span", { className: "tt-comment-likes" }, formatTemplate(c.commentsLikes, { count: reply.diggCount })) : null, /* @__PURE__ */ React.createElement(
        "button",
        {
          type: "button",
          className: "tt-comment-action",
          onClick: () => onReply({
            commentId: comment.id,
            replyId: reply.id,
            author: reply.author,
            replyUserId: reply.uid
          })
        },
        c.commentsReply
      )), isReplyReply ? /* @__PURE__ */ React.createElement(
        ReplyEditor,
        {
          target: replyTarget,
          value: replyText,
          busy: replyBusy,
          error: replyError,
          c,
          onChange: onReplyText,
          onSubmit: onSubmitReply,
          onCancel: onCancelReply
        }
      ) : null));
    }), repliesState.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-replies-state is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, repliesState.loadMoreError), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-comment-action",
        onClick: () => void store.loadCommentReplies(comment.id, repliesState.nextOffset, true)
      },
      c.commentsRetry
    )) : null, repliesState.hasMore ? /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-comment-more",
        disabled: repliesState.loadingMore,
        onClick: () => void store.loadCommentReplies(comment.id, repliesState.nextOffset, true)
      },
      repliesState.loadingMore ? c.commentsLoadingMore : c.commentsLoadMoreReplies
    ) : null) : null));
  }
  function CommentsModal({ store, state, c }) {
    const { comments, account } = state;
    const [expanded, setExpanded] = React.useState({});
    const [replyTarget, setReplyTarget] = React.useState(null);
    const [replyText, setReplyText] = React.useState("");
    const [replyBusy, setReplyBusy] = React.useState(false);
    const [replyError, setReplyError] = React.useState("");
    const [commentText, setCommentText] = React.useState("");
    const [commentBusy, setCommentBusy] = React.useState(false);
    const [commentError, setCommentError] = React.useState("");
    const closeRef = React.useRef(null);
    React.useEffect(() => {
      if (!state.commentsOpen) return void 0;
      setExpanded({});
      setReplyTarget(null);
      setReplyText("");
      setReplyError("");
      setCommentText("");
      setCommentError("");
      const previous = document.activeElement;
      const timer = setTimeout(() => {
        try {
          closeRef.current?.focus();
        } catch {
        }
      }, 0);
      const onKeyDown = (event) => {
        if (event.key === "Escape") {
          event.preventDefault();
          store.closeComments();
        }
      };
      document.addEventListener("keydown", onKeyDown);
      return () => {
        clearTimeout(timer);
        document.removeEventListener("keydown", onKeyDown);
        try {
          if (previous && typeof previous.focus === "function") previous.focus();
        } catch {
        }
      };
    }, [state.commentsOpen, comments.itemId, store]);
    if (!state.commentsOpen) return null;
    const startReply = (target) => {
      if (!account.loggedIn) {
        store.closeComments();
        store.setAccountModalOpen(true);
        return;
      }
      setReplyTarget(target);
      setReplyText("");
      setReplyError("");
    };
    const cancelReply = () => {
      setReplyTarget(null);
      setReplyText("");
      setReplyError("");
    };
    const submitReply = async () => {
      if (!replyTarget || !replyText.trim() || replyBusy) return;
      setReplyBusy(true);
      setReplyError("");
      try {
        await store.replyToComment({
          itemId: comments.itemId || state.selectedItem?.id || "",
          commentId: replyTarget.commentId,
          content: replyText.trim(),
          replyCommentId: replyTarget.replyId || "",
          replyUserId: replyTarget.replyId ? replyTarget.replyUserId || "" : ""
        });
        setExpanded((previous) => ({ ...previous, [replyTarget.commentId]: true }));
        cancelReply();
        store.setNotice(c.commentsReplySuccess, "success");
      } catch (error) {
        setReplyError(error?.message || c.commentsReplyError);
      } finally {
        setReplyBusy(false);
      }
    };
    const submitComment = async () => {
      if (!commentText.trim() || commentBusy) return;
      setCommentBusy(true);
      setCommentError("");
      try {
        await store.postComment({
          itemId: comments.itemId || state.selectedItem?.id || "",
          content: commentText.trim()
        });
        setCommentText("");
        store.setNotice(c.commentsPostSuccess, "success");
      } catch (error) {
        setCommentError(error?.message || c.commentsPostError);
      } finally {
        setCommentBusy(false);
      }
    };
    const toggleReplies = (commentId) => {
      setExpanded((previous) => {
        const next = { ...previous, [commentId]: !previous[commentId] };
        if (next[commentId] && !state.commentReplies[commentId]) {
          void store.loadCommentReplies(commentId, 0, false);
        }
        return next;
      });
    };
    const commentsCount = comments.total || comments.items.length;
    return /* @__PURE__ */ React.createElement(
      "div",
      {
        className: "tt-modal-layer tt-comments-layer",
        onMouseDown: (event) => {
          if (event.target === event.currentTarget) store.closeComments();
        }
      },
      /* @__PURE__ */ React.createElement(
        "div",
        {
          className: "tt-modal tt-comments-modal",
          role: "dialog",
          "aria-modal": "true",
          "aria-labelledby": "tt-comments-title"
        },
        /* @__PURE__ */ React.createElement("div", { className: "tt-modal-head" }, /* @__PURE__ */ React.createElement("div", null, /* @__PURE__ */ React.createElement("h2", { className: "tt-modal-title", id: "tt-comments-title" }, c.commentsTitle), /* @__PURE__ */ React.createElement("p", { className: "tt-modal-sub" }, formatTemplate(c.commentsCount, { count: commentsCount }))), /* @__PURE__ */ React.createElement(
          "button",
          {
            ref: closeRef,
            type: "button",
            className: "tt-icon-btn tt-modal-close",
            "aria-label": c.commentsCloseAria,
            title: c.commentsCloseAria,
            onClick: () => store.closeComments()
          },
          /* @__PURE__ */ React.createElement(Icon, { name: "close", size: 16 })
        )),
        /* @__PURE__ */ React.createElement("div", { className: "tt-comments-body" }, account.loggedIn ? /* @__PURE__ */ React.createElement(
          "form",
          {
            className: "tt-comment-form",
            onSubmit: (event) => {
              event.preventDefault();
              void submitComment();
            }
          },
          /* @__PURE__ */ React.createElement("div", { className: "tt-comment-form-title" }, c.commentsWriteTitle),
          /* @__PURE__ */ React.createElement(
            "textarea",
            {
              className: "tt-reply-textarea",
              value: commentText,
              rows: 3,
              maxLength: 1e3,
              disabled: commentBusy,
              placeholder: c.commentsWritePlaceholder,
              "aria-label": c.commentsWritePlaceholder,
              onChange: (event) => setCommentText(event.target.value)
            }
          ),
          commentError ? /* @__PURE__ */ React.createElement("div", { className: "tt-reply-error", role: "alert" }, commentError) : null,
          /* @__PURE__ */ React.createElement("div", { className: "tt-comment-form-actions" }, /* @__PURE__ */ React.createElement(
            "button",
            {
              type: "submit",
              className: "tt-primary-btn",
              disabled: commentBusy || !commentText.trim()
            },
            commentBusy ? /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }) : /* @__PURE__ */ React.createElement(Icon, { name: "message", size: 13 }),
            /* @__PURE__ */ React.createElement("span", null, commentBusy ? c.commentsPosting : c.commentsSubmit)
          ))
        ) : null, !account.loggedIn ? /* @__PURE__ */ React.createElement("div", { className: "tt-comments-login" }, /* @__PURE__ */ React.createElement("span", null, c.commentsLoginRequired), /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "tt-ghost-btn",
            onClick: () => {
              store.closeComments();
              store.setAccountModalOpen(true);
            }
          },
          c.commentsLogin
        )) : null, comments.status === "loading" ? /* @__PURE__ */ React.createElement("div", { className: "tt-comments-state" }, /* @__PURE__ */ React.createElement("span", { className: "tt-spinner" }), /* @__PURE__ */ React.createElement("span", null, c.commentsLoading)) : null, comments.status === "error" ? /* @__PURE__ */ React.createElement("div", { className: "tt-comments-state is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, comments.error || c.commentsError), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => store.retryComments() }, c.commentsRetry)) : null, comments.status === "ready" && comments.items.length === 0 ? /* @__PURE__ */ React.createElement("div", { className: "tt-comments-state" }, c.commentsEmpty) : null, comments.items.map((comment) => /* @__PURE__ */ React.createElement(
          CommentItem,
          {
            key: comment.id,
            store,
            comment,
            replies: state.commentReplies[comment.id],
            expanded: Boolean(expanded[comment.id]),
            replyTarget,
            replyText,
            replyBusy,
            replyError,
            c,
            lang: state.lang,
            onReply: startReply,
            onReplyText: setReplyText,
            onSubmitReply: submitReply,
            onCancelReply: cancelReply,
            onToggleReplies: toggleReplies
          }
        )), comments.loadMoreError ? /* @__PURE__ */ React.createElement("div", { className: "tt-comments-state is-error", role: "alert" }, /* @__PURE__ */ React.createElement("span", null, comments.loadMoreError), /* @__PURE__ */ React.createElement("button", { type: "button", className: "tt-ghost-btn", onClick: () => store.loadMoreComments() }, c.commentsRetry)) : null, comments.status === "ready" && comments.hasMore ? /* @__PURE__ */ React.createElement(
          "button",
          {
            type: "button",
            className: "tt-comments-more",
            disabled: comments.loadingMore,
            onClick: () => store.loadMoreComments()
          },
          comments.loadingMore ? c.commentsLoadingMore : c.commentsLoadMore
        ) : null)
      )
    );
  }
  function Toast({ notice, onDismiss }) {
    if (!notice) return null;
    return /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: `tt-toast is-${notice.tone || "info"}`,
        onClick: onDismiss,
        title: notice.text
      },
      /* @__PURE__ */ React.createElement("span", { className: "tt-toast-dot" }),
      /* @__PURE__ */ React.createElement("span", null, notice.text)
    );
  }
  function ToutiaoWorkspace({ store }) {
    const state = useStoreState(store);
    const c = getCopy(state.lang);
    const now = useTick(true, 3e4);
    React.useEffect(() => {
      store.ensureLoaded();
    }, [store]);
    React.useEffect(() => {
      if (!state.prefs.autoRefresh) return void 0;
      const intervalMs = Math.max(10, Number(state.prefs.refreshInterval) || 60) * 1e3;
      const tick = () => {
        if (typeof document === "undefined" || document.visibilityState === "visible") {
          void store.refreshFeed({ notify: false, merge: true });
        }
      };
      const timer = setInterval(tick, intervalMs);
      const onVisibility = () => {
        if (document.visibilityState === "visible") {
          const fetchedAt = store.getState().feed.fetchedAt;
          if (!fetchedAt || Date.now() - fetchedAt >= intervalMs) {
            void store.refreshFeed({ notify: false, merge: true });
          }
        }
      };
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        clearInterval(timer);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }, [state.prefs.autoRefresh, state.prefs.refreshInterval, store]);
    const refreshing = state.feed.status === "loading" || state.feed.status === "refreshing";
    const autoAria = formatTemplate(c.autoAria, { seconds: state.prefs.refreshInterval });
    const autoTitle = `${autoAria} \xB7 ${state.prefs.autoRefresh ? c.autoOn : c.autoOff}`;
    const accountTitle = `${c.accountAria} \xB7 ${state.account.loggedIn ? state.account.user?.nickname || c.accountLogged : c.accountGuest}`;
    return /* @__PURE__ */ React.createElement("div", { className: "tt-root" }, /* @__PURE__ */ React.createElement(PluginStyles, null), /* @__PURE__ */ React.createElement("header", { className: "tt-topbar" }, /* @__PURE__ */ React.createElement("div", { className: "tt-brand" }, /* @__PURE__ */ React.createElement("span", { className: "tt-brand-mark" }, /* @__PURE__ */ React.createElement(Icon, { name: "news", size: 16 })), /* @__PURE__ */ React.createElement("span", { className: "tt-brand-name" }, c.brand), /* @__PURE__ */ React.createElement("span", { className: "tt-brand-sub" }, c.brandSub)), /* @__PURE__ */ React.createElement("span", { className: "tt-crumb" }, /* @__PURE__ */ React.createElement("span", { className: "tt-crumb-sep" }, "/"), /* @__PURE__ */ React.createElement("span", null, c.newsTitle)), /* @__PURE__ */ React.createElement("div", { className: "tt-topbar-spacer" }), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: `tt-top-btn tt-top-icon tt-auto-btn${state.prefs.autoRefresh ? " is-on" : ""}`,
        "aria-pressed": state.prefs.autoRefresh,
        "aria-label": autoAria,
        title: autoTitle,
        onClick: () => store.toggleAutoRefresh()
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "clock", size: 16 }),
      state.prefs.autoRefresh ? /* @__PURE__ */ React.createElement("span", { className: "tt-icon-dot is-on", "aria-hidden": "true" }) : null
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-top-btn tt-top-icon",
        "aria-label": c.refreshAria,
        title: c.refreshAria,
        disabled: refreshing,
        onClick: () => void store.refreshFeed({ notify: true })
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "refresh", size: 14, className: refreshing ? "tt-spin" : "" })
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: `tt-account-btn${state.account.loggedIn ? " is-logged" : ""}`,
        "aria-label": c.accountAria,
        "aria-haspopup": "dialog",
        title: accountTitle,
        onClick: () => store.setAccountModalOpen(true)
      },
      /* @__PURE__ */ React.createElement(AccountAvatar, { user: state.account.user, size: 16 }),
      state.account.loggedIn ? /* @__PURE__ */ React.createElement("span", { className: "tt-account-dot is-on", "aria-hidden": "true" }) : null
    ), /* @__PURE__ */ React.createElement(
      "button",
      {
        type: "button",
        className: "tt-top-btn tt-top-icon",
        "aria-label": c.settingsOpenAria,
        "aria-haspopup": "dialog",
        title: c.settingsOpenAria,
        onClick: () => store.setSettingsOpen(true)
      },
      /* @__PURE__ */ React.createElement(Icon, { name: "gear", size: 14 })
    )), /* @__PURE__ */ React.createElement("div", { className: "tt-body" }, /* @__PURE__ */ React.createElement("section", { className: "tt-agent", "aria-label": c.leftPaneLabel }, /* @__PURE__ */ React.createElement(AgentPane, { store, state, c, now })), /* @__PURE__ */ React.createElement("aside", { className: "tt-news", "aria-label": c.rightPaneLabel }, /* @__PURE__ */ React.createElement(NewsPane, { store, state, c, now }))), /* @__PURE__ */ React.createElement(AccountModal, { store, state, c }), /* @__PURE__ */ React.createElement(CommentsModal, { store, state, c }), /* @__PURE__ */ React.createElement(SettingsSheet, { store }), /* @__PURE__ */ React.createElement(Toast, { notice: state.notice, onDismiss: () => store.dismissNotice() }));
  }

  // src/client/index.jsx
  function navIconSize(props) {
    if (typeof props === "number") return props;
    return typeof props?.size === "number" ? props.size : 18;
  }
  function ToutiaoPanelIcon(props = {}) {
    return /* @__PURE__ */ React.createElement(Icon, { name: "news", size: navIconSize(props), style: { display: "block" } });
  }
  function SettingsIcon(props = {}) {
    return /* @__PURE__ */ React.createElement(Icon, { name: "gear", size: navIconSize(props), style: { display: "block" } });
  }
  function localeIdOf(service) {
    try {
      const snapshot = service?.getSnapshot?.();
      if (typeof snapshot === "string") return snapshot;
      if (snapshot && typeof snapshot === "object") {
        for (const key of ["locale", "language", "lang", "current", "id"]) {
          if (typeof snapshot[key] === "string" && snapshot[key]) return snapshot[key];
        }
      }
    } catch {
    }
    return "";
  }
  window.__ModuleLoader__.load({
    id: "dsh-my-toutiao",
    factory(require2) {
      setReact(require2("react"));
      const inject = ["slots", "locale"];
      function apply(ctx) {
        const store = createStore();
        store.init();
        const softGet = (name) => {
          try {
            const value = ctx.get?.(name);
            if (value !== void 0) return value;
          } catch {
          }
          try {
            return ctx[name];
          } catch {
            return void 0;
          }
        };
        const locale = ctx.locale ?? softGet("locale");
        const applyLocale = () => {
          const id = localeIdOf(locale);
          if (id) store.setLang(normalizeLang(id));
        };
        applyLocale();
        ctx.effect(() => {
          if (!locale || typeof locale.subscribe !== "function") return void 0;
          const off = locale.subscribe(() => applyLocale());
          applyLocale();
          return () => {
            if (typeof off === "function") off();
          };
        }, "dsh-my-toutiao: locale");
        ctx.effect(() => () => store.dispose(), "dsh-my-toutiao: store");
        const selectWorkspacePanel = () => {
          try {
            softGet("layout")?.selectPanel?.("toutiao");
          } catch {
          }
        };
        store.setOpenWorkspaceAction(selectWorkspacePanel);
        ctx.slots.inject("main", () => ctx.slots.register(
          { name: "main", key: "toutiao" },
          () => /* @__PURE__ */ React.createElement(ToutiaoWorkspace, { store })
        ));
        let sidebarSeatReady = false;
        let sidebarDispose = null;
        let sidebarLang = "";
        const syncSidebarEntry = () => {
          if (!sidebarSeatReady) return;
          const snapshot = store.getState();
          const enabled = snapshot.prefs.entryPlacement === "sidebar" || snapshot.prefs.entryPlacement === "both";
          if (!enabled) {
            if (sidebarDispose) {
              try {
                sidebarDispose();
              } catch {
              }
              sidebarDispose = null;
              sidebarLang = "";
            }
            return;
          }
          if (sidebarDispose && sidebarLang !== snapshot.lang) {
            try {
              sidebarDispose();
            } catch {
            }
            sidebarDispose = null;
          }
          if (!sidebarDispose) {
            sidebarDispose = ctx.slots.register({
              name: "sidebar.panellist",
              id: "toutiao",
              order: 1e4,
              label: () => getCopy(store.getState().lang).navLabel
            }, ToutiaoPanelIcon);
            sidebarLang = snapshot.lang;
          }
        };
        ctx.slots.inject("sidebar.panellist", () => {
          sidebarSeatReady = true;
          syncSidebarEntry();
          return () => {
            sidebarSeatReady = false;
            if (sidebarDispose) {
              try {
                sidebarDispose();
              } catch {
              }
              sidebarDispose = null;
              sidebarLang = "";
            }
          };
        });
        let settingsSeatReady = false;
        let settingsDispose = null;
        let settingsLang = "";
        let settingsIconDispose = null;
        const SettingsSectionHost = (slotProps) => /* @__PURE__ */ React.createElement(TTSettingsSection, { store, slotProps });
        const syncSettingsSection = () => {
          if (!settingsSeatReady) return;
          const snapshot = store.getState();
          const enabled = snapshot.prefs.entryPlacement === "settings" || snapshot.prefs.entryPlacement === "both";
          if (!enabled) {
            if (settingsDispose) {
              try {
                settingsDispose();
              } catch {
              }
              settingsDispose = null;
              settingsLang = "";
            }
            if (settingsIconDispose) {
              try {
                settingsIconDispose();
              } catch {
              }
              settingsIconDispose = null;
            }
            return;
          }
          if (settingsDispose && settingsLang !== snapshot.lang) {
            try {
              settingsDispose();
            } catch {
            }
            settingsDispose = null;
          }
          if (!settingsDispose) {
            settingsDispose = ctx.slots.register({
              name: "settings.section",
              id: "toutiao",
              order: 9999,
              label: () => getCopy(store.getState().lang).settingsNavLabel
            }, SettingsSectionHost);
            settingsLang = snapshot.lang;
          }
          if (!settingsIconDispose) {
            settingsIconDispose = ctx.slots.register({
              name: "settings.section.icon",
              id: "toutiao",
              order: 9999
            }, SettingsIcon);
          }
        };
        ctx.slots.inject("settings.section", () => {
          settingsSeatReady = true;
          syncSettingsSection();
          return () => {
            settingsSeatReady = false;
            if (settingsDispose) {
              try {
                settingsDispose();
              } catch {
              }
              settingsDispose = null;
              settingsLang = "";
            }
            if (settingsIconDispose) {
              try {
                settingsIconDispose();
              } catch {
              }
              settingsIconDispose = null;
            }
          };
        });
        ctx.effect(() => {
          const off = store.subscribe(() => {
            syncSidebarEntry();
            syncSettingsSection();
          });
          return () => {
            if (typeof off === "function") off();
          };
        }, "dsh-my-toutiao: entry placement");
      }
      return { inject, apply };
    }
  });
})();
